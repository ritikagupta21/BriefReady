/* ==========================================================================
   BriefReady — Visitor AI Assistant
   On-site conversational helper for clients and builders.
   Runs fully in the browser so it works on the static Render site.
   Uses product knowledge + BriefAnalyzer for request breakdowns.
   ========================================================================== */

(function () {
  const HISTORY_KEY = "briefready_chat_history";
  const OPEN_KEY = "briefready_chat_open";

  const COPY = {
    en: {
      title: "BriefReady Assistant",
      subtitle: "Ask about the product or paste a client request",
      placeholder: "Ask a question or paste a client message…",
      send: "Send",
      open: "Chat with BriefReady Assistant",
      close: "Close chat",
      typing: "Assistant is thinking…",
      welcome:
        "Hi — I can help you use BriefReady, explain Confirmed / Unclear / Missing, or analyze a client request right here.",
      chips: [
        "What is BriefReady?",
        "How do I use it?",
        "Analyze: Build a modern website quickly.",
        "What should a client include?"
      ],
      fallback:
        "I can explain BriefReady, walk through the workspace, or analyze a pasted client request. Try asking “How do I use it?” or paste the client’s message.",
      analyzeIntro: "Here is an evidence-first breakdown of that request:",
      clarity: "Clarity score",
      confirmed: "Confirmed",
      unclear: "Unclear",
      missing: "Missing",
      questions: "Questions to ask the client",
      openWorkspace: "Open the workspace to edit and copy this brief →",
      empty: "Please type a question or paste a client request.",
      helpWrite:
        "A clearer client request usually names: the deliverable, page count or features, design references, who provides content, a real deadline, what “done” means, and how many revision rounds are included.",
      sampleClear:
        "Example: “Build a 4-page clinic website with a booking form by Jan 15. We will provide text and photos. Two revision rounds. Done means live on our domain and approved by the clinic owner.”"
    },
    hi: {
      title: "BriefReady सहायक",
      subtitle: "उत्पाद के बारे में पूछें या क्लाइंट अनुरोध पेस्ट करें",
      placeholder: "सवाल लिखें या क्लाइंट संदेश पेस्ट करें…",
      send: "भेजें",
      open: "BriefReady सहायक से चैट करें",
      close: "चैट बंद करें",
      typing: "सहायक सोच रहा है…",
      welcome:
        "नमस्ते — मैं BriefReady इस्तेमाल करने, पुष्ट / अस्पष्ट / अनुपलब्ध समझाने, या यहीं क्लाइंट अनुरोध का विश्लेषण करने में मदद कर सकता हूँ।",
      chips: [
        "BriefReady क्या है?",
        "इसे कैसे इस्तेमाल करें?",
        "विश्लेषण: एक आधुनिक वेबसाइट जल्दी बनाएं।",
        "क्लाइंट को क्या बताना चाहिए?"
      ],
      fallback:
        "मैं BriefReady समझा सकता हूँ, वर्कस्पेस बता सकता हूँ, या पेस्ट किए गए क्लाइंट अनुरोध का विश्लेषण कर सकता हूँ। “इसे कैसे इस्तेमाल करें?” पूछें या क्लाइंट का संदेश पेस्ट करें।",
      analyzeIntro: "इस अनुरोध का साक्ष्य-आधारित विश्लेषण:",
      clarity: "स्पष्टता स्कोर",
      confirmed: "पुष्ट",
      unclear: "अस्पष्ट",
      missing: "अनुपलब्ध",
      questions: "क्लाइंट से पूछने वाले प्रश्न",
      openWorkspace: "इस ब्रीफ को संपादित और कॉपी करने के लिए वर्कस्पेस खोलें →",
      empty: "कृपया कोई सवाल लिखें या क्लाइंट अनुरोध पेस्ट करें।",
      helpWrite:
        "एक स्पष्ट क्लाइंट अनुरोध में आमतौर पर ये बातें होती हैं: क्या बनाना है, पेज/फीचर, डिज़ाइन संदर्भ, कंटेंट कौन देगा, असली डेडलाइन, “पूरा” का मतलब, और कितने रिवीज़न राउंड शामिल हैं।",
      sampleClear:
        "उदाहरण: “15 जनवरी तक बुकिंग फ़ॉर्म वाली 4-पेज क्लिनिक वेबसाइट बनाएं। टेक्स्ट और फ़ोटो हम देंगे। दो रिवीज़न राउंड। पूरा मतलब हमारी डोमेन पर लाइव और क्लिनिक मालिक की स्वीकृति।”"
    }
  };

  const INTENTS = [
    {
      id: "greet",
      patterns: [/\b(hi|hello|hey|namaste|namaskar|good morning|good evening)\b/i, /नमस्ते|नमस्कार|हेलो/]
    },
    {
      id: "what",
      patterns: [
        /\b(what is|what's|whats|about|explain)\b.*\b(briefready|this|product|site|website|app)\b/i,
        /\bbriefready\b/i,
        /क्या है|के बारे में|briefready क्या/
      ]
    },
    {
      id: "how",
      patterns: [
        /\b(how (do|to|can)|use|using|start|begin|workflow|steps?)\b/i,
        /कैसे|इस्तेमाल|शुरू|वर्कफ़्लो|कार्यप्रणाली/
      ]
    },
    {
      id: "audience",
      patterns: [
        /\b(who|audience|freelancer|client|team|for me|who is this for)\b/i,
        /किसके लिए|फ्रीलांसर|क्लाइंट|टीम/
      ]
    },
    {
      id: "labels",
      patterns: [
        /\b(confirmed|unclear|missing|clarity|score|vague|evidence)\b/i,
        /पुष्ट|अस्पष्ट|अनुपलब्ध|स्पष्टता|स्कोर|साक्ष्य/
      ]
    },
    {
      id: "builder",
      patterns: [
        /\b(build (my )?website|website builder|generate|zip|preview|template)\b/i,
        /वेबसाइट बना|बिल्डर|डाउनलोड|ज़िप|zip/
      ]
    },
    {
      id: "save",
      patterns: [
        /\b(save|saved|storage|privacy|account|login|cloud|data)\b/i,
        /सेव|सहेज|गोपनीयता|अकाउंट|डेटा/
      ]
    },
    {
      id: "price",
      patterns: [/\b(price|pricing|cost|free|paid|subscription)\b/i, /कीमत|मुफ़्त|फ्री|शुल्क/]
    },
    {
      id: "write",
      patterns: [
        /\b(what should|include|write a request|better request|clear request|client include)\b/i,
        /क्या बताना|क्या शामिल|स्पष्ट अनुरोध|क्लाइंट को क्या/
      ]
    },
    {
      id: "team",
      patterns: [/\b(team|codex|ritika|lucky|hackwithpune|who built|author)\b/i, /टीम|किसने बनाया|कोडेकस/]
    },
    {
      id: "analyzeCue",
      patterns: [/\b(analyze|analyse|check this|review this|break down)\b/i, /विश्लेषण|जांच|चेक करो/]
    }
  ];

  const ANSWERS = {
    en: {
      greet:
        "Hello. I can explain BriefReady, help you start a brief, or analyze a client message. What would you like to do?",
      what:
        "BriefReady turns one pasted client message into an editable project brief. It keeps three things visible: Confirmed details the client actually stated, Unclear vague wording, and Missing decisions such as pages, content owner, deadline, and revision rounds.",
      how:
        "Open the workspace, paste the original client request, then click Analyze Request. Review the Confirmed / Unclear / Missing board, edit items, copy the client questions, and save the brief in this browser. After that you can use Build My Website to generate a starter site and download a ZIP.",
      audience:
        "BriefReady is for freelancers, small teams, clients, and independent builders who need to lock scope before work starts. Clients can use it to see which decisions are still open; builders can use it to avoid guessing.",
      labels:
        "Confirmed means the request stated it, and BriefReady quotes the source phrase. Unclear means a vague word such as “modern”, “quickly”, or “ASAP”. Missing means an important decision was never mentioned, such as page count, content owner, exact deadline, definition of done, or revision rounds.",
      builder:
        "After you analyze a brief, click Build My Website. Choose the site type, name, theme, pages, and features. BriefReady generates a responsive starter website with a live preview and a ZIP download. The generated contact or booking forms are demo-only and are not connected to email or payments.",
      save:
        "Briefs are saved locally in this browser. There is no account, and nothing is synced to a cloud database. Clearing site data will remove saved briefs.",
      price: "The current BriefReady website is free to use in the browser. No login is required.",
      team:
        "BriefReady was built by Team Codex — Ritika Gupta and Lucky Kumar Gupta — for HackWithPune / Code With Pune.",
      write: null
    },
    hi: {
      greet:
        "नमस्ते। मैं BriefReady समझा सकता हूँ, ब्रीफ शुरू करने में मदद कर सकता हूँ, या क्लाइंट संदेश का विश्लेषण कर सकता हूँ। आप क्या करना चाहते हैं?",
      what:
        "BriefReady एक पेस्ट किए गए क्लाइंट संदेश को संपादन योग्य प्रोजेक्ट ब्रीफ में बदलता है। यह तीन बातें साफ दिखाता है: पुष्ट — जो क्लाइंट ने सच में कहा, अस्पष्ट — जैसे “आधुनिक” या “जल्दी”, और अनुपलब्ध — जैसे पेज संख्या, कंटेंट मालिक, डेडलाइन और रिवीज़न राउंड।",
      how:
        "वर्कस्पेस खोलें, मूल क्लाइंट अनुरोध पेस्ट करें, फिर Analyze Request दबाएँ। पुष्ट / अस्पष्ट / अनुपलब्ध बोर्ड देखें, बिंदु संपादित करें, क्लाइंट प्रश्न कॉपी करें, और ब्रीफ इस ब्राउज़र में सेव करें। उसके बाद Build My Website से स्टार्टर साइट बनाकर ZIP डाउनलोड कर सकते हैं।",
      audience:
        "BriefReady फ्रीलांसर, छोटी टीमों, क्लाइंट और स्वतंत्र बिल्डर्स के लिए है जिन्हें काम शुरू करने से पहले स्कोप साफ करना है। क्लाइंट देख सकते हैं कि कौन से फैसले अभी खुले हैं; बिल्डर अनुमान लगाने से बच सकते हैं।",
      labels:
        "पुष्ट का मतलब है कि अनुरोध में वह बात लिखी गई थी, और BriefReady मूल वाक्य दिखाता है। अस्पष्ट का मतलब है “modern”, “quickly” या “ASAP” जैसे शब्द। अनुपलब्ध का मतलब है कि पेज संख्या, कंटेंट मालिक, सटीक डेडलाइन, पूरा होने की परिभाषा या रिवीज़न राउंड जैसी जरूरी बात नहीं बताई गई।",
      builder:
        "ब्रीफ विश्लेषण के बाद Build My Website दबाएँ। साइट प्रकार, नाम, थीम, पेज और फीचर चुनें। BriefReady लाइव पूर्वावलोकन वाली रिस्पॉन्सिव स्टार्टर वेबसाइट और ZIP डाउनलोड देता है। बनाए गए कॉन्टैक्ट या बुकिंग फ़ॉर्म डेमो हैं; वे ईमेल या पेमेंट से जुड़े नहीं हैं।",
      save:
        "ब्रीफ इसी ब्राउज़र में लोकली सेव होते हैं। कोई अकाउंट नहीं है, और डेटा क्लाउड डेटाबेस में सिंक नहीं होता। साइट डेटा साफ़ करने पर सेव किए गए ब्रीफ हट जाएंगे।",
      price: "मौजूदा BriefReady वेबसाइट ब्राउज़र में मुफ़्त इस्तेमाल की जा सकती है। लॉगिन जरूरी नहीं है।",
      team:
        "BriefReady टीम Codex — रितिका गुप्ता और लकी कुमार गुप्ता — ने HackWithPune / Code With Pune के लिए बनाया है।",
      write: null
    }
  };

  let history = [];
  let lastAnalysis = null;
  let lastUserText = "";
  let busy = false;

  function lang() {
    return window.BriefI18n && window.BriefI18n.getLang() === "hi" ? "hi" : "en";
  }

  function copy() {
    return COPY[lang()];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadHistory() {
    try {
      const raw = sessionStorage.getItem(HISTORY_KEY);
      history = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(history)) history = [];
    } catch (err) {
      history = [];
    }
  }

  function saveHistory() {
    try {
      sessionStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-40)));
    } catch (err) {
      /* ignore quota errors */
    }
  }

  function scoreIntent(text, intent) {
    return intent.patterns.reduce((score, pattern) => score + (pattern.test(text) ? 1 : 0), 0);
  }

  function detectIntent(text) {
    let best = { id: "fallback", score: 0 };
    INTENTS.forEach((intent) => {
      const score = scoreIntent(text, intent);
      if (score > best.score) best = { id: intent.id, score };
    });
    return best.score > 0 ? best.id : "fallback";
  }

  function extractRequest(text) {
    const cleaned = text
      .replace(/^(analyze|analyse|check this|review this|break down|विश्लेषण|जांच)\s*[:\-–]?\s*/i, "")
      .replace(/^["“]|["”]$/g, "")
      .trim();
    return cleaned;
  }

  function looksLikeClientRequest(text) {
    const value = extractRequest(text);
    if (value.length < 18) return false;
    const projectish =
      /\b(website|site|app|store|page|pages|build|need|shop|clinic|dashboard|landing|redesign|asap|modern)\b/i.test(
        value
      ) || /वेबसाइट|ऐप|स्टोर|पेज|बनाएं|चाहिए|जल्दी|आधुनिक/.test(value);
    const quoted = /^["“].+["”]$/.test(text.trim());
    return projectish || quoted || value.split(/\s+/).length >= 8;
  }

  function formatList(items, emptyLabel) {
    if (!items || !items.length) return `<li>${escapeHtml(emptyLabel)}</li>`;
    return items
      .slice(0, 6)
      .map((item) => `<li>${escapeHtml(item.text || item)}</li>`)
      .join("");
  }

  function analyzeReply(rawText) {
    const c = copy();
    const request = extractRequest(rawText);
    if (!window.BriefAnalyzer || !request) {
      return { html: escapeHtml(c.fallback), text: c.fallback };
    }

    const result = window.BriefAnalyzer.analyze(request);
    if (!result) {
      return { html: escapeHtml(c.empty), text: c.empty };
    }

    lastAnalysis = result;
    const none = lang() === "hi" ? "कोई बिंदु नहीं मिला" : "None found";
    const html = `
      <p>${escapeHtml(c.analyzeIntro)}</p>
      <p><strong>${escapeHtml(c.clarity)}:</strong> ${result.clarityScore}%</p>
      <p><strong>${escapeHtml(c.confirmed)}</strong></p>
      <ul>${formatList(result.confirmed, none)}</ul>
      <p><strong>${escapeHtml(c.unclear)}</strong></p>
      <ul>${formatList(result.unclear, none)}</ul>
      <p><strong>${escapeHtml(c.missing)}</strong></p>
      <ul>${formatList(result.missing, none)}</ul>
      <p><strong>${escapeHtml(c.questions)}</strong></p>
      <ul>${formatList(result.questions, none)}</ul>
      <p><a href="dashboard.html">${escapeHtml(c.openWorkspace)}</a></p>
    `;
    const text = `${c.analyzeIntro} ${c.clarity}: ${result.clarityScore}%.`;
    return { html, text };
  }

  function replyFor(text) {
    const c = copy();
    const answers = ANSWERS[lang()];
    const intent = detectIntent(text);

    if (intent === "analyzeCue" || looksLikeClientRequest(text)) {
      return analyzeReply(text);
    }

    if (intent === "write") {
      const html = `<p>${escapeHtml(c.helpWrite)}</p><p>${escapeHtml(c.sampleClear)}</p>`;
      return { html, text: c.helpWrite };
    }

    if (answers[intent]) {
      let extra = "";
      if (intent === "how" || intent === "what") {
        extra = ` <a href="dashboard.html">${escapeHtml(c.openWorkspace)}</a>`;
      }
      return { html: `<p>${escapeHtml(answers[intent])}${extra}</p>`, text: answers[intent] };
    }

    if (lastAnalysis && /\b(questions?|next|then what|what now)\b/i.test(text)) {
      return analyzeReply(lastAnalysis.originalRequest);
    }

    return { html: `<p>${escapeHtml(c.fallback)}</p>`, text: c.fallback };
  }

  function renderMessages() {
    const list = document.getElementById("brChatMessages");
    if (!list) return;
    list.innerHTML = history
      .map((msg) => {
        const role = msg.role === "user" ? "user" : "bot";
        const body = msg.role === "user" ? `<p>${escapeHtml(msg.text)}</p>` : msg.html || `<p>${escapeHtml(msg.text)}</p>`;
        return `<div class="br-chat-msg br-chat-msg--${role}">${body}</div>`;
      })
      .join("");
    list.scrollTop = list.scrollHeight;
  }

  function renderChrome() {
    const c = copy();
    const title = document.getElementById("brChatTitle");
    const subtitle = document.getElementById("brChatSubtitle");
    const input = document.getElementById("brChatInput");
    const send = document.getElementById("brChatSend");
    const launcher = document.getElementById("brChatLauncher");
    const closeBtn = document.getElementById("brChatClose");
    const chips = document.getElementById("brChatChips");

    if (title) title.textContent = c.title;
    if (subtitle) subtitle.textContent = c.subtitle;
    if (input) input.setAttribute("placeholder", c.placeholder);
    if (send) send.textContent = c.send;
    if (launcher) launcher.setAttribute("aria-label", c.open);
    if (closeBtn) closeBtn.setAttribute("aria-label", c.close);
    if (chips) {
      chips.innerHTML = c.chips
        .map((chip) => `<button type="button" class="br-chat-chip">${escapeHtml(chip)}</button>`)
        .join("");
    }
  }

  function setOpen(open) {
    const panel = document.getElementById("brChatPanel");
    const launcher = document.getElementById("brChatLauncher");
    if (!panel || !launcher) return;
    panel.hidden = !open;
    launcher.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("br-chat-open", open);
    try {
      sessionStorage.setItem(OPEN_KEY, open ? "1" : "0");
    } catch (err) {
      /* ignore */
    }
    if (open) {
      const input = document.getElementById("brChatInput");
      if (input) input.focus();
    }
  }

  function pushMessage(role, payload) {
    history.push({
      role,
      text: payload.text,
      html: payload.html || null
    });
    saveHistory();
    renderMessages();
  }

  function showTyping(show) {
    const list = document.getElementById("brChatMessages");
    if (!list) return;
    const existing = document.getElementById("brChatTyping");
    if (existing) existing.remove();
    if (!show) return;
    const el = document.createElement("div");
    el.id = "brChatTyping";
    el.className = "br-chat-msg br-chat-msg--bot br-chat-typing";
    el.textContent = copy().typing;
    list.appendChild(el);
    list.scrollTop = list.scrollHeight;
  }

  async function handleSend(raw) {
    const text = (raw || "").trim();
    const c = copy();
    if (!text) {
      pushMessage("bot", { text: c.empty, html: `<p>${escapeHtml(c.empty)}</p>` });
      return;
    }
    if (busy) return;
    busy = true;
    lastUserText = text;
    pushMessage("user", { text });
    showTyping(true);

    // If user explicitly asks to analyze a request locally or BriefAnalyzer matches, keep instant breakdown available
    const reqInput = document.getElementById("requestInput");
    const clarityEl = document.getElementById("clarityScoreText");
    const briefContext = reqInput && reqInput.value.trim()
      ? `Request: "${reqInput.value.trim()}" (${clarityEl ? clarityEl.textContent : ""})`
      : "";

    try {
      const resp = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: history.slice(-6).map((m) => ({ role: m.role, text: m.text })),
          lang: window.BriefI18n ? window.BriefI18n.getLang() : "en",
          briefContext
        })
      });
      if (resp.ok) {
        const data = await resp.json();
        showTyping(false);
        if (data && data.reply) {
          pushMessage("bot", {
            text: data.reply,
            html: `<p>${escapeHtml(data.reply).replace(/\n/g, "<br/>")}</p>`
          });
          busy = false;
          return;
        }
      }
    } catch (err) {
      // Fallback to local assistant if running offline / file://
    }

    showTyping(false);
    const reply = replyFor(text);
    pushMessage("bot", reply);
    busy = false;
  }

  function mount() {
    if (document.getElementById("brChat")) return;

    document.body.classList.add("has-brief-chat");
    const root = document.createElement("div");
    root.id = "brChat";
    root.className = "br-chat";
    root.innerHTML = `
      <button type="button" class="br-chat-launcher" id="brChatLauncher" aria-expanded="false" aria-controls="brChatPanel">
        <span class="br-chat-launcher-dots" aria-hidden="true">
          <span class="dot-missing"></span>
          <span class="dot-unclear"></span>
          <span class="dot-confirmed"></span>
        </span>
        <span class="br-chat-launcher-label">AI</span>
      </button>
      <section class="br-chat-panel" id="brChatPanel" hidden role="dialog" aria-labelledby="brChatTitle">
        <header class="br-chat-header">
          <div>
            <strong id="brChatTitle"></strong>
            <p id="brChatSubtitle"></p>
          </div>
          <button type="button" class="br-chat-close" id="brChatClose">✕</button>
        </header>
        <div class="br-chat-messages" id="brChatMessages" aria-live="polite"></div>
        <div class="br-chat-chips" id="brChatChips"></div>
        <form class="br-chat-form" id="brChatForm">
          <label class="sr-only" for="brChatInput">Message</label>
          <input id="brChatInput" type="text" autocomplete="off" maxlength="800" />
          <button type="submit" class="btn btn-primary btn-sm" id="brChatSend"></button>
        </form>
      </section>
    `;
    document.body.appendChild(root);

    loadHistory();
    if (!history.length) {
      const c = copy();
      history = [{ role: "bot", text: c.welcome, html: `<p>${escapeHtml(c.welcome)}</p>` }];
      saveHistory();
    }

    renderChrome();
    renderMessages();

    const launcher = document.getElementById("brChatLauncher");
    const closeBtn = document.getElementById("brChatClose");
    const form = document.getElementById("brChatForm");
    const chips = document.getElementById("brChatChips");
    const input = document.getElementById("brChatInput");

    launcher.addEventListener("click", () => {
      const panel = document.getElementById("brChatPanel");
      setOpen(panel.hidden);
    });
    closeBtn.addEventListener("click", () => setOpen(false));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = input.value;
      input.value = "";
      handleSend(value);
    });
    chips.addEventListener("click", (event) => {
      const btn = event.target.closest(".br-chat-chip");
      if (!btn) return;
      handleSend(btn.textContent);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setOpen(false);
    });

    window.addEventListener("briefready:langchange", () => {
      renderChrome();
    });

    let shouldOpen = false;
    try {
      shouldOpen = sessionStorage.getItem(OPEN_KEY) === "1";
    } catch (err) {
      shouldOpen = false;
    }
    setOpen(shouldOpen);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
