(function () {
  const storageKey = "asterit-support-issues";
  let issues = loadIssues();
  let selectedIssueId = null;

  function loadIssues() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function saveIssues() {
    localStorage.setItem(storageKey, JSON.stringify(issues));
  }

  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function isAmharic() {
    return localStorage.getItem("asterit-language") === "am";
  }

  function text(en, am) {
    return isAmharic() ? am : en;
  }

  function formatDate(value) {
    if (!value) return "-";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "-" : date.toLocaleString();
  }

  function nextIssueId() {
    const next = issues.reduce((maximum, issue) => {
      const match = String(issue.id || "").match(/AST-(\d+)/);
      return match ? Math.max(maximum, Number(match[1])) : maximum;
    }, 0) + 1;
    return "AST-" + String(next).padStart(4, "0");
  }

  function renderStats() {
    const openStatuses = ["New", "In progress", "Waiting"];
    const stats = [
      ["Total", issues.length],
      ["Open", issues.filter((issue) => openStatuses.includes(issue.status)).length],
      ["Critical", issues.filter((issue) => issue.priority === "Critical").length],
      ["Resolved", issues.filter((issue) => ["Resolved", "Closed"].includes(issue.status)).length]
    ];
    document.querySelector("#issue-stats").innerHTML = stats.map(([label, count]) => {
      const translated = text(label, { Total: "ጠቅላላ", Open: "ክፍት", Critical: "አስቸኳይ", Resolved: "የተፈታ" }[label] || label);
      return '<article class="issue-stat"><strong>' + count + '</strong><span>' + translated + '</span></article>';
    }).join("");
  }

  function visibleIssues() {
    const query = document.querySelector("#issue-search").value.trim().toLowerCase();
    const status = document.querySelector("#filter-status").value;
    const priority = document.querySelector("#filter-priority").value;
    return issues.filter((issue) => {
      const searchable = [issue.id, issue.title, issue.category, issue.requester, issue.assignee, issue.description].join(" ").toLowerCase();
      return (!query || searchable.includes(query))
        && (status === "all" || issue.status === status)
        && (priority === "all" || issue.priority === priority);
    }).sort((left, right) => new Date(right.updatedAt) - new Date(left.updatedAt));
  }

  function renderIssues() {
    const list = document.querySelector("#issue-list");
    const filtered = visibleIssues();
    if (!filtered.length) {
      list.innerHTML = '<div class="issue-empty"><strong>' + text("No issues found", "ጉዳይ አልተገኘም") + '</strong><p>' + text("Register a new issue or change the current filters.", "አዲስ ጉዳይ ይመዝግቡ ወይም አሁኑን ማጣሪያ ይቀይሩ።") + '</p></div>';
      return;
    }
    list.innerHTML = filtered.map((issue) => `
      <button type="button" class="issue-row" data-issue-id="${escapeHtml(issue.id)}">
        <span class="issue-id">${escapeHtml(issue.id)}</span>
        <span class="issue-row-main"><strong>${escapeHtml(issue.title)}</strong><small>${escapeHtml(issue.category)} · ${escapeHtml(issue.requester || text("Unspecified requester", "ያልተጠቀሰ ጠያቂ"))}</small></span>
        <span class="issue-priority priority-${String(issue.priority).toLowerCase()}">${escapeHtml(issue.priority)}</span>
        <span class="issue-status status-${String(issue.status).toLowerCase().replace(/\s+/g, "-")}">${escapeHtml(issue.status)}</span>
        <span class="issue-date">${formatDate(issue.updatedAt)}</span>
      </button>
    `).join("");
  }

  function renderDetail() {
    const detail = document.querySelector("#issue-detail");
    const issue = issues.find((item) => item.id === selectedIssueId);
    if (!issue) {
      detail.hidden = true;
      detail.innerHTML = "";
      return;
    }
    detail.hidden = false;
    detail.innerHTML = `
      <div class="issue-detail-heading">
        <div><span class="issue-id">${escapeHtml(issue.id)}</span><h2>${escapeHtml(issue.title)}</h2></div>
        <button type="button" class="issue-detail-close" id="close-issue-detail" aria-label="${text("Close issue details", "የጉዳይ ዝርዝር ዝጋ")}">×</button>
      </div>
      <div class="issue-detail-grid">
        <div class="issue-detail-body">
          <p class="issue-detail-label">${text("Description", "ገለጻ")}</p>
          <p>${escapeHtml(issue.description)}</p>
          <p class="issue-detail-label">${text("Internal notes", "የውስጥ ማስታወሻዎች")}</p>
          <textarea id="issue-notes" rows="5">${escapeHtml(issue.notes || "")}</textarea>
        </div>
        <aside class="issue-detail-controls">
          <label>${text("Status", "ሁኔታ")}<select id="issue-detail-status"><option ${issue.status === "New" ? "selected" : ""}>New</option><option ${issue.status === "In progress" ? "selected" : ""}>In progress</option><option ${issue.status === "Waiting" ? "selected" : ""}>Waiting</option><option ${issue.status === "Resolved" ? "selected" : ""}>Resolved</option><option ${issue.status === "Closed" ? "selected" : ""}>Closed</option></select></label>
          <label>${text("Priority", "ቅድሚያ")}<select id="issue-detail-priority"><option ${issue.priority === "Critical" ? "selected" : ""}>Critical</option><option ${issue.priority === "High" ? "selected" : ""}>High</option><option ${issue.priority === "Medium" ? "selected" : ""}>Medium</option><option ${issue.priority === "Low" ? "selected" : ""}>Low</option></select></label>
          <label>${text("Assignee", "ተጠያቂ")}<input id="issue-detail-assignee" value="${escapeHtml(issue.assignee || "")}" /></label>
          <dl><dt>${text("Category", "ምድብ")}</dt><dd>${escapeHtml(issue.category)}</dd><dt>${text("Requester", "ጠያቂ")}</dt><dd>${escapeHtml(issue.requester || "-")}</dd><dt>${text("Created", "ተፈጠረ")}</dt><dd>${formatDate(issue.createdAt)}</dd></dl>
          <button type="button" class="button button-dark" id="save-issue-detail">${text("Save changes", "ለውጦችን ያስቀምጡ")}</button>
          <button type="button" class="issue-delete" id="delete-issue">${text("Delete issue", "ጉዳይ አስወግድ")}</button>
        </aside>
      </div>
    `;
  }

  function render() {
    renderStats();
    renderIssues();
    renderDetail();
  }

  document.querySelector("#issue-form").addEventListener("submit", (event) => {
    event.preventEvent?.();
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const now = new Date().toISOString();
    const issue = {
      id: nextIssueId(),
      title: String(data.get("title") || "").trim(),
      category: String(data.get("category") || "Other"),
      priority: String(data.get("priority") || "Medium"),
      requester: String(data.get("requester") || "").trim(),
      assignee: String(data.get("assignee") || "").trim(),
      description: String(data.get("description") || "").trim(),
      status: "New",
      notes: "",
      createdAt: now,
      updatedAt: now
    };
    if (!issue.title || !issue.description) return;
    issues.unshift(issue);
    saveIssues();
    selectedIssueId = issue.id;
    form.reset();
    document.querySelector("#issue-priority").value = "Medium";
    const result = document.querySelector("#issue-form-result");
    result.textContent = text(issue.id + " registered", issue.id + " ተመዝግቧል");
    result.hidden = false;
    render();
  });

  document.querySelector("#issue-list").addEventListener("click", (event) => {
    const row = event.target.closest("[data-issue-id]");
    if (!row) return;
    selectedIssueId = row.dataset.issueId;
    renderDetail();
  });

  document.querySelector("#issue-detail").addEventListener("click", (event) => {
    if (event.target.id === "close-issue-detail") {
      selectedIssueId = null;
      renderDetail();
      return;
    }
    if (event.target.id === "save-issue-detail") {
      const issue = issues.find((item) => item.id === selectedIssueId);
      if (!issue) return;
      issue.status = document.querySelector("#issue-detail-status").value;
      issue.priority = document.querySelector("#issue-detail-priority").value;
      issue.assignee = document.querySelector("#issue-detail-assignee").value.trim();
      issue.notes = document.querySelector("#issue-notes").value.trim();
      issue.updatedAt = new Date().toISOString();
      saveIssues();
      render();
      return;
    }
    if (event.target.id === "delete-issue") {
      if (!window.confirm(text("Delete this issue?", "ይህን ጉዳይ ማስወገድ ይፈልጋሉ?"))) return;
      issues = issues.filter((item) => item.id !== selectedIssueId);
      selectedIssueId = null;
      saveIssues();
      render();
    }
  });

  ["issue-search", "filter-status", "filter-priority"].forEach((id) => {
    document.querySelector("#" + id).addEventListener("input", renderIssues);
    document.querySelector("#" + id).addEventListener("change", renderIssues);
  });

  document.querySelector("#clear-filters").addEventListener("click", () => {
    document.querySelector("#issue-search").value = "";
    document.querySelector("#filter-status").value = "all";
    document.querySelector("#filter-priority").value = "all";
    renderIssues();
  });

  document.querySelector("#export-issues").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(issues, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "asterit-issues.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  });

  const params = new URLSearchParams(location.search);
  if (params.has("title")) {
    document.querySelector("#issue-title").value = params.get("title") || "";
  }
  if (params.has("category")) {
    const category = params.get("category");
    const select = document.querySelector("#issue-category");
    if ([...select.options].some((option) => option.value === category)) {
      select.value = category;
    }
  }
  if (params.has("description")) {
    document.querySelector("#issue-description").value = params.get("description") || "";
  }

  document.querySelector("#year").textContent = new Date().getFullYear();
  document.querySelectorAll(".language-toggle").forEach((button) => {
    button.addEventListener("click", () => setTimeout(render, 500));
  });
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("is-open", !open);
  });

  render();
})();
