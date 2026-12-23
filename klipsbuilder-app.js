(function () {
  "use strict";

  const accountKey = "asterit-klipsbuilder-account";
  const usersKey = "asterit-klipsbuilder-users";
  const projectsKey = "asterit-klipsbuilder-projects";
  const freeCreationsKey = "asterit-klipsbuilder-free-creations";
  const mediaDbName = "asterit-klipsbuilder-media";
  const freeCreationsLimit = 5;

  const authView = document.querySelector("#auth-view");
  const appView = document.querySelector("#app-view");
  const headerAccount = document.querySelector("#header-account");
  const authMessage = document.querySelector("#auth-message");

  let account = null;
  let projects = [];
  let currentProject = null;
  let selectedSceneIndex = 0;
  let mediaDb = null;
  let isPlaying = false;
  let playbackTimer = null;
  let playbackElapsed = 0;
  let history = [];
  let future = [];
  let zoom = 75;

  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));
  }

  function loadJson(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key) || "null") || fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveProjects() {
    localStorage.setItem(projectsKey, JSON.stringify(projects));
  }

  function getFreeCreationsUsed() {
    const used = Number.parseInt(localStorage.getItem(freeCreationsKey) || "0", 10);
    return Number.isFinite(used) ? Math.max(0, used) : 0;
  }

  function consumeFreeCreation() {
    const used = getFreeCreationsUsed();
    if (used >= freeCreationsLimit) {
      alert("You have used all 5 free creations. Contact AsterIT to discuss the next plan.");
      return false;
    }
    localStorage.setItem(freeCreationsKey, String(used + 1));
    updateFreeCreations();
    return true;
  }

  function updateFreeCreations() {
    const node = document.querySelector("#free-creations");
    if (node) {
      const left = Math.max(0, freeCreationsLimit - getFreeCreationsUsed());
      node.textContent = `${left} free creations left`;
    }
  }

  function openMediaDb() {
    return new Promise((resolve, reject) => {
      if (mediaDb) {
        resolve(mediaDb);
        return;
      }
      const request = indexedDB.open(mediaDbName, 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains("media")) {
          request.result.createObjectStore("media", { keyPath: "id" });
        }
      };
      request.onsuccess = () => {
        mediaDb = request.result;
        resolve(mediaDb);
      };
      request.onerror = () => reject(request.error);
    });
  }

  async function putMedia(id, file) {
    await openMediaDb();
    return new Promise((resolve, reject) => {
      const tx = mediaDb.transaction("media", "readwrite");
      tx.objectStore("media").put({
        id,
        file,
        name: file.name,
        type: file.type,
        size: file.size,
        updatedAt: new Date().toISOString()
      });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function getMedia(id) {
    await openMediaDb();
    return new Promise((resolve, reject) => {
      const tx = mediaDb.transaction("media", "readonly");
      const request = tx.objectStore("media").get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  }

  async function deleteMedia(id) {
    if (!id) return;
    await openMediaDb();
    return new Promise((resolve, reject) => {
      const tx = mediaDb.transaction("media", "readwrite");
      tx.objectStore("media").delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function listMedia() {
    await openMediaDb();
    return new Promise((resolve, reject) => {
      const tx = mediaDb.transaction("media", "readonly");
      const request = tx.objectStore("media").getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  function emptyScenes() {
    return [
      { title: "Hook", text: "Start with a clear question or problem.", duration: 4, position: "bottom", style: "bold", animation: "fade", transition: "fade", background: "#101c2c", accent: "#78ddc4", mediaId: null, mediaName: "" },
      { title: "Key message", text: "Explain the main idea in simple terms.", duration: 6, position: "bottom", style: "bold", animation: "slide", transition: "slide", background: "#173c38", accent: "#f4c777", mediaId: null, mediaName: "" },
      { title: "Call to action", text: "Tell the viewer what to do next.", duration: 4, position: "bottom", style: "bold", animation: "zoom", transition: "fade", background: "#101c2c", accent: "#78ddc4", mediaId: null, mediaName: "" }
    ];
  }

  function createProject(manual) {
    if (manual && !consumeFreeCreation()) return;
    const project = {
      id: "project-" + Date.now(),
      title: "Untitled video",
      format: "9:16",
      style: "professional",
      music: "none",
      volume: 25,
      scenes: emptyScenes()
    };
    projects.unshift(project);
    saveProjects();
    selectProject(project.id);
  }

  function deleteProject() {
    if (!currentProject) return;
    const title = currentProject.title || "Untitled video";
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    stopPlayback();
    const index = projects.findIndex((project) => project.id === currentProject.id);
    if (index >= 0) projects.splice(index, 1);
    saveProjects();
    if (projects.length) {
      selectProject(projects[Math.min(index, projects.length - 1)].id);
    } else {
      createProject(false);
    }
  }

  function selectProject(id) {
    currentProject = projects.find((project) => project.id === id) || projects[0];
    if (!currentProject) return;
    selectedSceneIndex = 0;
    history = [];
    future = [];
    stopPlayback();
    renderProjectList();
    renderEditor();
  }

  function pushHistory() {
    if (!currentProject) return;
    history.push(JSON.stringify(currentProject));
    if (history.length > 50) history.shift();
    future = [];
  }

  function undo() {
    if (!history.length) return;
    future.push(JSON.stringify(currentProject));
    const snapshot = history.pop();
    const index = projects.findIndex((project) => project.id === currentProject.id);
    projects[index] = JSON.parse(snapshot);
    currentProject = projects[index];
    saveProjects();
    renderEditor();
  }

  function redo() {
    if (!future.length) return;
    history.push(JSON.stringify(currentProject));
    const snapshot = future.pop();
    const index = projects.findIndex((project) => project.id === currentProject.id);
    projects[index] = JSON.parse(snapshot);
    currentProject = projects[index];
    saveProjects();
    renderEditor();
  }

  function buildWorkspace() {
    appView.innerHTML = `
      <div class="klips-app-shell">
        <div class="klips-workspace-header">
          <div class="klips-project-heading">
            <p class="eyebrow"><span class="eyebrow-dot"></span> KLIPSBUILDER</p>
            <input id="project-title" type="text" value="Untitled video" aria-label="Project title" />
            <div class="klips-project-picker">
              <select id="project-select" aria-label="Saved project"></select>
              <button type="button" class="klips-delete-project" id="delete-project" title="Delete project" aria-label="Delete project">Delete</button>
            </div>
          </div>
          <div class="klips-workspace-actions">
            <span id="free-creations">5 free creations left</span>
            <button type="button" class="icon-button" id="undo-button" title="Undo" aria-label="Undo">↶</button>
            <button type="button" class="icon-button" id="redo-button" title="Redo" aria-label="Redo">↷</button>
            <button type="button" class="button button-small" id="preview-button">Preview</button>
            <button type="button" class="button button-small button-dark" id="export-video">Export video</button>
            <button type="button" class="button button-small" id="account-name">Account</button>
            <button type="button" class="button button-small" id="logout-button">Sign out</button>
          </div>
        </div>
        <div class="klips-studio">
          <aside class="klips-toolrail" aria-label="Workspace tools">
            <button type="button" class="klips-tool is-active" data-tool="media"><span>▧</span><small>Media</small></button>
            <button type="button" class="klips-tool" data-tool="text"><span>T</span><small>Text</small></button>
            <button type="button" class="klips-tool" data-tool="scenes"><span>☷</span><small>Scenes</small></button>
            <button type="button" class="klips-tool" data-tool="ai"><span>✦</span><small>AI</small></button>
            <button type="button" class="klips-tool" data-tool="audio"><span>♪</span><small>Audio</small></button>
            <button type="button" class="klips-tool" data-tool="settings"><span>⚙</span><small>Settings</small></button>
          </aside>
          <aside class="klips-tool-panel">
            <section class="klips-tool-section" data-panel="media">
              <div class="klips-panel-heading"><div><span>Library</span><h2>Media</h2></div><button type="button" id="new-project" class="icon-button" title="New project" aria-label="New project">+</button></div>
              <label class="klips-upload" for="media-upload"><span>＋</span><strong>Upload media</strong><small>Images and videos</small></label>
              <input id="media-upload" type="file" accept="image/*,video/*" hidden />
              <div id="media-library" class="klips-media-library"></div>
            </section>
            <section class="klips-tool-section" data-panel="text" hidden>
              <div class="klips-panel-heading"><div><span>On-screen</span><h2>Text</h2></div></div>
              <label class="klips-field"><span>Title</span><input id="scene-title" type="text" placeholder="Scene title" /></label>
              <label class="klips-field"><span>Caption</span><textarea id="scene-text" rows="5" placeholder="Write a clear caption or voiceover"></textarea></label>
              <label class="klips-field"><span>Position</span><select id="text-position"><option value="bottom">Bottom</option><option value="center">Center</option><option value="top">Top</option></select></label>
              <label class="klips-field"><span>Text style</span><select id="text-style"><option value="bold">Bold headline</option><option value="clean">Clean subtitle</option><option value="outlined">Outlined</option></select></label>
            </section>
            <section class="klips-tool-section" data-panel="scenes" hidden>
              <div class="klips-panel-heading"><div><span>Story</span><h2>Scenes</h2></div><button type="button" id="add-scene" class="icon-button" title="Add scene" aria-label="Add scene">+</button></div>
              <div id="scene-list" class="klips-scene-list"></div>
            </section>
            <section class="klips-tool-section" data-panel="ai" hidden>
              <div class="klips-panel-heading"><div><span>Assistant</span><h2>AI tools</h2></div></div>
              <label class="klips-field"><span>Video goal</span><textarea id="ai-topic" rows="4" placeholder="Example: explain an IT support service for small businesses"></textarea></label>
              <label class="klips-field"><span>Tone</span><select id="project-style"><option value="professional">Professional</option><option value="friendly">Friendly</option><option value="educational">Educational</option><option value="promotional">Promotional</option></select></label>
              <button type="button" class="button button-dark" id="generate-script">Generate script</button>
              <button type="button" class="button" id="generate-scenes">Build scene plan</button>
              <button type="button" class="button" id="improve-text">Improve selected text</button>
              <div id="ai-status" class="klips-ai-status">Local AI assistant ready</div>
            </section>
            <section class="klips-tool-section" data-panel="audio" hidden>
              <div class="klips-panel-heading"><div><span>Sound</span><h2>Audio</h2></div></div>
              <label class="klips-field"><span>Music</span><select id="music-track"><option value="none">No music</option><option value="calm">Calm</option><option value="upbeat">Upbeat</option><option value="cinematic">Cinematic</option></select></label>
              <label class="klips-field"><span>Music volume</span><input id="music-volume" type="range" min="0" max="100" value="25" /></label>
              <label class="klips-field"><span>Voice</span><select id="voice-select"></select></label>
              <button type="button" class="button" id="narrate-button">Preview voice</button>
            </section>
            <section class="klips-tool-section" data-panel="settings" hidden>
              <div class="klips-panel-heading"><div><span>Canvas</span><h2>Settings</h2></div></div>
              <label class="klips-field"><span>Format</span><select id="project-format"><option value="9:16">9:16 Vertical</option><option value="16:9">16:9 Landscape</option><option value="1:1">1:1 Square</option></select></label>
              <label class="klips-field"><span>Scene duration</span><input id="scene-duration" type="number" min="1" max="60" value="4" /></label>
              <label class="klips-field"><span>Transition</span><select id="scene-transition"><option value="fade">Fade</option><option value="slide">Slide</option><option value="zoom">Zoom</option><option value="none">None</option></select></label>
              <div class="klips-palette-field">
                <span>Background palette</span>
                <div class="klips-color-palettes" aria-label="Background color presets">
                  <button type="button" class="klips-color-palette" data-background="#101c2c" data-accent="#78ddc4" style="--palette-a:#101c2c;--palette-b:#78ddc4" title="Midnight mint" aria-label="Midnight mint palette"></button>
                  <button type="button" class="klips-color-palette" data-background="#173c38" data-accent="#f4c777" style="--palette-a:#173c38;--palette-b:#f4c777" title="Forest gold" aria-label="Forest gold palette"></button>
                  <button type="button" class="klips-color-palette" data-background="#3d3155" data-accent="#b6a1d7" style="--palette-a:#3d3155;--palette-b:#b6a1d7" title="Purple lilac" aria-label="Purple lilac palette"></button>
                  <button type="button" class="klips-color-palette" data-background="#712d38" data-accent="#f2b6c0" style="--palette-a:#712d38;--palette-b:#f2b6c0" title="Berry rose" aria-label="Berry rose palette"></button>
                  <button type="button" class="klips-color-palette" data-background="#264653" data-accent="#e9c46a" style="--palette-a:#264653;--palette-b:#e9c46a" title="Ocean ochre" aria-label="Ocean ochre palette"></button>
                  <button type="button" class="klips-color-palette" data-background="#30343f" data-accent="#c5d8a4" style="--palette-a:#30343f;--palette-b:#c5d8a4" title="Graphite sage" aria-label="Graphite sage palette"></button>
                </div>
              </div>
              <label class="klips-field"><span>Background</span><input id="scene-background" type="color" value="#101c2c" /></label>
              <label class="klips-field"><span>Accent</span><input id="scene-accent" type="color" value="#78ddc4" /></label>
            </section>
          </aside>
          <main class="klips-canvas-area">
            <div class="klips-canvas-toolbar">
              <div class="canvas-tools"><button type="button" class="canvas-tool is-active">Select</button><button type="button" class="canvas-tool">Text</button><button type="button" class="canvas-tool">Crop</button></div>
              <div class="canvas-zoom"><button type="button" id="zoom-out">−</button><span id="zoom-label">75%</span><button type="button" id="zoom-in">＋</button></div>
            </div>
            <div class="klips-stage-wrap">
              <div id="storyboard-preview" class="klips-stage" data-format="9:16">
                <div id="preview-media" class="klips-stage-media"></div>
                <div class="klips-stage-overlay">
                  <span class="klips-stage-brand">asterIT</span>
                  <div class="klips-stage-copy" id="preview-copy"><h2 id="preview-title">Scene title</h2><p id="preview-text">Scene text appears here.</p></div>
                  <div class="klips-stage-progress"><i id="preview-progress"></i></div>
                </div>
              </div>
            </div>
          </main>
          <aside class="klips-inspector">
            <div class="klips-inspector-heading"><span>Inspector</span><h2 id="inspector-title">Scene settings</h2></div>
            <div class="klips-inspector-section"><h3>Text position</h3><div class="position-grid"><button type="button" data-position="top">Top</button><button type="button" data-position="center">Center</button><button type="button" data-position="bottom" class="is-active">Bottom</button></div></div>
            <div class="klips-inspector-section"><h3>Animation</h3><select id="inspector-animation"><option value="fade">Fade</option><option value="slide">Slide</option><option value="zoom">Zoom</option><option value="none">None</option></select></div>
            <div class="klips-inspector-section"><h3>Duration</h3><input id="inspector-duration" type="range" min="1" max="30" value="4" /><span id="duration-label">4 seconds</span></div>
            <div class="klips-inspector-section"><h3>Export</h3><button type="button" class="button button-dark" id="export-project">Project JSON</button><button type="button" class="button" id="export-script">Script TXT</button><button type="button" class="button" id="export-srt">SRT captions</button></div>
          </aside>
        </div>
        <div class="klips-timeline">
          <div class="klips-timeline-toolbar"><div><button type="button" id="play-button" class="timeline-play">▶</button><span id="timeline-time">00:00 / 00:00</span></div><div><button type="button" id="timeline-zoom-out">−</button><span id="timeline-scale">Fit</span><button type="button" id="timeline-zoom-in">＋</button></div></div>
          <div class="klips-timeline-ruler" id="timeline-ruler"></div>
          <div class="klips-timeline-tracks">
            <div class="timeline-track-label">Video</div><div id="video-timeline" class="timeline-track"></div>
            <div class="timeline-track-label">Text</div><div id="text-timeline" class="timeline-track"></div>
            <div class="timeline-track-label">Audio</div><div id="audio-timeline" class="timeline-track"></div>
          </div>
        </div>
      </div>
    `;

    bindWorkspace();
  }

  function bindWorkspace() {
    document.querySelectorAll(".klips-tool").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll(".klips-tool").forEach((item) => item.classList.remove("is-active"));
        document.querySelectorAll(".klips-tool-section").forEach((panel) => panel.hidden = true);
        button.classList.add("is-active");
        const panel = document.querySelector(`[data-panel="${button.dataset.tool}"]`);
        if (panel) panel.hidden = false;
      });
    });

    document.querySelector("#new-project")?.addEventListener("click", () => createProject(true));
    document.querySelector("#delete-project")?.addEventListener("click", deleteProject);
    document.querySelector("#logout-button")?.addEventListener("click", logout);
    document.querySelector("#undo-button")?.addEventListener("click", undo);
    document.querySelector("#redo-button")?.addEventListener("click", redo);
    document.querySelector("#project-select")?.addEventListener("change", (event) => selectProject(event.target.value));
    document.querySelector("#project-title")?.addEventListener("change", (event) => {
      if (!currentProject) return;
      pushHistory();
      currentProject.title = event.target.value.trim() || "Untitled video";
      saveProjects();
      renderProjectList();
    });
    document.querySelector("#project-format")?.addEventListener("change", (event) => {
      pushHistory();
      currentProject.format = event.target.value;
      saveProjects();
      renderEditor();
    });
    document.querySelector("#project-style")?.addEventListener("change", (event) => {
      pushHistory();
      currentProject.style = event.target.value;
      saveProjects();
    });
    document.querySelector("#music-track")?.addEventListener("change", (event) => {
      pushHistory();
      currentProject.music = event.target.value;
      saveProjects();
    });
    document.querySelector("#music-volume")?.addEventListener("input", (event) => {
      currentProject.volume = Number(event.target.value);
      saveProjects();
    });
    document.querySelector("#account-name")?.addEventListener("click", () => {
      alert(account ? `Signed in as ${account.name || account.email}` : "You are using the local free workspace.");
    });

    bindSceneFields();
    bindMedia();
    bindAI();
    bindPlayback();
    bindExport();
  }

  function bindSceneFields() {
    const sceneTitle = document.querySelector("#scene-title");
    const sceneText = document.querySelector("#scene-text");
    const textPosition = document.querySelector("#text-position");
    const textStyle = document.querySelector("#text-style");
    const duration = document.querySelector("#scene-duration");
    const transition = document.querySelector("#scene-transition");
    const background = document.querySelector("#scene-background");
    const accent = document.querySelector("#scene-accent");
    const inspectorDuration = document.querySelector("#inspector-duration");
    const inspectorAnimation = document.querySelector("#inspector-animation");

    const mutateScene = (field, value) => {
      if (!currentProject) return;
      pushHistory();
      Object.assign(currentProject.scenes[selectedSceneIndex], { [field]: value });
      saveProjects();
      renderEditor();
    };

    sceneTitle?.addEventListener("change", (event) => mutateScene("title", event.target.value));
    sceneText?.addEventListener("change", (event) => mutateScene("text", event.target.value));
    textPosition?.addEventListener("change", (event) => mutateScene("position", event.target.value));
    textStyle?.addEventListener("change", (event) => mutateScene("style", event.target.value));
    duration?.addEventListener("change", (event) => mutateScene("duration", Math.max(1, Math.min(60, Number(event.target.value)))));
    transition?.addEventListener("change", (event) => mutateScene("transition", event.target.value));
    background?.addEventListener("change", (event) => mutateScene("background", event.target.value));
    accent?.addEventListener("change", (event) => mutateScene("accent", event.target.value));
    document.querySelectorAll(".klips-color-palette").forEach((button) => {
      button.addEventListener("click", () => {
        if (!currentProject) return;
        pushHistory();
        Object.assign(currentProject.scenes[selectedSceneIndex], {
          background: button.dataset.background,
          accent: button.dataset.accent
        });
        saveProjects();
        renderEditor();
      });
    });
    inspectorDuration?.addEventListener("input", (event) => {
      const scene = currentProject?.scenes[selectedSceneIndex];
      if (!scene) return;
      scene.duration = Math.max(1, Math.min(30, Number(event.target.value)));
      document.querySelector("#duration-label").textContent = `${scene.duration} seconds`;
      saveProjects();
      renderTimeline();
      renderPreviewProgress();
    });
    inspectorDuration?.addEventListener("change", () => {
      pushHistory();
      saveProjects();
    });
    inspectorAnimation?.addEventListener("change", (event) => mutateScene("animation", event.target.value));
    document.querySelectorAll("[data-position]").forEach((button) => {
      button.addEventListener("click", () => mutateScene("position", button.dataset.position));
    });

    document.querySelector("#add-scene")?.addEventListener("click", () => {
      pushHistory();
      currentProject.scenes.push({
        title: `Scene ${currentProject.scenes.length + 1}`,
        text: "Add a clear message for this scene.",
        duration: 4,
        position: "bottom",
        style: "bold",
        animation: "fade",
        transition: "fade",
        background: "#101c2c",
        accent: "#78ddc4",
        mediaId: null,
        mediaName: ""
      });
      selectedSceneIndex = currentProject.scenes.length - 1;
      saveProjects();
      renderEditor();
    });
  }

  function bindMedia() {
    document.querySelector("#media-upload")?.addEventListener("change", async (event) => {
      const files = Array.from(event.target.files || []);
      if (!files.length) return;
      for (const file of files) {
        const id = "media-" + Date.now() + "-" + Math.random().toString(36).slice(2);
        await putMedia(id, file);
      }
      event.target.value = "";
      await renderMediaLibrary();
    });
  }

  function bindAI() {
    document.querySelector("#generate-script")?.addEventListener("click", generateScript);
    document.querySelector("#generate-scenes")?.addEventListener("click", generateScenePlan);
    document.querySelector("#improve-text")?.addEventListener("click", improveSelectedText);
  }

  function bindPlayback() {
    document.querySelector("#play-button")?.addEventListener("click", togglePlayback);
    document.querySelector("#preview-button")?.addEventListener("click", togglePlayback);
    document.querySelector("#narrate-button")?.addEventListener("click", narrateCurrentScene);
    document.querySelector("#timeline-zoom-in")?.addEventListener("click", () => setTimelineZoom(Math.min(150, zoom + 10)));
    document.querySelector("#timeline-zoom-out")?.addEventListener("click", () => setTimelineZoom(Math.max(50, zoom - 10)));
    document.querySelector("#zoom-in")?.addEventListener("click", () => setStageZoom(Math.min(110, zoom + 10)));
    document.querySelector("#zoom-out")?.addEventListener("click", () => setStageZoom(Math.max(50, zoom - 10)));

    if ("speechSynthesis" in window) {
      const voices = speechSynthesis.getVoices();
      populateVoices(voices);
      speechSynthesis.onvoiceschanged = () => populateVoices(speechSynthesis.getVoices());
    }
  }

  function bindExport() {
    document.querySelector("#export-project")?.addEventListener("click", exportProject);
    document.querySelector("#export-script")?.addEventListener("click", exportScript);
    document.querySelector("#export-srt")?.addEventListener("click", exportSrt);
    document.querySelector("#export-video")?.addEventListener("click", exportWebM);
  }

  function renderProjectList() {
    const select = document.querySelector("#project-select");
    if (!select) return;
    select.innerHTML = projects.map((project) => (
      `<option value="${escapeHtml(project.id)}"${project.id === currentProject?.id ? " selected" : ""}>${escapeHtml(project.title)}</option>`
    )).join("");
  }

  function renderEditor() {
    if (!currentProject) return;
    if (selectedSceneIndex >= currentProject.scenes.length) selectedSceneIndex = 0;
    const scene = currentProject.scenes[selectedSceneIndex];

    const title = document.querySelector("#project-title");
    const format = document.querySelector("#project-format");
    const style = document.querySelector("#project-style");
    const music = document.querySelector("#music-track");
    const volume = document.querySelector("#music-volume");
    if (title) title.value = currentProject.title;
    if (format) format.value = currentProject.format;
    if (style) style.value = currentProject.style;
    if (music) music.value = currentProject.music;
    if (volume) volume.value = currentProject.volume;

    const accountName = document.querySelector("#account-name");
    if (accountName) accountName.textContent = account?.name || "Account";

    const fields = {
      "#scene-title": scene.title,
      "#scene-text": scene.text,
      "#text-position": scene.position,
      "#text-style": scene.style,
      "#scene-duration": scene.duration,
      "#scene-transition": scene.transition,
      "#scene-background": scene.background,
      "#scene-accent": scene.accent,
      "#inspector-animation": scene.animation,
      "#inspector-duration": scene.duration
    };
    Object.entries(fields).forEach(([selector, value]) => {
      const node = document.querySelector(selector);
      if (node) node.value = value;
    });
    const durationLabel = document.querySelector("#duration-label");
    if (durationLabel) durationLabel.textContent = `${scene.duration} seconds`;
    document.querySelectorAll("[data-position]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.position === scene.position);
    });
    const inspectorTitle = document.querySelector("#inspector-title");
    if (inspectorTitle) inspectorTitle.textContent = scene.title || "Scene settings";

    renderProjectList();
    renderSceneList();
    renderPreview();
    renderTimeline();
    renderMediaLibrary();
    updateFreeCreations();
  }

  function renderSceneList() {
    const list = document.querySelector("#scene-list");
    if (!list) return;
    list.innerHTML = currentProject.scenes.map((scene, index) => `
      <button type="button" class="klips-scene-item${index === selectedSceneIndex ? " is-active" : ""}" data-scene-index="${index}">
        <span class="klips-scene-thumb">${String(index + 1).padStart(2, "0")}</span>
        <span class="klips-scene-copy"><strong>${escapeHtml(scene.title)}</strong><small>${scene.duration}s · ${escapeHtml(scene.mediaName || "No media")}</small></span>
      </button>
    `).join("");
    list.querySelectorAll("[data-scene-index]").forEach((button) => {
      button.addEventListener("click", () => {
        selectedSceneIndex = Number(button.dataset.sceneIndex);
        renderEditor();
      });
    });
  }

  async function renderPreview() {
    if (!currentProject) return;
    const scene = currentProject.scenes[selectedSceneIndex];
    const stage = document.querySelector("#storyboard-preview");
    const title = document.querySelector("#preview-title");
    const text = document.querySelector("#preview-text");
    const copy = document.querySelector("#preview-copy");
    const previewMedia = document.querySelector("#preview-media");
    if (!scene || !stage) return;

    stage.dataset.format = currentProject.format;
    stage.style.setProperty("--scene-background", scene.background);
    stage.style.setProperty("--scene-accent", scene.accent);
    stage.className = `klips-stage klips-stage-${scene.animation}`;
    if (title) title.textContent = scene.title;
    if (text) text.textContent = scene.text;
    if (copy) {
      copy.dataset.position = scene.position;
      copy.dataset.style = scene.style;
    }
    if (previewMedia) {
      previewMedia.innerHTML = "";
      if (scene.mediaId) {
        const media = await getMedia(scene.mediaId);
        if (media?.file) {
          const url = URL.createObjectURL(media.file);
          previewMedia.innerHTML = media.file.type.startsWith("video/")
            ? `<video src="${url}" muted loop playsinline autoplay></video>`
            : `<img src="${url}" alt="" />`;
        }
      }
    }
    renderPreviewProgress();
  }

  function renderPreviewProgress() {
    const progress = document.querySelector("#preview-progress");
    if (!progress || !currentProject) return;
    const total = currentProject.scenes.reduce((sum, scene) => sum + Number(scene.duration || 0), 0);
    let elapsed = 0;
    for (let i = 0; i < selectedSceneIndex; i++) elapsed += Number(currentProject.scenes[i].duration || 0);
    const scene = currentProject.scenes[selectedSceneIndex];
    const ratio = isPlaying ? Math.max(0, Math.min(100, (playbackElapsed / Math.max(1, total)) * 100)) : ((elapsed + (scene?.duration || 0) * 0.35) / Math.max(1, total)) * 100;
    progress.style.width = `${ratio}%`;
  }

  async function renderMediaLibrary() {
    const library = document.querySelector("#media-library");
    if (!library) return;
    const media = await listMedia();
    if (!media.length) {
      library.innerHTML = `<div class="klips-media-empty"><span>＋</span><p>No media yet</p></div>`;
      return;
    }
    library.innerHTML = media.slice().reverse().map((item) => `
      <button type="button" class="klips-media-item" data-media-id="${escapeHtml(item.id)}" title="Use ${escapeHtml(item.name)}">
        <span class="klips-media-icon">${item.type.startsWith("video/") ? "▶" : "▧"}</span>
        <span><strong>${escapeHtml(item.name)}</strong><small>${formatBytes(item.size)}</small></span>
      </button>
    `).join("");
    library.querySelectorAll("[data-media-id]").forEach((button) => {
      button.addEventListener("click", async () => {
        const item = media.find((entry) => entry.id === button.dataset.mediaId);
        if (!item || !currentProject) return;
        pushHistory();
        const scene = currentProject.scenes[selectedSceneIndex];
        scene.mediaId = item.id;
        scene.mediaName = item.name;
        saveProjects();
        renderEditor();
      });
    });
  }

  function formatBytes(bytes) {
    const value = Number(bytes || 0);
    if (value < 1024) return `${value} B`;
    if (value < 1048576) return `${Math.round(value / 1024)} KB`;
    return `${(value / 1048576).toFixed(1)} MB`;
  }

  function renderTimeline() {
    const video = document.querySelector("#video-timeline");
    const text = document.querySelector("#text-timeline");
    const audio = document.querySelector("#audio-timeline");
    const ruler = document.querySelector("#timeline-ruler");
    const time = document.querySelector("#timeline-time");
    if (!currentProject) return;
    const total = currentProject.scenes.reduce((sum, scene) => sum + Number(scene.duration || 0), 0);
    if (time) time.textContent = `00:00 / ${formatTime(total)}`;
    if (ruler) {
      ruler.innerHTML = Array.from({ length: Math.max(5, total + 1) }, (_, index) => `<span>${index % 5 === 0 ? formatTime(index) : ""}</span>`).join("");
    }
    if (video) video.innerHTML = currentProject.scenes.map((scene, index) => `
      <button type="button" class="timeline-clip timeline-video${index === selectedSceneIndex ? " is-active" : ""}" data-timeline-index="${index}" style="flex:${Math.max(1, scene.duration)}">
        <span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(scene.title)}</strong>
      </button>
    `).join("");
    if (text) text.innerHTML = currentProject.scenes.map((scene, index) => `
      <button type="button" class="timeline-clip timeline-text${index === selectedSceneIndex ? " is-active" : ""}" data-timeline-index="${index}" style="flex:${Math.max(1, scene.duration)}"><strong>${escapeHtml(scene.title)}</strong></button>
    `).join("");
    if (audio) audio.innerHTML = `<button type="button" class="timeline-clip timeline-audio" style="flex:${Math.max(1, total)}"><strong>${currentProject.music === "none" ? "Narration" : `${currentProject.music} music`}</strong></button>`;
    document.querySelectorAll("[data-timeline-index]").forEach((button) => {
      button.addEventListener("click", () => {
        selectedSceneIndex = Number(button.dataset.timelineIndex);
        playbackElapsed = currentProject.scenes.slice(0, selectedSceneIndex).reduce((sum, scene) => sum + Number(scene.duration), 0);
        renderEditor();
      });
    });
  }

  function formatTime(seconds) {
    const safe = Math.max(0, Math.round(Number(seconds) || 0));
    return `${String(Math.floor(safe / 60)).padStart(2, "0")}:${String(safe % 60).padStart(2, "0")}`;
  }

  function setTimelineZoom(value) {
    zoom = value;
    const scale = document.querySelector("#timeline-scale");
    if (scale) scale.textContent = value === 75 ? "Fit" : `${value}%`;
  }

  function setStageZoom(value) {
    zoom = value;
    const label = document.querySelector("#zoom-label");
    const stage = document.querySelector("#storyboard-preview");
    if (label) label.textContent = `${value}%`;
    if (stage) stage.style.setProperty("--stage-scale", String(value / 75));
  }

  function togglePlayback() {
    if (!currentProject) return;
    if (isPlaying) {
      stopPlayback();
      return;
    }
    isPlaying = true;
    playbackElapsed = 0;
    selectedSceneIndex = 0;
    const playButton = document.querySelector("#play-button");
    const previewButton = document.querySelector("#preview-button");
    if (playButton) playButton.textContent = "Ⅱ";
    if (previewButton) previewButton.textContent = "Stop";
    renderEditor();
    let last = performance.now();
    playbackTimer = window.setInterval(() => {
      const now = performance.now();
      playbackElapsed += (now - last) / 1000;
      last = now;
      const total = currentProject.scenes.reduce((sum, scene) => sum + Number(scene.duration || 0), 0);
      if (playbackElapsed >= total) {
        stopPlayback();
        playbackElapsed = total;
        renderTimeline();
        renderPreviewProgress();
        return;
      }
      let elapsed = 0;
      let nextIndex = 0;
      currentProject.scenes.forEach((scene, index) => {
        if (playbackElapsed >= elapsed + Number(scene.duration) && index < currentProject.scenes.length - 1) nextIndex = index + 1;
        elapsed += Number(scene.duration);
      });
      if (nextIndex !== selectedSceneIndex) {
        selectedSceneIndex = nextIndex;
        renderPreview();
        renderSceneList();
      }
      const time = document.querySelector("#timeline-time");
      if (time) time.textContent = `${formatTime(playbackElapsed)} / ${formatTime(total)}`;
      renderPreviewProgress();
    }, 100);
  }

  function stopPlayback() {
    isPlaying = false;
    if (playbackTimer) window.clearInterval(playbackTimer);
    playbackTimer = null;
    const playButton = document.querySelector("#play-button");
    const previewButton = document.querySelector("#preview-button");
    if (playButton) playButton.textContent = "▶";
    if (previewButton) previewButton.textContent = "Preview";
  }

  function populateVoices(voices) {
    const select = document.querySelector("#voice-select");
    if (!select) return;
    const useful = voices.length ? voices : [{ name: "System voice", lang: "default", voiceURI: "" }];
    select.innerHTML = useful.map((voice, index) => `<option value="${index}">${escapeHtml(voice.name)} · ${escapeHtml(voice.lang || "")}</option>`).join("");
  }

  function narrateCurrentScene() {
    if (!("speechSynthesis" in window) || !currentProject) {
      alert("Voice preview is not supported in this browser.");
      return;
    }
    speechSynthesis.cancel();
    const scene = currentProject.scenes[selectedSceneIndex];
    const utterance = new SpeechSynthesisUtterance(`${scene.title}. ${scene.text}`);
    const voices = speechSynthesis.getVoices();
    const select = document.querySelector("#voice-select");
    if (select && voices[Number(select.value)]) utterance.voice = voices[Number(select.value)];
    speechSynthesis.speak(utterance);
  }

  function cleanTopic(topic) {
    return topic.replace(/\s+/g, " ").replace(/[.!?]+$/, "").trim();
  }

  function generateScript() {
    if (!currentProject) return;
    const topicInput = document.querySelector("#ai-topic");
    const status = document.querySelector("#ai-status");
    const topic = cleanTopic(topicInput?.value || "your product or service");
    const style = currentProject.style;
    pushHistory();
    const openings = {
      professional: `A clear, practical solution for ${topic}.`,
      friendly: `Have you been looking for a better way to handle ${topic}?`,
      educational: `Here is a simple way to understand ${topic}.`,
      promotional: `Discover a smarter approach to ${topic}.`
    };
    const scenes = [
      { title: "Hook", text: openings[style] || openings.professional, duration: 4, position: "bottom", style: "bold", animation: "fade", transition: "fade", background: "#101c2c", accent: "#78ddc4", mediaId: null, mediaName: "" },
      { title: "The challenge", text: `The challenge is often that ${topic} becomes complicated before it becomes useful.`, duration: 6, position: "bottom", style: "clean", animation: "slide", transition: "slide", background: "#173c38", accent: "#f4c777", mediaId: null, mediaName: "" },
      { title: "The solution", text: `Our approach makes ${topic} easier to understand, use and act on.`, duration: 7, position: "center", style: "bold", animation: "zoom", transition: "fade", background: "#29443f", accent: "#78ddc4", mediaId: null, mediaName: "" },
      { title: "Benefits", text: "Clear steps, practical results and support that keeps moving with you.", duration: 6, position: "bottom", style: "clean", animation: "fade", transition: "slide", background: "#173c38", accent: "#f4c777", mediaId: null, mediaName: "" },
      { title: "Call to action", text: "Take the next step today.", duration: 4, position: "bottom", style: "bold", animation: "zoom", transition: "fade", background: "#101c2c", accent: "#78ddc4", mediaId: null, mediaName: "" }
    ];
    currentProject.scenes = scenes;
    selectedSceneIndex = 0;
    saveProjects();
    renderEditor();
    if (status) status.textContent = "Script generated locally for 5 scenes.";
  }

  function generateScenePlan() {
    if (!currentProject) return;
    const topic = cleanTopic(document.querySelector("#ai-topic")?.value || "AsterIT video");
    pushHistory();
    const plan = [
      ["Attention", `Show the central message: ${topic}.`, 4],
      ["Context", "Explain the problem or opportunity in one clear sentence.", 5],
      ["Process", "Present the three most important steps or features.", 7],
      ["Proof", "Add a result, example or short customer message.", 5],
      ["Action", "Close with one direct next step.", 4]
    ];
    currentProject.scenes = plan.map(([title, text, duration], index) => ({
      title,
      text,
      duration,
      position: index === 2 ? "center" : "bottom",
      style: index === 0 || index === 4 ? "bold" : "clean",
      animation: index % 2 ? "slide" : "fade",
      transition: index === plan.length - 1 ? "fade" : "slide",
      background: index % 2 ? "#173c38" : "#101c2c",
      accent: index % 2 ? "#f4c777" : "#78ddc4",
      mediaId: null,
      mediaName: ""
    }));
    selectedSceneIndex = 0;
    saveProjects();
    renderEditor();
    const status = document.querySelector("#ai-status");
    if (status) status.textContent = "Scene plan created. Select a scene to refine it.";
  }

  function improveSelectedText() {
    if (!currentProject) return;
    const scene = currentProject.scenes[selectedSceneIndex];
    if (!scene) return;
    pushHistory();
    const source = cleanTopic(scene.text);
    const replacements = [
      [/\bStart with\b/gi, "Begin with"],
      [/\bExplain\b/gi, "Clearly explain"],
      [/\bTell\b/gi, "Invite"],
      [/\bvery\b/gi, ""]
    ];
    let improved = source;
    replacements.forEach(([pattern, replacement]) => {
      improved = improved.replace(pattern, replacement);
    });
    improved = improved.replace(/\s+/g, " ").trim();
    scene.text = improved.endsWith(".") ? improved : `${improved}.`;
    if (!improved) scene.text = "Use one clear idea and a direct call to action.";
    saveProjects();
    renderEditor();
    const status = document.querySelector("#ai-status");
    if (status) status.textContent = "Selected text improved locally.";
  }

  function downloadFile(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function safeFilename(value) {
    return String(value || "klips-project").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "klips-project";
  }

  function exportProject() {
    if (!currentProject) return;
    downloadFile(`${safeFilename(currentProject.title)}.json`, JSON.stringify(currentProject, null, 2), "application/json");
  }

  function exportScript() {
    if (!currentProject) return;
    const content = [
      currentProject.title,
      "",
      ...currentProject.scenes.map((scene, index) => `${index + 1}. ${scene.title}\n${scene.text}\nDuration: ${scene.duration}s\n`)
    ].join("\n");
    downloadFile(`${safeFilename(currentProject.title)}-script.txt`, content, "text/plain;charset=utf-8");
  }

  function exportSrt() {
    if (!currentProject) return;
    let start = 0;
    const lines = [];
    currentProject.scenes.forEach((scene, index) => {
      const end = start + Number(scene.duration);
      lines.push(String(index + 1));
      lines.push(`${toSrtTime(start)} --> ${toSrtTime(end)}`);
      lines.push(`${scene.title}\n${scene.text}`);
      lines.push("");
      start = end;
    });
    downloadFile(`${safeFilename(currentProject.title)}.srt`, lines.join("\n"), "application/x-subrip");
  }

  function toSrtTime(seconds) {
    const safe = Math.max(0, Number(seconds) || 0);
    const hours = Math.floor(safe / 3600);
    const minutes = Math.floor((safe % 3600) / 60);
    const secs = Math.floor(safe % 60);
    const millis = Math.round((safe - Math.floor(safe)) * 1000);
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")},${String(millis).padStart(3, "0")}`;
  }

  function wrapText(context, text, x, y, maxWidth, lineHeight) {
    const words = String(text || "").split(/\s+/);
    let line = "";
    let offset = y;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (context.measureText(test).width > maxWidth && line) {
        context.fillText(line, x, offset);
        line = word;
        offset += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) context.fillText(line, x, offset);
  }

  async function exportWebM() {
    if (!currentProject) return;
    if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) {
      alert("WebM export is not supported in this browser. Use a current Chrome or Edge browser.");
      return;
    }
    const sizes = {
      "9:16": [540, 960],
      "16:9": [960, 540],
      "1:1": [540, 540]
    };
    const [width, height] = sizes[currentProject.format] || sizes["9:16"];
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    const stream = canvas.captureStream(30);
    const mimeType = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"]
      .find((type) => MediaRecorder.isTypeSupported(type)) || "";
    const recorder = mimeType
      ? new MediaRecorder(stream, { mimeType })
      : new MediaRecorder(stream);
    const chunks = [];
    recorder.ondataavailable = (event) => {
      if (event.data.size) chunks.push(event.data);
    };
    recorder.start();

    for (const scene of currentProject.scenes) {
      await drawExportScene(context, canvas, scene);
      await new Promise((resolve) => setTimeout(resolve, Number(scene.duration) * 1000));
    }

    recorder.stop();
    await new Promise((resolve) => {
      recorder.onstop = resolve;
    });
    stream.getTracks().forEach((track) => track.stop());
    const blob = new Blob(chunks, { type: "video/webm" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${safeFilename(currentProject.title)}.webm`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function drawExportScene(context, canvas, scene) {
    const width = canvas.width;
    const height = canvas.height;
    context.clearRect(0, 0, width, height);
    context.fillStyle = scene.background || "#101c2c";
    context.fillRect(0, 0, width, height);

    if (scene.mediaId) {
      const media = await getMedia(scene.mediaId);
      if (media?.file) {
        if (media.file.type.startsWith("image/")) {
          const imageUrl = URL.createObjectURL(media.file);
          await new Promise((resolve) => {
            const image = new Image();
            image.onload = () => {
              const scale = Math.max(width / image.width, height / image.height);
              const drawWidth = image.width * scale;
              const drawHeight = image.height * scale;
              context.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
              URL.revokeObjectURL(imageUrl);
              resolve();
            };
            image.onerror = resolve;
            image.src = imageUrl;
          });
        }
      }
    }

    context.fillStyle = "rgba(7,18,28,.58)";
    context.fillRect(0, 0, width, height);
    context.fillStyle = "#ffffff";
    context.textAlign = "left";
    context.font = `800 ${Math.round(width * 0.065)}px Arial`;
    context.fillText("asterIT", width * 0.07, height * 0.08);

    context.fillStyle = scene.accent || "#78ddc4";
    context.beginPath();
    context.arc(width * 0.08, scene.position === "top" ? height * 0.22 : height * 0.72, Math.max(18, width * 0.026), 0, Math.PI * 2);
    context.fill();

    const copyY = scene.position === "top" ? height * 0.28 : scene.position === "center" ? height * 0.48 : height * 0.72;
    context.fillStyle = "#ffffff";
    context.font = `800 ${Math.round(width * 0.073)}px Arial`;
    wrapText(context, scene.title, width * 0.08, copyY, width * 0.84, Math.round(width * 0.09));
    context.fillStyle = "#dfe8e4";
    context.font = `500 ${Math.round(width * 0.037)}px Arial`;
    wrapText(context, scene.text, width * 0.08, copyY + Math.round(width * 0.12), width * 0.84, Math.round(width * 0.055));

    context.fillStyle = "rgba(255,255,255,.24)";
    context.fillRect(width * 0.08, height * 0.92, width * 0.84, Math.max(4, height * 0.006));
    context.fillStyle = scene.accent || "#78ddc4";
    context.fillRect(width * 0.08, height * 0.92, width * 0.38, Math.max(4, height * 0.006));
  }

  function showAuthMessage(message) {
    if (!authMessage) return;
    authMessage.hidden = false;
    authMessage.textContent = message;
  }

  function showApp() {
    authView.hidden = true;
    appView.hidden = false;
    if (headerAccount) headerAccount.textContent = account?.name || "Free workspace";
    buildWorkspace();
    if (!projects.length) createProject(false);
    else selectProject(projects[0].id);
  }

  function showAuth() {
    stopPlayback();
    appView.hidden = true;
    authView.hidden = false;
    if (headerAccount) headerAccount.textContent = "Sign in";
  }

  function logout() {
    localStorage.removeItem(accountKey);
    account = null;
    showAuth();
  }

  function bindAuth() {
    document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("[data-auth-tab]").forEach((item) => item.classList.toggle("is-active", item === tab));
        document.querySelector("#login-form").hidden = tab.dataset.authTab !== "login";
        document.querySelector("#register-form").hidden = tab.dataset.authTab !== "register";
        if (authMessage) authMessage.hidden = true;
      });
    });

    document.querySelector("#login-form")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = document.querySelector("#login-email").value.trim().toLowerCase();
      const password = document.querySelector("#login-password").value;
      const users = loadJson(usersKey, []);
      const user = users.find((item) => item.email === email && item.password === password);
      if (!user) {
        showAuthMessage("No matching local account was found.");
        return;
      }
      account = { name: user.name, email: user.email };
      localStorage.setItem(accountKey, JSON.stringify(account));
      showApp();
    });

    document.querySelector("#register-form")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.querySelector("#register-name").value.trim();
      const email = document.querySelector("#register-email").value.trim().toLowerCase();
      const password = document.querySelector("#register-password").value;
      const users = loadJson(usersKey, []);
      if (users.some((item) => item.email === email)) {
        showAuthMessage("A local account already exists for this email.");
        return;
      }
      users.push({ name, email, password });
      localStorage.setItem(usersKey, JSON.stringify(users));
      account = { name, email };
      localStorage.setItem(accountKey, JSON.stringify(account));
      showApp();
    });

    document.querySelector("#continue-free")?.addEventListener("click", () => {
      account = null;
      showApp();
    });
    headerAccount?.addEventListener("click", () => {
      if (account) {
        showAuth();
      } else {
        showAuth();
      }
    });
  }

  function init() {
    projects = loadJson(projectsKey, []);
    account = loadJson(accountKey, null);
    bindAuth();
    if (account || projects.length) showApp();
    else showAuth();
  }

  init();
})();
