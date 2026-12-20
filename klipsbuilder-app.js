(function () {
  const accountKey="asterit-klipsbuilder-account";
  const projectsKey="asterit-klipsbuilder-projects";
  const freeCreationsKey="asterit-klipsbuilder-free-creations";
  const freeCreationsLimit=5;
  const authView=document.querySelector("#auth-view");
  const appView=document.querySelector("#app-view");
  const accountName=document.querySelector("#account-name");
  const headerAccount=document.querySelector("#header-account");
  const authMessage=document.querySelector("#auth-message");
  let account=null;
  let projects=[];
  let currentProject=null;
  let mediaDb=null;

  function openMediaDb(){
    return new Promise((resolve,reject)=>{
      const request=indexedDB.open("asterit-klipsbuilder-media",1);
      request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains("media"))db.createObjectStore("media",{keyPath:"id"})};
      request.onsuccess=()=>{mediaDb=request.result;resolve(mediaDb)};
      request.onerror=()=>reject(request.error);
    });
  }
  async function putMedia(id,file){
    if(!mediaDb)await openMediaDb();
    return new Promise((resolve,reject)=>{
      const tx=mediaDb.transaction("media","readwrite");
      tx.objectStore("media").put({id,file,name:file.name,type:file.type,size:file.size,updatedAt:new Date().toISOString()});
      tx.oncomplete=()=>resolve();
      tx.onerror=()=>reject(tx.error);
    });
  }
  async function getMedia(id){
    if(!mediaDb)await openMediaDb();
    return new Promise((resolve,reject)=>{
      const tx=mediaDb.transaction("media","readonly");
      const req=tx.objectStore("media").get(id);
      req.onsuccess=()=>resolve(req.result?.file||null);
      req.onerror=()=>reject(req.error);
    });
  }
  async function deleteMedia(id){
    if(!id)return;
    if(!mediaDb)await openMediaDb();
    return new Promise((resolve,reject)=>{
      const tx=mediaDb.transaction("media","readwrite");
      tx.objectStore("media").delete(id);
      tx.oncomplete=()=>resolve();
      tx.onerror=()=>reject(tx.error);
    });
  }
  function createMediaElement(file,kind){
    const url=URL.createObjectURL(file);
    let element;
    if(file.type.startsWith("video/")||kind==="video"){
      element=document.createElement("video");
      element.controls=true;
      element.playsInline=true;
    }else{
      element=document.createElement("img");
      element.alt=file.name||"Uploaded scene media";
    }
    element.src=url;
    element.dataset.mediaUrl=url;
    return element;
  }
  async function renderMediaPreview(index,container){
    if(!container)return;
    container.innerHTML="";
    const media=currentProject.scenes[index]?.media;
    if(!media)return;
    try{
      const file=await getMedia(media.id);
      if(!file)return;
      const element=createMediaElement(file,media.type?.startsWith("video/")?"video":"image");
      container.appendChild(element);
      const meta=document.createElement("span");
      meta.className="scene-media-meta";
      meta.textContent=media.name||file.name;
      container.appendChild(meta);
      const removeButton=document.createElement("button");
      removeButton.type="button";
      removeButton.className="scene-media-remove";
      removeButton.textContent=localStorage.getItem("asterit-language")==="am"?"ሚዲያ አስወግድ":"Remove media";
      removeButton.addEventListener("click",async()=>{
        const mediaId=currentProject.scenes[index]?.media?.id;
        delete currentProject.scenes[index].media;
        if(mediaId)await deleteMedia(mediaId).catch(()=>{});
        saveProjects();
        container.innerHTML="";
        updatePreview(index);
      });
      container.appendChild(removeButton);
    }catch(error){
      container.textContent="Media preview unavailable";
    }
  }
  function clearPreviewMedia(){
    const container=document.querySelector("#preview-media");
    container.querySelectorAll("[data-media-url]").forEach(element=>{
      URL.revokeObjectURL(element.dataset.mediaUrl);
    });
    container.innerHTML="";
  }
  async function renderPreviewMedia(scene){
    const container=document.querySelector("#preview-media");
    clearPreviewMedia();
    if(!scene?.media)return;
    try{
      const file=await getMedia(scene.media.id);
      if(!file)return;
      container.appendChild(createMediaElement(file,scene.media.type?.startsWith("video/")?"video":"image"));
    }catch(error){
      container.innerHTML="";
    }
  }

  function load(){
    try{account=JSON.parse(localStorage.getItem(accountKey)||"null")}catch{account=null}
    try{projects=JSON.parse(localStorage.getItem(projectsKey)||"[]")}catch{projects=[]}
  }
  function saveProjects(){localStorage.setItem(projectsKey,JSON.stringify(projects))}
  function freeCreationsUsed(){
    const used=Number.parseInt(localStorage.getItem(freeCreationsKey)||"0",10);
    return Number.isFinite(used)?Math.max(0,used):0;
  }
  function updateFreeCreations(){
    const remaining=Math.max(0,freeCreationsLimit-freeCreationsUsed());
    const freeText=document.querySelector("#free-creations");
    if(freeText)freeText.textContent=`${remaining} of ${freeCreationsLimit} free creations left`;
    const newProjectButton=document.querySelector("#new-project");
    if(newProjectButton)newProjectButton.disabled=remaining===0;
  }
  function consumeFreeCreation(){
    const used=freeCreationsUsed();
    if(used>=freeCreationsLimit){
      updateFreeCreations();
      alert("You have used all 5 free creations. Contact AsterIT to discuss the next plan.");
      return false;
    }
    localStorage.setItem(freeCreationsKey,String(used+1));
    updateFreeCreations();
    return true;
  }
  function showAuth(message){
    authView.hidden=false;appView.hidden=true;headerAccount.textContent="Sign in";
    if(message){authMessage.textContent=message;authMessage.hidden=false}else{authMessage.hidden=true}
  }
  function showApp(){
    authView.hidden=true;appView.hidden=false;accountName.textContent=account?account.name:"";
    updateFreeCreations();
    headerAccount.textContent=account?"Account":"Free creations";
    if(!projects.length) createProject(false);
    else selectProject(projects[0].id);
  }
  function authenticate(email,password){
    const users=JSON.parse(localStorage.getItem("asterit-klipsbuilder-users")||"[]");
    return users.find(u=>u.email.toLowerCase()==email.toLowerCase()&&u.password===password);
  }

  document.querySelectorAll("[data-auth-tab]").forEach(button=>button.addEventListener("click",()=>{
    document.querySelectorAll("[data-auth-tab]").forEach(b=>b.classList.toggle("is-active",b===button));
    document.querySelector("#login-form").hidden=button.dataset.authTab!== "login";
    document.querySelector("#register-form").hidden=button.dataset.authTab!== "register";
  }));
  document.querySelector("#login-form").addEventListener("submit",(event)=>{
    event.preventEvent?.();
    event.preventDefault();
    const user=authenticate(document.querySelector("#login-email").value.trim(),document.querySelector("#login-password").value);
    if(!user){showAuth("No matching account was found. Create a local account to continue.");return}
    account=user;localStorage.setItem(accountKey,JSON.stringify(account));showApp();
  });
  document.querySelector("#register-form").addEventListener("submit",(event)=>{
    event.preventDefault();
    const name=document.querySelector("#register-name").value.trim();
    const email=document.querySelector("#register-email").value.trim();
    const password=document.querySelector("#register-password").value;
    if(!name||!email||password.length<6)return;
    const users=JSON.parse(localStorage.getItem("asterit-klipsbuilder-users")||"[]");
    if(users.some(u=>u.email.toLowerCase()==email.toLowerCase())){showAuth("An account with this email already exists.");return}
    const user={name,email,password};users.push(user);localStorage.setItem("asterit-klipsbuilder-users",JSON.stringify(users));
    account=user;localStorage.setItem(accountKey,JSON.stringify(account));showApp();
  });
  document.querySelector("#logout-button").addEventListener("click",()=>{localStorage.removeItem(accountKey);account=null;showAuth("You have been signed out.")});
  headerAccount.addEventListener("click",()=>{if(!account)showAuth()});
  document.querySelector("#continue-free").addEventListener("click",()=>showApp());

  function emptyScenes(){
    return [
      {title:"Hook",text:"Start with a clear question or problem.",visual:"A bold headline on a clean background.",duration:4},
      {title:"Key message",text:"Explain the main idea in simple terms.",visual:"A simple diagram or 3 supporting points.",duration:6},
      {title:"Call to action",text:"Tell the viewer what to do next.",visual:"Brand name and one clear action.",duration:4}
    ];
  }
  function createProject(manual=false){
    if(manual&&!consumeFreeCreation())return;
    const project={id:"project-"+Date.now(),title:"Untitled video",format:"9:16",style:"professional",topic:"",scenes:emptyScenes()};
    projects.unshift(project);saveProjects();selectProject(project.id);
  }
  function selectProject(id){
    currentProject=projects.find(p=>p.id===id)||projects[0];
    if(!currentProject)return;
    renderProjectList();renderEditor();
  }
  function renderProjectList(){
    const list=document.querySelector("#project-list");
    list.innerHTML=projects.length?projects.map(p=>'<button type="button" class="project-list-item '+(p.id===currentProject.id?"is-active":"")+'" data-project="'+p.id+'"><strong>'+escapeHtml(p.title||"Untitled video")+'</strong><span>'+escapeHtml(p.format)+" · "+p.scenes.length+" scenes"+'</span></button>').join(""):'';
  }
  function renderEditor(){
    document.querySelector("#project-title").value=currentProject.title||"";
    document.querySelector("#project-format").value=currentProject.format||"9:16";
    document.querySelector("#project-style").value=currentProject.style||"professional";
    document.querySelector("#preview-format").textContent=currentProject.format||"9:16";
    document.querySelector("#storyboard-preview").dataset.format=currentProject.format||"9:16";
    renderScenes();
  }
  function renderScenes(){
    const list=document.querySelector("#scene-list");
    const amharic=localStorage.getItem("asterit-language")==="am";
    const labels=amharic?{
      sceneTitle:"የትዕይንት ርዕስ",
      voiceText:"ድምጽ ወይም በማያ ላይ ያለ ጽሁፍ",
      visual:"የምስል አቅጣጫ",
      seconds:"ሰከንዶች",
      media:"ምስል ወይም ቪዲዮ",
      remove:"ትዕይንት አስወግድ"
    }:{
      sceneTitle:"Scene title",
      voiceText:"Voice or on-screen text",
      visual:"Visual direction",
      seconds:"Seconds",
      media:"Image or video",
      remove:"Remove scene"
    };
    list.innerHTML=currentProject.scenes.map((scene,index)=>'<article class="scene-card '+(index===0?"is-active":"")+'" data-scene="'+index+'"><div class="scene-card-top"><strong>'+String(index+1).padStart(2,"0")+'</strong><button type="button" data-remove="'+index+'" aria-label="'+labels.remove+'">×</button></div><label><span>'+labels.sceneTitle+'</span><input type="text" data-field="title" value="'+escapeAttr(scene.title||"")+'"></label><label><span>'+labels.voiceText+'</span><textarea data-field="text" rows="3">'+escapeHtml(scene.text||"")+'</textarea></label><label><span>'+labels.visual+'</span><input type="text" data-field="visual" value="'+escapeAttr(scene.visual||"")+'"></label><label><span>'+labels.seconds+'</span><input type="number" min="1" max="60" data-field="duration" value="'+(scene.duration||4)+'"></label><label><span>'+labels.media+'</span><input type="file" accept="image/*,video/*" data-media-file></label><div class="scene-media-preview" data-media-preview></div></article>').join("");
    list.querySelectorAll(".scene-card").forEach(card=>{
      card.addEventListener("click",()=>{list.querySelectorAll(".scene-card").forEach(c=>c.classList.remove("is-active"));card.classList.add("is-active");const index=Number(card.dataset.scene);updatePreview(index)});
      card.querySelectorAll("[data-field]").forEach(field=>field.addEventListener("input",()=>{
        const index=Number(card.dataset.scene);const key=field.dataset.field;
        currentProject.scenes[index][key]=key==="duration"?Number(field.value||0):field.value;
        saveProjects();updatePreview(index);
      }));
      const mediaInput=card.querySelector("[data-media-file]");
      mediaInput.addEventListener("change",async()=>{
        const file=mediaInput.files?.[0];
        if(!file)return;
        const index=Number(card.dataset.scene);
        const mediaId="media-"+currentProject.id+"-"+index+"-"+Date.now();
        try{
          await putMedia(mediaId,file);
          const previousMediaId=currentProject.scenes[index].media?.id;
          currentProject.scenes[index].media={id:mediaId,name:file.name,type:file.type,size:file.size};
          saveProjects();
          renderMediaPreview(index,card.querySelector("[data-media-preview]"));
          updatePreview(index);
          if(previousMediaId)await deleteMedia(previousMediaId).catch(()=>{});
        }catch(error){
          alert("Media could not be stored in this browser.");
        }
      });
      renderMediaPreview(Number(card.dataset.scene),card.querySelector("[data-media-preview]"));
      card.querySelector("[data-remove]").addEventListener("click",(event)=>{event.stopPropagation();const index=Number(card.dataset.scene);const removedMediaId=currentProject.scenes[index]?.media?.id;currentProject.scenes.splice(index,1);if(!currentProject.scenes.length){currentProject.scenes=emptyScenes()}saveProjects();if(removedMediaId)deleteMedia(removedMediaId).catch(()=>{});renderScenes();updatePreview(0)});
    });
    updatePreview(0);
  }
  function updatePreview(index){
    const sceneIndex=Number.isInteger(index)?index:0;
    const scene=currentProject.scenes[sceneIndex]||{title:"Scene title",text:"Scene text appears here."};
    document.querySelectorAll(".scene-card").forEach((card,cardIndex)=>card.classList.toggle("is-active",cardIndex===sceneIndex));
    document.querySelector("#preview-number").textContent=String(index+1).padStart(2,"0");
    document.querySelector("#preview-title").textContent=scene.title||"Scene title";
    document.querySelector("#preview-text").textContent=scene.text||"Scene text appears here.";
    renderPreviewMedia(scene);
  }
  document.querySelector("#new-project").addEventListener("click",()=>createProject(true));
  document.querySelector("#project-list").addEventListener("click",(event)=>{
    const item=event.target.closest("[data-project]");if(item)selectProject(item.dataset.project);
  });
  document.querySelector("#project-title").addEventListener("input",(event)=>{currentProject.title=event.target.value;saveProjects();renderProjectList()});
  document.querySelector("#project-format").addEventListener("change",(event)=>{currentProject.format=event.target.value;saveProjects();renderEditor()});
  document.querySelector("#project-style").addEventListener("change",(event)=>{currentProject.style=event.target.value;saveProjects()});
  document.querySelector("#add-scene").addEventListener("click",()=>{currentProject.scenes.push({title:"New scene",text:"Add your text or voiceover here.",visual:"Describe the visual.",duration:4});saveProjects();renderScenes();updatePreview(currentProject.scenes.length-1)});

  document.querySelector("#generate-script").addEventListener("click",()=>{
    const topic=document.querySelector("#project-title").value.trim()||"AsterIT service";
    const style=currentProject.style;
    const oldScenes=currentProject.scenes;
    const preservedMedia=oldScenes.map(scene=>scene.media).filter(Boolean);
    currentProject.scenes=[
      {title:"Hook",text:`What if ${topic} could become clearer, faster and easier to understand?`,visual:"Bold question and brand mark",duration:4},
      {title:"Key message",text:`Use ${style} storytelling to explain the value of ${topic} in simple terms.`,visual:"Three simple supporting icons",duration:6},
      {title:"Proof",text:"Show the practical steps, useful outcome and why it matters.",visual:"Step-by-step visual",duration:5},
      {title:"Call to action",text:`Discover ${topic} and take the next step with AsterIT.`,visual:"Contact or visit AsterIT",duration:4}
    ];
    currentProject.scenes.forEach((scene,index)=>{if(preservedMedia[index])scene.media=preservedMedia[index]});
    saveProjects();renderScenes();
  });
  document.querySelector("#generate-scenes").addEventListener("click",()=>{
    const title=document.querySelector("#project-title").value.trim()||"AsterIT video";
    currentProject.scenes.forEach((scene,index)=>{
      scene.title=scene.title||`Scene ${index+1}`;
      scene.visual=scene.visual||`Visual for ${title}: clean diagram, bold text and brand colours`;
    });
    saveProjects();renderScenes();
  });
  function downloadFile(name,content,type){
    const blob=new Blob([content],{type:type||"text/plain;charset=utf-8"});
    const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),500);
  }
  document.querySelector("#export-project").addEventListener("click",()=>downloadFile((currentProject.title||"klips-project").replace(/\s+/g,"-").toLower()+"-project.json",JSON.stringify(currentProject,null,2),"application/json"));
  document.querySelector("#export-script").addEventListener("click",()=>{
    const script=currentProject.scenes.map((s,i)=>`${String(i+1).padStart(2,"0")} — ${s.title}\n${s.text}\nVisual: ${s.visual}\nDuration: ${s.duration||4}s`).join("\n\n");
    downloadFile((currentProject.title||"klips-script").replace(/\s+/g,"-").toLower()+"-script.txt",script,"text/plain");
  });
  function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
  function escapeAttr(value){return escapeHtml(value)}

  load();
  showApp();
})();
