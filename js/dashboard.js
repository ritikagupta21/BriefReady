/* ==========================================================================
   BriefReady — Interactive Workspace Controller
   ========================================================================== */

(function () {
  // State
  let currentBrief = {
    id: "brief_" + Date.now(),
    title: "Modern Website Request",
    data: null
  };
  let previewFormat = "md";

  // DOM Elements
  const sidebar = document.getElementById("appSidebar");
  const openSidebarBtn = document.getElementById("openSidebarBtn");
  const closeSidebarBtn = document.getElementById("closeSidebarBtn");
  const newBriefBtn = document.getElementById("newBriefBtn");
  const historyList = document.getElementById("historyList");

  const briefTitleInput = document.getElementById("briefTitleInput");
  const saveBriefBtn = document.getElementById("saveBriefBtn");
  const copyQuestionsTopBtn = document.getElementById("copyQuestionsTopBtn");
  const previewBriefBtn = document.getElementById("previewBriefBtn");

  const clarityScoreText = document.getElementById("clarityScoreText");
  const clarityMeterFill = document.getElementById("clarityMeterFill");
  const confirmedBadge = document.getElementById("confirmedBadge");
  const unclearBadge = document.getElementById("unclearBadge");
  const missingBadge = document.getElementById("missingBadge");

  const requestInput = document.getElementById("requestInput");
  const charCountLabel = document.getElementById("charCountLabel");
  const validationMsg = document.getElementById("validationMsg");
  const evidenceHighlightBox = document.getElementById("evidenceHighlightBox");
  const evidenceHighlightContent = document.getElementById("evidenceHighlightContent");
  const analyzeBtn = document.getElementById("analyzeBtn");
  const clearRequestBtn = document.getElementById("clearRequestBtn");

  const confirmedList = document.getElementById("confirmedList");
  const unclearList = document.getElementById("unclearList");
  const missingList = document.getElementById("missingList");
  const confirmedColCount = document.getElementById("confirmedColCount");
  const unclearColCount = document.getElementById("unclearColCount");
  const missingColCount = document.getElementById("missingColCount");

  const addConfirmedInput = document.getElementById("addConfirmedInput");
  const addConfirmedBtn = document.getElementById("addConfirmedBtn");
  const addUnclearInput = document.getElementById("addUnclearInput");
  const addUnclearBtn = document.getElementById("addUnclearBtn");
  const addMissingInput = document.getElementById("addMissingInput");
  const addMissingBtn = document.getElementById("addMissingBtn");

  const questionsList = document.getElementById("questionsList");
  const addQuestionInput = document.getElementById("addQuestionInput");
  const addQuestionBtn = document.getElementById("addQuestionBtn");
  const copyQuestionsBtn = document.getElementById("copyQuestionsBtn");

  const deliverablesList = document.getElementById("deliverablesList");
  const deliverablesProgress = document.getElementById("deliverablesProgress");
  const addDeliverableInput = document.getElementById("addDeliverableInput");
  const addDeliverableBtn = document.getElementById("addDeliverableBtn");

  const previewModal = document.getElementById("previewModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const formatMdBtn = document.getElementById("formatMdBtn");
  const formatTxtBtn = document.getElementById("formatTxtBtn");
  const briefPreviewOutput = document.getElementById("briefPreviewOutput");
  const downloadBriefBtn = document.getElementById("downloadBriefBtn");
  const copyBriefModalBtn = document.getElementById("copyBriefModalBtn");
  const toastEl = document.getElementById("toast");

  // Toast helper
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // Clipboard helper
  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg);
    }
  }

  // Sidebar mobile toggle
  openSidebarBtn?.addEventListener("click", () => sidebar.classList.add("open"));
  closeSidebarBtn?.addEventListener("click", () => sidebar.classList.remove("open"));

  // Character count & validation reset
  requestInput.addEventListener("input", () => {
    charCountLabel.textContent = `${requestInput.value.length} characters`;
    if (requestInput.value.trim()) {
      requestInput.classList.remove("is-error");
      validationMsg.classList.remove("visible");
    }
  });

  // Analyze Action
  function runAnalysis() {
    const raw = requestInput.value.trim();
    if (!raw) {
      requestInput.classList.add("is-error");
      validationMsg.classList.add("visible");
      requestInput.focus();
      return;
    }

    const result = window.BriefAnalyzer.analyze(raw);
    currentBrief.data = result;
    if (briefTitleInput.value === "Untitled Project Brief" || !briefTitleInput.value.trim()) {
      briefTitleInput.value = deriveTitle(raw);
    }
    currentBrief.title = briefTitleInput.value.trim();
    renderAll();
    showToast("Brief analyzed with evidence labels.");
  }

  function deriveTitle(text) {
    const clean = text.replace(/["“”]/g, "").trim();
    return clean.length > 36 ? clean.slice(0, 36) + "..." : clean;
  }

  analyzeBtn.addEventListener("click", runAnalysis);

  clearRequestBtn.addEventListener("click", () => {
    requestInput.value = "";
    charCountLabel.textContent = "0 characters";
    evidenceHighlightBox.style.display = "none";
    requestInput.focus();
  });

  // Load preset
  function loadPreset(key) {
    const preset = window.BriefStorage.PRESETS[key];
    if (!preset) return;
    currentBrief = {
      id: "brief_" + Date.now(),
      title: preset.title,
      data: window.BriefAnalyzer.analyze(preset.request)
    };
    briefTitleInput.value = currentBrief.title;
    requestInput.value = preset.request;
    charCountLabel.textContent = `${preset.request.length} characters`;
    requestInput.classList.remove("is-error");
    validationMsg.classList.remove("visible");
    renderAll();
    sidebar.classList.remove("open");
  }

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => loadPreset(btn.dataset.preset));
  });

  // New Blank Brief
  newBriefBtn.addEventListener("click", () => {
    currentBrief = {
      id: "brief_" + Date.now(),
      title: "Untitled Project Brief",
      data: {
        originalRequest: "",
        highlightedHtml: "",
        confirmed: [],
        unclear: [],
        missing: [],
        questions: [],
        deliverables: [],
        clarityScore: 0
      }
    };
    briefTitleInput.value = currentBrief.title;
    requestInput.value = "";
    charCountLabel.textContent = "0 characters";
    evidenceHighlightBox.style.display = "none";
    renderAll();
    sidebar.classList.remove("open");
    requestInput.focus();
  });

  // Save Brief to LocalStorage
  saveBriefBtn.addEventListener("click", () => {
    if (!currentBrief.data || (!requestInput.value.trim() && currentBrief.data.confirmed.length === 0)) {
      showToast("Analyze or add items before saving.");
      return;
    }
    currentBrief.title = briefTitleInput.value.trim() || "Untitled Project Brief";
    currentBrief.data.originalRequest = requestInput.value.trim();
    window.BriefStorage.saveBrief(currentBrief);
    renderHistory();
    showToast("Saved to recent briefs.");
  });

  briefTitleInput.addEventListener("change", () => {
    currentBrief.title = briefTitleInput.value.trim() || "Untitled Project Brief";
  });

  // Render History Sidebar
  function renderHistory() {
    const all = window.BriefStorage.getAll();
    if (all.length === 0) {
      historyList.innerHTML = `<div style="font-size:0.8rem; color:var(--text-muted); padding:6px 4px;">No saved briefs yet.</div>`;
      return;
    }

    historyList.innerHTML = all
      .map((item) => {
        const isActive = item.id === currentBrief.id ? "active" : "";
        const score = item.data?.clarityScore ?? 0;
        return `
          <div class="history-item ${isActive}" data-id="${item.id}">
            <div class="history-item-meta">
              <span class="history-item-title">${escapeHtml(item.title)}</span>
              <span class="history-item-sub">${score}% clear • ${item.data?.confirmed?.length || 0} confirmed</span>
            </div>
            <button class="history-delete-btn" data-delete-id="${item.id}" title="Delete brief" aria-label="Delete brief">✕</button>
          </div>
        `;
      })
      .join("");

    historyList.querySelectorAll(".history-item").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-delete-id]")) return;
        const found = window.BriefStorage.getAll().find((b) => b.id === el.dataset.id);
        if (found) {
          currentBrief = JSON.parse(JSON.stringify(found));
          briefTitleInput.value = currentBrief.title;
          requestInput.value = currentBrief.data.originalRequest || "";
          charCountLabel.textContent = `${requestInput.value.length} characters`;
          renderAll();
          renderHistory();
          sidebar.classList.remove("open");
        }
      });
    });

    historyList.querySelectorAll("[data-delete-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        window.BriefStorage.deleteBrief(btn.dataset.deleteId);
        renderHistory();
        showToast("Brief removed from history.");
      });
    });
  }

  // Render Clarity Meter
  function renderClarity() {
    const d = currentBrief.data;
    const cCount = d.confirmed.length;
    const uCount = d.unclear.length;
    const mCount = d.missing.length;

    const score =
      cCount + uCount + mCount === 0
        ? 0
        : window.BriefAnalyzer.computeClarityScore(cCount, uCount, mCount);
    d.clarityScore = score;

    clarityScoreText.textContent = `${score}%`;
    clarityMeterFill.style.width = `${score}%`;
    clarityMeterFill.style.backgroundColor =
      score >= 75 ? "var(--confirmed)" : score >= 45 ? "var(--unclear)" : "var(--missing)";

    confirmedBadge.textContent = `${cCount} Confirmed`;
    unclearBadge.textContent = `${uCount} Unclear`;
    missingBadge.textContent = `${mCount} Missing`;

    confirmedColCount.textContent = cCount;
    unclearColCount.textContent = uCount;
    missingColCount.textContent = mCount;
  }

  // Render Evidence Highlight Box
  function renderEvidenceBox() {
    const d = currentBrief.data;
    if (d.highlightedHtml) {
      evidenceHighlightBox.style.display = "block";
      evidenceHighlightContent.innerHTML = d.highlightedHtml;
    } else {
      evidenceHighlightBox.style.display = "none";
    }
  }

  // Render Board Columns
  function renderBoard() {
    const d = currentBrief.data;

    // Confirmed
    confirmedList.innerHTML =
      d.confirmed.length === 0
        ? `<div style="font-size:0.82rem; color:var(--text-muted); padding:8px 0;">No confirmed items yet.</div>`
        : d.confirmed
            .map(
              (item) => `
          <div class="brief-item-card">
            <textarea class="item-text-edit" rows="2" data-type="confirmed" data-id="${item.id}">${escapeHtml(item.text)}</textarea>
            <div class="item-evidence">
              ${item.evidence ? `<span>Evidence:</span> <span class="evidence-chip">"${escapeHtml(item.evidence)}"</span>` : ""}
              ${item.category ? `<span class="evidence-chip">${escapeHtml(item.category)}</span>` : ""}
            </div>
            <div class="item-actions">
              <div class="item-action-links">
                <button class="mini-btn" data-move="confirmed->unclear" data-id="${item.id}">Mark Unclear</button>
              </div>
              <button class="mini-btn btn-danger-ghost" data-remove="confirmed" data-id="${item.id}">Remove</button>
            </div>
          </div>
        `
            )
            .join("");

    // Unclear
    unclearList.innerHTML =
      d.unclear.length === 0
        ? `<div style="font-size:0.82rem; color:var(--text-muted); padding:8px 0;">No vague terms flagged.</div>`
        : d.unclear
            .map(
              (item) => `
          <div class="brief-item-card">
            <textarea class="item-text-edit" rows="2" data-type="unclear" data-id="${item.id}">${escapeHtml(item.text)}</textarea>
            <div class="item-evidence">
              ${item.evidence ? `<span>Flagged:</span> <span class="evidence-chip">"${escapeHtml(item.evidence)}"</span>` : ""}
              ${item.dimension ? `<span class="evidence-chip">${escapeHtml(item.dimension)}</span>` : ""}
            </div>
            <div class="item-actions">
              <div class="item-action-links">
                <button class="mini-btn mini-btn--resolve" data-move="unclear->confirmed" data-id="${item.id}">✓ Resolve</button>
              </div>
              <button class="mini-btn btn-danger-ghost" data-remove="unclear" data-id="${item.id}">Remove</button>
            </div>
          </div>
        `
            )
            .join("");

    // Missing
    missingList.innerHTML =
      d.missing.length === 0
        ? `<div style="font-size:0.82rem; color:var(--text-muted); padding:8px 0;">No missing decisions detected!</div>`
        : d.missing
            .map(
              (item) => `
          <div class="brief-item-card">
            <textarea class="item-text-edit" rows="2" data-type="missing" data-id="${item.id}">${escapeHtml(item.text)}</textarea>
            <div class="item-evidence">
              ${item.dimension ? `<span>Gap:</span> <span class="evidence-chip">${escapeHtml(item.dimension)}</span>` : ""}
            </div>
            <div class="item-actions">
              <div class="item-action-links">
                <button class="mini-btn mini-btn--resolve" data-move="missing->confirmed" data-id="${item.id}">✓ Mark Provided</button>
              </div>
              <button class="mini-btn btn-danger-ghost" data-remove="missing" data-id="${item.id}">Remove</button>
            </div>
          </div>
        `
            )
            .join("");

    bindBoardEvents();
  }

  function bindBoardEvents() {
    // Inline editing
    document.querySelectorAll(".item-text-edit").forEach((ta) => {
      ta.addEventListener("change", () => {
        const list = currentBrief.data[ta.dataset.type];
        const target = list.find((i) => i.id === ta.dataset.id);
        if (target) target.text = ta.value.trim();
      });
    });

    // Remove item
    document.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.remove;
        currentBrief.data[type] = currentBrief.data[type].filter((i) => i.id !== btn.dataset.id);
        renderClarity();
        renderBoard();
      });
    });

    // Move item between statuses
    document.querySelectorAll("[data-move]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [from, to] = btn.dataset.move.split("->");
        const idx = currentBrief.data[from].findIndex((i) => i.id === btn.dataset.id);
        if (idx === -1) return;
        const [item] = currentBrief.data[from].splice(idx, 1);
        if (to === "confirmed") {
          item.category = item.dimension || item.category || "Clarified";
        }
        currentBrief.data[to].push(item);
        renderClarity();
        renderBoard();
        showToast(`Moved item to ${to.toUpperCase()}.`);
      });
    });
  }

  // Add Board Items
  function addBoardItem(type, inputEl, extra = {}) {
    const val = inputEl.value.trim();
    if (!val) return;
    currentBrief.data[type].push({
      id: window.BriefAnalyzer.uid(type[0]),
      text: val,
      evidence: extra.evidence || "Added by user",
      category: extra.category || "Manual",
      dimension: extra.dimension || "Manual"
    });
    inputEl.value = "";
    renderClarity();
    renderBoard();
  }

  addConfirmedBtn.addEventListener("click", () => addBoardItem("confirmed", addConfirmedInput, { category: "Manual" }));
  addUnclearBtn.addEventListener("click", () => addBoardItem("unclear", addUnclearInput, { dimension: "Manual" }));
  addMissingBtn.addEventListener("click", () => addBoardItem("missing", addMissingInput, { dimension: "Manual" }));

  // Render Client Questions
  function renderQuestions() {
    const qs = currentBrief.data.questions;
    questionsList.innerHTML =
      qs.length === 0
        ? `<div style="font-size:0.84rem; color:var(--text-muted);">No open client questions.</div>`
        : qs
            .map(
              (q) => `
          <div class="question-row">
            <input type="checkbox" ${q.answered ? "checked" : ""} data-q-check="${q.id}" aria-label="Mark question answered" />
            <div style="flex:1;">
              <textarea class="item-text-edit ${q.answered ? "is-checked-text" : ""}" rows="2" data-q-edit="${q.id}">${escapeHtml(q.text)}</textarea>
              ${q.linkedTo ? `<small style="color:var(--text-muted); font-size:0.74rem;">${escapeHtml(q.linkedTo)}</small>` : ""}
            </div>
            <button class="mini-btn btn-danger-ghost" data-q-del="${q.id}">✕</button>
          </div>
        `
            )
            .join("");

    questionsList.querySelectorAll("[data-q-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const q = currentBrief.data.questions.find((i) => i.id === cb.dataset.qCheck);
        if (q) q.answered = cb.checked;
        renderQuestions();
      });
    });

    questionsList.querySelectorAll("[data-q-edit]").forEach((ta) => {
      ta.addEventListener("change", () => {
        const q = currentBrief.data.questions.find((i) => i.id === ta.dataset.qEdit);
        if (q) q.text = ta.value.trim();
      });
    });

    questionsList.querySelectorAll("[data-q-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentBrief.data.questions = currentBrief.data.questions.filter((i) => i.id !== btn.dataset.qDel);
        renderQuestions();
      });
    });
  }

  addQuestionBtn.addEventListener("click", () => {
    const val = addQuestionInput.value.trim();
    if (!val) return;
    currentBrief.data.questions.push({
      id: window.BriefAnalyzer.uid("q"),
      text: val,
      linkedTo: "Custom question",
      answered: false
    });
    addQuestionInput.value = "";
    renderQuestions();
  });

  // Render Deliverables Checklist
  function renderDeliverables() {
    const ds = currentBrief.data.deliverables;
    const doneCount = ds.filter((d) => d.done).length;
    deliverablesProgress.textContent = `${doneCount} / ${ds.length} done`;

    deliverablesList.innerHTML =
      ds.length === 0
        ? `<div style="font-size:0.84rem; color:var(--text-muted);">No deliverables added yet.</div>`
        : ds
            .map(
              (d) => `
          <div class="deliverable-row">
            <input type="checkbox" ${d.done ? "checked" : ""} data-d-check="${d.id}" aria-label="Mark deliverable done" />
            <textarea class="item-text-edit ${d.done ? "is-checked-text" : ""}" rows="1" data-d-edit="${d.id}" style="flex:1;">${escapeHtml(d.text)}</textarea>
            <button class="mini-btn btn-danger-ghost" data-d-del="${d.id}">✕</button>
          </div>
        `
            )
            .join("");

    deliverablesList.querySelectorAll("[data-d-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const item = currentBrief.data.deliverables.find((i) => i.id === cb.dataset.dCheck);
        if (item) item.done = cb.checked;
        renderDeliverables();
      });
    });

    deliverablesList.querySelectorAll("[data-d-edit]").forEach((ta) => {
      ta.addEventListener("change", () => {
        const item = currentBrief.data.deliverables.find((i) => i.id === ta.dataset.dEdit);
        if (item) item.text = ta.value.trim();
      });
    });

    deliverablesList.querySelectorAll("[data-d-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentBrief.data.deliverables = currentBrief.data.deliverables.filter((i) => i.id !== btn.dataset.dDel);
        renderDeliverables();
      });
    });
  }

  addDeliverableBtn.addEventListener("click", () => {
    const val = addDeliverableInput.value.trim();
    if (!val) return;
    currentBrief.data.deliverables.push({
      id: window.BriefAnalyzer.uid("d"),
      text: val,
      done: false
    });
    addDeliverableInput.value = "";
    renderDeliverables();
  });

  // Copy Client Questions
  function handleCopyQuestions() {
    const openQs = currentBrief.data.questions.filter((q) => !q.answered);
    if (openQs.length === 0) {
      showToast("No unanswered questions to copy.");
      return;
    }
    const msg =
      `Hi! Before we finalize the brief for "${briefTitleInput.value.trim()}", could you clarify these quick points?\n\n` +
      openQs.map((q, i) => `${i + 1}. ${q.text}`).join("\n") +
      `\n\nOnce confirmed, we'll lock the scope and timeline. Thanks!`;
    copyText(msg, "Client questions copied to clipboard!");
  }

  copyQuestionsBtn.addEventListener("click", handleCopyQuestions);
  copyQuestionsTopBtn.addEventListener("click", handleCopyQuestions);

  // Format Full Brief (Markdown or Plain Text)
  function formatFullBrief(format) {
    const d = currentBrief.data;
    const title = briefTitleInput.value.trim() || "Project Brief";

    if (format === "md") {
      return [
        `# ${title}`,
        `**Clarity Score:** ${d.clarityScore}%`,
        ``,
        `## Original Request`,
        `> ${d.originalRequest || "(none)"}`,
        ``,
        `## Confirmed Requirements`,
        d.confirmed.length
          ? d.confirmed.map((c) => `- [CONFIRMED] ${c.text}${c.evidence ? ` _(Evidence: "${c.evidence}")_` : ""}`).join("\n")
          : `- None yet`,
        ``,
        `## Unclear / Ambiguous Terms`,
        d.unclear.length
          ? d.unclear.map((u) => `- [UNCLEAR] ${u.text}`).join("\n")
          : `- None`,
        ``,
        `## Missing Information`,
        d.missing.length
          ? d.missing.map((m) => `- [MISSING] ${m.text}`).join("\n")
          : `- None`,
        ``,
        `## Client Questions`,
        d.questions.length
          ? d.questions.map((q, i) => `${i + 1}. [${q.answered ? "x" : " "}] ${q.text}`).join("\n")
          : `- None`,
        ``,
        `## Deliverables Checklist`,
        d.deliverables.length
          ? d.deliverables.map((del) => `- [${del.done ? "x" : " "}] ${del.text}`).join("\n")
          : `- None`
      ].join("\n");
    }

    return [
      `${title.toUpperCase()} (${d.clarityScore}% Clear)`,
      `========================================`,
      `ORIGINAL REQUEST:`,
      `"${d.originalRequest || "(none)"}"`,
      ``,
      `CONFIRMED:`,
      ...(d.confirmed.length ? d.confirmed.map((c) => `  * ${c.text} [Evidence: "${c.evidence || ""}"]`) : [`  * None`]),
      ``,
      `UNCLEAR:`,
      ...(d.unclear.length ? d.unclear.map((u) => `  * ${u.text}`) : [`  * None`]),
      ``,
      `MISSING:`,
      ...(d.missing.length ? d.missing.map((m) => `  * ${m.text}`) : [`  * None`]),
      ``,
      `CLIENT QUESTIONS:`,
      ...(d.questions.length ? d.questions.map((q, i) => `  ${i + 1}. ${q.text}`) : [`  * None`]),
      ``,
      `DELIVERABLES CHECKLIST:`,
      ...(d.deliverables.length ? d.deliverables.map((del) => `  [${del.done ? "DONE" : "TODO"}] ${del.text}`) : [`  * None`])
    ].join("\n");
  }

  // Modal Controls
  function openPreviewModal() {
    briefPreviewOutput.textContent = formatFullBrief(previewFormat);
    previewModal.classList.add("open");
  }

  previewBriefBtn.addEventListener("click", openPreviewModal);
  closeModalBtn.addEventListener("click", () => previewModal.classList.remove("open"));
  previewModal.addEventListener("click", (e) => {
    if (e.target === previewModal) previewModal.classList.remove("open");
  });

  formatMdBtn.addEventListener("click", () => {
    previewFormat = "md";
    formatMdBtn.classList.add("active");
    formatTxtBtn.classList.remove("active");
    briefPreviewOutput.textContent = formatFullBrief("md");
  });

  formatTxtBtn.addEventListener("click", () => {
    previewFormat = "txt";
    formatTxtBtn.classList.add("active");
    formatMdBtn.classList.remove("active");
    briefPreviewOutput.textContent = formatFullBrief("txt");
  });

  copyBriefModalBtn.addEventListener("click", () => {
    copyText(formatFullBrief(previewFormat), "Full project brief copied!");
  });

  downloadBriefBtn.addEventListener("click", () => {
    const content = formatFullBrief("md");
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const slug = (briefTitleInput.value.trim() || "project-brief")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
    a.href = url;
    a.download = `${slug}.md`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Downloaded brief as Markdown.");
  });

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderAll() {
    renderClarity();
    renderEvidenceBox();
    renderBoard();
    renderQuestions();
    renderDeliverables();
    renderHistory();
  }

  // Initialize from URL ?preset=... or default to canonical PPT example
  const params = new URLSearchParams(window.location.search);
  const presetParam = params.get("preset");
  loadPreset(presetParam && window.BriefStorage.PRESETS[presetParam] ? presetParam : "vague");
})();
