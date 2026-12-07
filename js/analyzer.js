/* ==========================================================================
   BriefReady — Rule-Based Evidence-First Brief Analyzer
   Separates stated facts (Confirmed) from vague wording (Unclear)
   and unstated project dimensions (Missing).
   ========================================================================== */

window.BriefAnalyzer = (function () {
  function uid(prefix) {
    return prefix + "_" + Math.random().toString(36).slice(2, 9);
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Rules for Confirmed Deliverables & Project Types
  const PROJECT_TYPE_RULES = [
    { regex: /\b(e-commerce|ecommerce|online store|web store|shop)\b/gi, label: "E-commerce store build", category: "Deliverable" },
    { regex: /\b(landing page)\b/gi, label: "Landing page build", category: "Deliverable" },
    { regex: /\b(web\s?app|web application|saas|portal|platform)\b/gi, label: "Web application / platform build", category: "Deliverable" },
    { regex: /\b(mobile app|ios app|android app|app)\b/gi, label: "Mobile / application build", category: "Deliverable" },
    { regex: /\b(dashboard|admin panel|analytics panel)\b/gi, label: "Interactive dashboard", category: "Deliverable" },
    { regex: /\b(portfolio|clinic website|clinic site|business website|website|site|web page|webpage)\b/gi, label: "A website build is required", category: "Deliverable" },
    { regex: /\b(redesign|revamp|rebrand)\b/gi, label: "Redesign / revamp of existing product", category: "Deliverable" }
  ];

  // Rules for Confirmed Features & Integrations
  const FEATURE_RULES = [
    { regex: /\b(booking form|appointment form|reservation|scheduling)\b/gi, label: "Booking / appointment form", category: "Feature" },
    { regex: /\b(contact form|lead form|inquiry form)\b/gi, label: "Contact / inquiry form", category: "Feature" },
    { regex: /\b(razorpay|stripe|paypal|upi|payment gateway|online payment|checkout)\b/gi, label: "Online payment integration", category: "Feature" },
    { regex: /\b(shopping cart|cart)\b/gi, label: "Shopping cart functionality", category: "Feature" },
    { regex: /\b(login|signup|sign up|authentication|auth|user accounts)\b/gi, label: "User authentication / accounts", category: "Feature" },
    { regex: /\b(blog|cms|articles)\b/gi, label: "Blog / CMS section", category: "Feature" },
    { regex: /\b(seo|search engine optimization)\b/gi, label: "SEO setup", category: "Feature" },
    { regex: /\b(dark mode|light mode)\b/gi, label: "Theme / dark mode support", category: "Feature" },
    { regex: /\b(chat|chatbot|whatsapp)\b/gi, label: "Chat / messaging integration", category: "Feature" },
    { regex: /\b(search|filter|filtering)\b/gi, label: "Search & filtering", category: "Feature" }
  ];

  // Rules for Tech / Constraints
  const CONSTRAINT_RULES = [
    { regex: /\b(react|next\.?js|vue|angular|html\s*\/?\s*css|wordpress|shopify|webflow|tailwind|node\.?js|express)\b/gi, label: "Specified technology stack", category: "Constraint" },
    { regex: /(?:₹|\$|€|budget\s*(?:of|is|:)?\s*[\d,kK]+|under\s*[₹$€]?[\d,kK]+)/gi, label: "Budget constraint stated", category: "Constraint" }
  ];

  // Rules for Vague Terms (UNCLEAR)
  const VAGUE_RULES = [
    {
      regex: /\b(modern|sleek|clean|nice|attractive|cool|premium|aesthetic|good-looking|professional)\b/gi,
      dimension: "Design",
      reason: "design style is not defined",
      question: (term) => `For "${term}" design: can you share 2–3 reference websites or brand guidelines you like?`
    },
    {
      regex: /\b(quickly|asap|soon|fast|urgent|urgently|immediately|right away)\b/gi,
      dimension: "Timeline",
      reason: "no exact timing or deadline is stated",
      question: (term) => `Instead of "${term}", what is your exact target launch date or milestone deadline?`
    },
    {
      regex: /\b(simple|basic|small|minimal|standard|normal|complete|full|everything|etc\.?)\b/gi,
      dimension: "Scope",
      reason: "exact scope boundaries and features are not defined",
      question: (term) => `When you say "${term}", which exact pages and core features must be included in v1?`
    },
    {
      regex: /\b(user-friendly|intuitive|scalable|robust|smart|ai-powered)\b/gi,
      dimension: "Definition of Done",
      reason: "acceptance criteria are not measurable",
      question: (term) => `What specific behavior or outcome defines "${term}" as finished and approved?`
    }
  ];

  function analyze(rawText) {
    const text = (rawText || "").trim();
    if (!text) {
      return null;
    }

    const confirmed = [];
    const unclear = [];
    const missing = [];
    const questions = [];
    const deliverables = [];

    const confirmedMatches = [];
    const unclearMatches = [];

    const seenConfirmedLabels = new Set();
    const seenUnclearTerms = new Set();

    const dimensionsCovered = {
      scope: false,
      design: false,
      content: false,
      timeline: false,
      done: false,
      revisions: false
    };

    // 1. Extract Project Types
    PROJECT_TYPE_RULES.forEach((rule) => {
      const matches = text.match(rule.regex);
      if (matches && !seenConfirmedLabels.has(rule.label)) {
        seenConfirmedLabels.add(rule.label);
        confirmed.push({
          id: uid("c"),
          text: rule.label,
          evidence: matches[0],
          category: rule.category
        });
        confirmedMatches.push(matches[0]);
      }
    });

    // 2. Extract Features
    FEATURE_RULES.forEach((rule) => {
      const matches = text.match(rule.regex);
      if (matches && !seenConfirmedLabels.has(rule.label)) {
        seenConfirmedLabels.add(rule.label);
        dimensionsCovered.scope = true;
        confirmed.push({
          id: uid("c"),
          text: rule.label,
          evidence: matches[0],
          category: rule.category
        });
        confirmedMatches.push(matches[0]);
      }
    });

    // 3. Extract Page Counts / Explicit Scope Lists
    const pageCountMatch = text.match(/\b(\d+)\s*-?\s*(pages?|screens?|sections?)\b/i);
    if (pageCountMatch) {
      dimensionsCovered.scope = true;
      confirmed.push({
        id: uid("c"),
        text: `Exact scope count: ${pageCountMatch[1]} ${pageCountMatch[2].toLowerCase()}`,
        evidence: pageCountMatch[0],
        category: "Scope"
      });
      confirmedMatches.push(pageCountMatch[0]);
    }

    const pageListMatch = text.match(/\(([^)]*(?:home|about|contact|services|pricing|faq|doctors|menu)[^)]*)\)/i);
    if (pageListMatch) {
      dimensionsCovered.scope = true;
      confirmed.push({
        id: uid("c"),
        text: `Named pages/sections: ${pageListMatch[1]}`,
        evidence: pageListMatch[0],
        category: "Scope"
      });
      confirmedMatches.push(pageListMatch[0]);
    }

    // 4. Extract Explicit Dates / Timelines
    const dateRegex = /\b(?:by|before|until|launch|deadline(?:\s*is)?|in|within)\s+(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{1,2}(?:st|nd|rd|th)?|\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*|\d+\s+(?:days?|weeks?|months?)|next\s+(?:week|month|friday|monday)|20\d{2}-\d{2}-\d{2})\b/gi;
    const dateMatches = text.match(dateRegex);
    if (dateMatches) {
      dimensionsCovered.timeline = true;
      confirmed.push({
        id: uid("c"),
        text: `Target timeline specified (${dateMatches[0]})`,
        evidence: dateMatches[0],
        category: "Timeline"
      });
      confirmedMatches.push(dateMatches[0]);
    }

    // 5. Extract Content Ownership
    const contentRegex = /\b(?:we|client|i|you)\s+(?:will\s+)?(?:provide|send|share|supply|write)\s+(?:the\s+)?(?:text|copy|content|images|photos|assets|logo)\b|\b(?:content|copy|text|photos)\s+(?:provided by|from)\s+(?:us|client|me)\b/gi;
    const contentMatches = text.match(contentRegex);
    if (contentMatches) {
      dimensionsCovered.content = true;
      confirmed.push({
        id: uid("c"),
        text: `Content responsibility stated: ${contentMatches[0]}`,
        evidence: contentMatches[0],
        category: "Content"
      });
      confirmedMatches.push(contentMatches[0]);
    }

    // 6. Extract Revision Rounds
    const revisionRegex = /\b(\d+)\s*(?:revision|change|feedback)\s*(?:rounds?|cycles?)?\b|\b(?:revisions?)\s*:\s*(\d+)\b/gi;
    const revisionMatch = text.match(revisionRegex);
    if (revisionMatch) {
      dimensionsCovered.revisions = true;
      confirmed.push({
        id: uid("c"),
        text: `Revision policy stated: ${revisionMatch[0]}`,
        evidence: revisionMatch[0],
        category: "Revisions"
      });
      confirmedMatches.push(revisionMatch[0]);
    }

    // 7. Extract Design References / Brand Guidelines
    const designRefRegex = /\b(?:figma|brand guidelines|style guide|reference site|color palette|palette)\b/gi;
    const designRefMatch = text.match(designRefRegex);
    if (designRefMatch) {
      dimensionsCovered.design = true;
      confirmed.push({
        id: uid("c"),
        text: `Design reference / asset mentioned: ${designRefMatch[0]}`,
        evidence: designRefMatch[0],
        category: "Design"
      });
      confirmedMatches.push(designRefMatch[0]);
    }

    // 8. Extract Approval / Definition of Done
    const doneRegex = /\b(?:approved|sign-?off|deployed|hosted|live on|acceptance criteria|testing)\b/gi;
    const doneMatch = text.match(doneRegex);
    if (doneMatch) {
      dimensionsCovered.done = true;
      confirmed.push({
        id: uid("c"),
        text: `Completion / approval detail stated`,
        evidence: doneMatch[0],
        category: "Definition of Done"
      });
      confirmedMatches.push(doneMatch[0]);
    }

    // 9. Extract Constraints
    CONSTRAINT_RULES.forEach((rule) => {
      const matches = text.match(rule.regex);
      if (matches && !seenConfirmedLabels.has(rule.label)) {
        seenConfirmedLabels.add(rule.label);
        confirmed.push({
          id: uid("c"),
          text: `${rule.label}: ${matches.join(", ")}`,
          evidence: matches[0],
          category: rule.category
        });
        confirmedMatches.push(matches[0]);
      }
    });

    // Fallback if request is valid text but matched no known keywords
    if (confirmed.length === 0) {
      confirmed.push({
        id: uid("c"),
        text: "Client project request received",
        evidence: text.slice(0, 48) + (text.length > 48 ? "..." : ""),
        category: "Request"
      });
    }

    // 10. Detect Vague Terms (UNCLEAR)
    VAGUE_RULES.forEach((rule) => {
      const matches = text.match(rule.regex);
      if (matches) {
        matches.forEach((m) => {
          const norm = m.toLowerCase();
          if (!seenUnclearTerms.has(norm)) {
            seenUnclearTerms.add(norm);
            unclear.push({
              id: uid("u"),
              text: `"${m}" — ${rule.reason}`,
              evidence: m,
              dimension: rule.dimension
            });
            unclearMatches.push(m);
            questions.push({
              id: uid("q"),
              text: rule.question(m),
              linkedTo: `Unclear: "${m}"`,
              answered: false
            });
          }
        });
      }
    });

    // 11. Detect Missing Core Dimensions (from PPT Slide 2)
    if (!dimensionsCovered.scope) {
      missing.push({
        id: uid("m"),
        text: "Number of pages and required features",
        dimension: "Scope"
      });
      questions.push({
        id: uid("q"),
        text: "How many pages/screens are needed, and what core features should each include?",
        linkedTo: "Missing: Scope",
        answered: false
      });
    }

    if (!dimensionsCovered.design) {
      missing.push({
        id: uid("m"),
        text: "Brand assets, colors, or design references",
        dimension: "Design"
      });
      if (!unclear.some((u) => u.dimension === "Design")) {
        questions.push({
          id: uid("q"),
          text: "Do you have existing brand colors/logo or 2–3 reference websites you want to match?",
          linkedTo: "Missing: Design",
          answered: false
        });
      }
    }

    if (!dimensionsCovered.content) {
      missing.push({
        id: uid("m"),
        text: "Content owner (who provides text, images, and assets)",
        dimension: "Content"
      });
      questions.push({
        id: uid("q"),
        text: "Who will provide the written copy, logo, and images before development starts?",
        linkedTo: "Missing: Content",
        answered: false
      });
    }

    if (!dimensionsCovered.timeline) {
      missing.push({
        id: uid("m"),
        text: "Exact deadline or target launch date",
        dimension: "Timeline"
      });
      if (!unclear.some((u) => u.dimension === "Timeline")) {
        questions.push({
          id: uid("q"),
          text: "What is your target launch date or preferred timeline for delivery?",
          linkedTo: "Missing: Timeline",
          answered: false
        });
      }
    }

    if (!dimensionsCovered.done) {
      missing.push({
        id: uid("m"),
        text: "Definition of done (what counts as finished & approved)",
        dimension: "Definition of Done"
      });
      questions.push({
        id: uid("q"),
        text: "What counts as finished and approved (e.g., live deployment, mobile check, handover)?",
        linkedTo: "Missing: Definition of Done",
        answered: false
      });
    }

    if (!dimensionsCovered.revisions) {
      missing.push({
        id: uid("m"),
        text: "Revision rounds included in scope",
        dimension: "Revisions"
      });
      questions.push({
        id: uid("q"),
        text: "How many feedback/revision rounds should be included before final sign-off?",
        linkedTo: "Missing: Revisions",
        answered: false
      });
    }

    // 12. Build Deliverables Checklist
    confirmed.forEach((c) => {
      if (c.category === "Deliverable" || c.category === "Feature" || c.category === "Scope") {
        deliverables.push({
          id: uid("d"),
          text: c.text.replace(/^A website build is required$/i, "Core website pages & responsive layout"),
          done: false
        });
      }
    });

    deliverables.push(
      { id: uid("d"), text: "Confirm answers to open client questions & lock v1 scope", done: false },
      { id: uid("d"), text: "Deliver staging preview for client review & revision round", done: false },
      { id: uid("d"), text: "Final approval, deployment & asset handover", done: false }
    );

    // 13. Build Highlighted HTML of Original Request
    const highlightedHtml = buildHighlightedHtml(text, confirmedMatches, unclearMatches);

    // 14. Compute Clarity Score
    const clarityScore = computeClarityScore(confirmed.length, unclear.length, missing.length);

    return {
      originalRequest: text,
      highlightedHtml,
      confirmed,
      unclear,
      missing,
      questions,
      deliverables,
      clarityScore
    };
  }

  function buildHighlightedHtml(text, confirmedPhrases, unclearPhrases) {
    // Token-safe non-overlapping span replacement
    const markers = [];

    unclearPhrases.forEach((phrase) => {
      const idx = text.toLowerCase().indexOf(phrase.toLowerCase());
      if (idx !== -1) {
        markers.push({ start: idx, end: idx + phrase.length, type: "unclear" });
      }
    });

    confirmedPhrases.forEach((phrase) => {
      const idx = text.toLowerCase().indexOf(phrase.toLowerCase());
      if (idx !== -1) {
        markers.push({ start: idx, end: idx + phrase.length, type: "confirmed" });
      }
    });

    // Sort by start, remove overlaps
    markers.sort((a, b) => a.start - b.start);
    const cleanMarkers = [];
    let lastEnd = 0;
    for (const m of markers) {
      if (m.start >= lastEnd) {
        cleanMarkers.push(m);
        lastEnd = m.end;
      }
    }

    let html = "";
    let cursor = 0;
    cleanMarkers.forEach((m) => {
      if (m.start > cursor) {
        html += escapeHtml(text.slice(cursor, m.start));
      }
      const chunk = escapeHtml(text.slice(m.start, m.end));
      const cls = m.type === "unclear" ? "vague-mark" : "confirmed-mark";
      html += `<span class="${cls}" title="${m.type === "unclear" ? "Unclear / vague term" : "Confirmed evidence"}">${chunk}</span>`;
      cursor = m.end;
    });

    if (cursor < text.length) {
      html += escapeHtml(text.slice(cursor));
    }

    return html;
  }

  function computeClarityScore(confirmedCount, unclearCount, missingCount) {
    const positive = confirmedCount * 16;
    const penalty = unclearCount * 10 + missingCount * 9;
    const raw = Math.max(12, Math.min(98, 45 + positive - penalty));
    return Math.round(raw);
  }

  return {
    analyze,
    computeClarityScore,
    uid
  };
})();
