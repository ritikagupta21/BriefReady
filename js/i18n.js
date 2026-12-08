/* ==========================================================================
   BriefReady — Bilingual Support (English / हिंदी)
   Default language: English ("en"). Switches smoothly without page reload.
   ========================================================================== */

window.BriefI18n = (function () {
  const STORAGE_KEY = "briefready_lang";

  const TRANSLATIONS = {
    en: {
      // Landing Nav & Hero
      "nav.problem": "The Problem",
      "nav.audience": "Who It's For",
      "nav.workflow": "Workflow",
      "nav.features": "Features",
      "nav.launch": "Launch Workspace →",
      "hero.badge": "Evidence-First Project Brief System",
      "hero.title": "From Vague Requests to <span>Clear Project Briefs</span>",
      "hero.subtitle":
        "BriefReady turns one pasted client message into an editable, evidence-based project brief—keeping what is <strong>Confirmed</strong>, <strong>Unclear</strong>, and <strong>Missing</strong> visible before work begins.",
      "hero.ctaPrimary": "Analyze a Client Request",
      "hero.ctaSecondary": "Try Sample Request",
      "hero.trust1": "✓ Source phrase evidence",
      "hero.trust2": "✓ Vague-term detection",
      "hero.trust3": "✓ Auto-drafted client questions",
      "preview.title": "Live Brief Preview",
      "preview.origLabel": "Original Client Request",
      "preview.breakdownLabel": "Evidence-Based Breakdown",
      "preview.tabVague": "“Build a modern website quickly.”",
      "preview.tabEcom": "“E-commerce store with Razorpay ASAP”",
      "preview.tabClinic": "“4-page clinic site by Jan 15”",

      // Problem Section
      "problem.kicker": "01 | The Problem",
      "problem.title":
        "The challenge is not writing a brief — it is knowing what the client actually specified.",
      "problem.desc":
        "A short instruction sounds clear at first glance, but leaves critical delivery decisions unanswered.",
      "problem.pill": "A Typical Vague Request",
      "problem.quote": "“Build a modern website quickly.”",
      "problem.quoteDesc":
        "Without separating stated facts from assumptions, teams estimate blindly and clients expect different outcomes.",
      "problem.result":
        "<strong>Result:</strong> Client and builder expect different outcomes — leading to unpaid rework and mid-project scope disputes.",
      "problem.undefinedTitle": "What is not yet defined?",
      "gap.scopeTitle": "Scope",
      "gap.scopeDesc": "Number of pages and required features",
      "gap.designTitle": "Design",
      "gap.designDesc": "Meaning of “modern” and expected style",
      "gap.contentTitle": "Content",
      "gap.contentDesc": "Who provides the text, images and assets",
      "gap.timelineTitle": "Timeline",
      "gap.timelineDesc": "What “quickly” means as a real deadline",
      "gap.doneTitle": "Definition of Done",
      "gap.doneDesc": "What counts as finished and approved",
      "gap.revisionsTitle": "Revisions",
      "gap.revisionsDesc": "How many change rounds are included",

      // Audience Section
      "audience.kicker": "02 | Who Experiences This",
      "audience.title":
        "Built for people who receive, clarify, and deliver small project requests",
      "persona.freelancers": "Freelancers",
      "persona.f1": "Need clear scope before estimating",
      "persona.f2": "Face unpaid rework from vague asks",
      "persona.f3": "Lose time chasing missing details",
      "persona.teams": "Small Teams",
      "persona.t1": "Need a shared view of tasks",
      "persona.t2": "Need clear ownership of work",
      "persona.t3": "Want to avoid mid-project disputes",
      "persona.clients": "Clients",
      "persona.c1": "Must answer focused questions early",
      "persona.c2": "Want clarity on what gets delivered",
      "persona.c3": "Prefer fewer back-and-forth messages",
      "persona.builders": "Independent Builders",
      "persona.b1": "Must avoid guessing on gaps",
      "persona.b2": "Need to confirm what is required",
      "persona.b3": "Want a checklist of expected outputs",

      // Workflow Section
      "workflow.kicker": "03 | Product Workflow",
      "workflow.title": "From raw client message to actionable brief in six steps",
      "workflow.desc":
        "Evidence-first classification separates extraction from interpretation—never treating guesses as facts.",
      "wf.s1Title": "Client Request",
      "wf.s1Desc": "Paste original text",
      "wf.s2Title": "Input Check",
      "wf.s2Desc": "Validate non-empty request",
      "wf.s3Title": "Extraction",
      "wf.s3Desc": "Identify explicit details",
      "wf.s4Title": "Classification",
      "wf.s4Desc": "Confirmed / Unclear / Missing",
      "wf.s5Title": "Brief Generation",
      "wf.s5Desc": "Questions + checklist",
      "wf.s6Title": "User Review",
      "wf.s6Desc": "Edit, save & copy brief",

      // Features & CTA
      "features.kicker": "04 | Core Capabilities",
      "features.title": "Everything needed to lock scope before writing code",
      "feat.f1Title": "Original Request",
      "feat.f1Desc": "Preserves and displays the exact raw text entered by the user alongside the brief.",
      "feat.f2Title": "Requirement Extraction",
      "feat.f2Desc": "Identifies deliverables, features, constraints, dates, and responsibilities when stated.",
      "feat.f3Title": "Status Labels",
      "feat.f3Desc": "Classifies every point clearly as Confirmed, Unclear, or Missing.",
      "feat.f4Title": "Evidence Phrases",
      "feat.f4Desc": "Quotes the exact source wording for Confirmed and Unclear items.",
      "feat.f5Title": "Vague-Term Flags",
      "feat.f5Desc": "Highlights ambiguous terms like “modern”, “simple”, “quickly”, and “ASAP”.",
      "feat.f6Title": "Targeted Client Questions",
      "feat.f6Desc": "Drafts specific questions that resolve unclear or missing decisions.",
      "feat.f7Title": "Deliverables Checklist",
      "feat.f7Desc": "Generates a practical, interactive checklist of expected project outputs.",
      "feat.f8Title": "Edit, Save & Copy",
      "feat.f8Desc": "Revise any item inline, save recent briefs locally, and copy ready-to-send briefs.",
      "cta.title": "Ready to turn a vague message into a clear brief?",
      "cta.desc":
        "Paste any client request in the BriefReady workspace and get an evidence-based breakdown in seconds.",
      "cta.btn": "Open BriefReady Workspace →",
      "footer.builtBy":
        "Built by <strong>Team Codex</strong> (Ritika Gupta &amp; Lucky Kumar Gupta) • HackWithPune",
      "footer.launch": "Launch App",

      // Dashboard Sidebar & Topbar
      "dash.newBrief": "+ New Brief",
      "dash.presetsTitle": "Sample Presets",
      "dash.presetVagueTitle": "Vague Website Request",
      "dash.presetVagueSub": "“Build a modern website quickly.”",
      "dash.presetEcomTitle": "Boutique E-Commerce",
      "dash.presetEcomSub": "Store + Razorpay + Dec 20",
      "dash.presetSaasTitle": "SaaS Landing & Dashboard",
      "dash.presetSaasSub": "Clean UI, ASAP, login + dark mode",
      "dash.presetClinicTitle": "Dental Clinic (High Clarity)",
      "dash.presetClinicSub": "4 pages, booking, Jan 15, 2 revisions",
      "dash.recentTitle": "Recent Saved Briefs",
      "dash.savedNote": "Saved locally in browser storage.",
      "dash.backOverview": "← Back to Overview",
      "dash.saveBrief": "Save Brief",
      "dash.copyQuestionsTop": "Copy Client Questions",
      "dash.previewBrief": "Preview & Copy Brief",

      // Dashboard Clarity & Request Panel
      "dash.clarityLabel": "Brief Clarity Score",
      "dash.step1Title": "1. Original Client Request",
      "dash.requestPlaceholder":
        "Paste a raw client message here (e.g., “Build a modern website quickly.”)...",
      "dash.validationEmpty": "Please enter a client request before running analysis.",
      "dash.highlightTitle": "Source Evidence & Vague-Term Highlights",
      "dash.analyzeBtn": "Analyze Request",
      "dash.buildWebsiteBtn": "✨ Build My Website",
      "dash.clearBtn": "Clear",
      "dash.tipText": "Tip: Green = stated evidence • Amber = vague wording",

      // Board Columns
      "status.confirmed": "Confirmed",
      "status.unclear": "Unclear",
      "status.missing": "Missing",
      "dash.addConfirmedPh": "Add confirmed requirement...",
      "dash.addUnclearPh": "Flag unclear term...",
      "dash.addMissingPh": "Add missing decision...",
      "dash.addBtn": "+ Add",
      "dash.noConfirmed": "No confirmed items yet.",
      "dash.noUnclear": "No vague terms flagged.",
      "dash.noMissing": "No missing decisions detected!",
      "dash.evidenceLabel": "Evidence:",
      "dash.flaggedLabel": "Flagged:",
      "dash.gapLabel": "Gap:",
      "dash.markUnclear": "Mark Unclear",
      "dash.resolve": "✓ Resolve",
      "dash.markProvided": "✓ Mark Provided",
      "dash.remove": "Remove",

      // Clarify & Deliver
      "dash.questionsTitle": "Targeted Client Questions",
      "dash.copyForClient": "Copy for Client",
      "dash.addQuestionPh": "Add a custom question for the client...",
      "dash.noQuestions": "No open client questions.",
      "dash.deliverablesTitle": "Deliverables Checklist",
      "dash.addDeliverablePh": "Add an expected deliverable...",
      "dash.noDeliverables": "No deliverables added yet.",

      // Preview Modal
      "modal.previewTitle": "Structured Project Brief",
      "modal.formatMd": "Markdown",
      "modal.formatTxt": "Plain Text",
      "modal.downloadMd": "Download .md",
      "modal.copyBrief": "Copy Brief to Clipboard",

      // Builder Modal
      "builder.title": "✨ Build My Website (No-Code)",
      "builder.q1": "1. What kind of website are you building?",
      "builder.typeBusiness": "Business / Company",
      "builder.typeEcommerce": "Online Store",
      "builder.typeClinic": "Clinic / Booking",
      "builder.typeSaas": "SaaS / Startup",
      "builder.typePortfolio": "Portfolio / Personal",
      "builder.typeRestaurant": "Restaurant / Cafe",
      "builder.q2": "2. Website Name & Purpose",
      "builder.namePh": "e.g., BrightSmile Clinic",
      "builder.taglinePh": "Short description of what you offer...",
      "builder.q3": "3. Pick a Design Style",
      "builder.themeBlue": "Modern Blue",
      "builder.themeMinimal": "Clean Minimal",
      "builder.themeDark": "Bold Dark",
      "builder.themeEmerald": "Fresh Emerald",
      "builder.themeWarm": "Warm Editorial",
      "builder.q4": "4. Pages to Include",
      "builder.pageHome": "Home",
      "builder.pageAbout": "About",
      "builder.pageServices": "Services / Shop",
      "builder.pagePricing": "Pricing",
      "builder.pageContact": "Contact",
      "builder.q5": "5. Interactive Features",
      "builder.featContact": "Contact Form",
      "builder.featBooking": "Appointment Booking",
      "builder.featCart": "Shopping Cart",
      "builder.featTestimonials": "Testimonials",
      "builder.featFaq": "FAQ Accordion",
      "builder.q6": "6. Contact Details for Footer (Optional)",
      "builder.emailPh": "hello@yourbrand.com",
      "builder.locationPh": "City, Country",
      "builder.cancel": "Cancel",
      "builder.generate": "Generate My Website →",
      "builder.desktop": "🖥️ Desktop",
      "builder.mobile": "📱 Mobile",
      "builder.previewHint": "Interactive live preview — click buttons & forms inside!",
      "builder.editAnswers": "← Edit Answers",
      "builder.downloadZip": "Download Website (.zip)",

      // Dynamic Strings
      "dyn.chars": "{n} characters",
      "dyn.clearPct": "{n}% clear",
      "dyn.confirmedCount": "{n} Confirmed",
      "dyn.unclearCount": "{n} Unclear",
      "dyn.missingCount": "{n} Missing",
      "dyn.doneProgress": "{done} / {total} done",
      "dyn.noSaved": "No saved briefs yet.",
      "dyn.untitled": "Untitled Project Brief",
      "dyn.toastAnalyzed": "Brief analyzed with evidence labels.",
      "dyn.toastNeedSave": "Analyze or add items before saving.",
      "dyn.toastSaved": "Saved to recent briefs.",
      "dyn.toastDeleted": "Brief removed from history.",
      "dyn.toastNoQuestions": "No unanswered questions to copy.",
      "dyn.toastQuestionsCopied": "Client questions copied to clipboard!",
      "dyn.toastBriefCopied": "Full project brief copied!",
      "dyn.toastDownloadedMd": "Downloaded brief as Markdown.",
      "dyn.toastMoved": "Moved item to {status}.",
      "dyn.toastSiteBuilt": "Website built! Test it in the live preview.",
      "dyn.toastZipDownloaded": "Downloaded complete website (.zip)!",
      "builder.findingsFound":
        "<strong>Using your brief analysis:</strong> Found <strong>{c} confirmed</strong> requirement(s), <strong>{u} unclear</strong> term(s), and <strong>{m} missing</strong> detail(s). Confirm the quick options below to generate your complete website.",
      "builder.findingsEmpty":
        "Answer a few quick questions below and we'll build a complete, responsive website for you to preview and download."
    },

    hi: {
      // Landing Nav & Hero
      "nav.problem": "समस्या",
      "nav.audience": "किसके लिए",
      "nav.workflow": "कार्यप्रणाली",
      "nav.features": "विशेषताएं",
      "nav.launch": "वर्कस्पेस खोलें →",
      "hero.badge": "साक्ष्य-आधारित प्रोजेक्ट ब्रीफ सिस्टम",
      "hero.title": "अस्पष्ट अनुरोधों से <span>स्पष्ट प्रोजेक्ट ब्रीफ</span> तक",
      "hero.subtitle":
        "BriefReady एक पेस्ट किए गए क्लाइंट संदेश को संपादन योग्य, साक्ष्य-आधारित प्रोजेक्ट ब्रीफ में बदलता है—जिससे काम शुरू होने से पहले <strong>पुष्ट</strong>, <strong>अस्पष्ट</strong> और <strong>अनुपलब्ध</strong> बातें साफ दिखती हैं।",
      "hero.ctaPrimary": "क्लाइंट अनुरोध का विश्लेषण करें",
      "hero.ctaSecondary": "सैंपल अनुरोध आज़माएं",
      "hero.trust1": "✓ मूल वाक्य साक्ष्य",
      "hero.trust2": "✓ अस्पष्ट शब्दों की पहचान",
      "hero.trust3": "✓ स्वतः तैयार क्लाइंट प्रश्न",
      "preview.title": "लाइव ब्रीफ पूर्वावलोकन",
      "preview.origLabel": "मूल क्लाइंट अनुरोध",
      "preview.breakdownLabel": "साक्ष्य-आधारित विश्लेषण",
      "preview.tabVague": "“एक आधुनिक वेबसाइट जल्दी बनाएं।”",
      "preview.tabEcom": "“Razorpay के साथ ई-कॉमर्स स्टोर जल्दी चाहिए”",
      "preview.tabClinic": "“15 जन तक 4-पेज क्लिनिक साइट”",

      // Problem Section
      "problem.kicker": "01 | समस्या",
      "problem.title":
        "चुनौती ब्रीफ लिखने की नहीं है — यह जानने की है कि क्लाइंट ने वास्तव में क्या स्पष्ट किया है।",
      "problem.desc":
        "एक छोटा निर्देश पहली नज़र में स्पष्ट लगता है, लेकिन डिलीवरी से जुड़े महत्वपूर्ण निर्णय अनुत्तरित छोड़ देता है।",
      "problem.pill": "एक सामान्य अस्पष्ट अनुरोध",
      "problem.quote": "“एक आधुनिक वेबसाइट जल्दी बनाएं।”",
      "problem.quoteDesc":
        "तथ्यों और अनुमानों को अलग किए बिना टीमें अंदाज़े से समय तय करती हैं और क्लाइंट की उम्मीदें अलग होती हैं।",
      "problem.result":
        "<strong>परिणाम:</strong> क्लाइंट और बिल्डर अलग-अलग परिणामों की उम्मीद करते हैं — जिससे बिना भुगतान के दोबारा काम और स्कोप विवाद होते हैं।",
      "problem.undefinedTitle": "अभी क्या स्पष्ट नहीं है?",
      "gap.scopeTitle": "स्कोप (दायरा)",
      "gap.scopeDesc": "पेजों की संख्या और आवश्यक फीचर्स",
      "gap.designTitle": "डिज़ाइन",
      "gap.designDesc": "“आधुनिक” का अर्थ और अपेक्षित शैली",
      "gap.contentTitle": "सामग्री (कंटेंट)",
      "gap.contentDesc": "टेक्स्ट, इमेज और एसेट्स कौन देगा",
      "gap.timelineTitle": "समय-सीमा",
      "gap.timelineDesc": "“जल्दी” का वास्तविक अंतिम तारीख के रूप में अर्थ",
      "gap.doneTitle": "पूर्ण होने की परिभाषा",
      "gap.doneDesc": "काम पूरा और स्वीकृत कब माना जाएगा",
      "gap.revisionsTitle": "संशोधन (रिवीज़न)",
      "gap.revisionsDesc": "कितने बदलाव के दौर शामिल हैं",

      // Audience Section
      "audience.kicker": "02 | यह किसके लिए है",
      "audience.title":
        "उन लोगों के लिए बनाया गया जो छोटे प्रोजेक्ट अनुरोध प्राप्त करते, स्पष्ट करते और डिलीवर करते हैं",
      "persona.freelancers": "फ्रीलांसर",
      "persona.f1": "अनुमान लगाने से पहले स्पष्ट स्कोप चाहिए",
      "persona.f2": "अस्पष्ट मांगों से बिना भुगतान दोबारा काम",
      "persona.f3": "छूटी हुई जानकारी मांगने में समय बर्बाद",
      "persona.teams": "छोटी टीमें",
      "persona.t1": "कार्यों का साझा दृष्टिकोण चाहिए",
      "persona.t2": "काम की स्पष्ट ज़िम्मेदारी चाहिए",
      "persona.t3": "प्रोजेक्ट के बीच विवाद से बचना चाहती हैं",
      "persona.clients": "क्लाइंट्स",
      "persona.c1": "शुरुआत में सटीक प्रश्नों के उत्तर देना आसान",
      "persona.c2": "क्या डिलीवर होगा इस पर स्पष्टता",
      "persona.c3": "कम से कम संदेशों में काम तय करना",
      "persona.builders": "स्वतंत्र बिल्डर्स",
      "persona.b1": "अधूरी जानकारी पर अंदाज़ा लगाने से बचना",
      "persona.b2": "ज़रूरतों की पहले पुष्टि करना",
      "persona.b3": "अपेक्षित आउटपुट की चेकलिस्ट चाहना",

      // Workflow Section
      "workflow.kicker": "03 | कार्यप्रणाली",
      "workflow.title": "कच्चे क्लाइंट संदेश से स्पष्ट ब्रीफ तक छह चरणों में",
      "workflow.desc":
        "साक्ष्य-आधारित वर्गीकरण तथ्य और व्याख्या को अलग रखता है—अनुमानों को कभी तथ्य नहीं मानता।",
      "wf.s1Title": "क्लाइंट अनुरोध",
      "wf.s1Desc": "मूल टेक्स्ट पेस्ट करें",
      "wf.s2Title": "इनपुट जांच",
      "wf.s2Desc": "खाली न होने की पुष्टि",
      "wf.s3Title": "विश्लेषण",
      "wf.s3Desc": "स्पष्ट विवरण निकालें",
      "wf.s4Title": "वर्गीकरण",
      "wf.s4Desc": "पुष्ट / अस्पष्ट / अनुपलब्ध",
      "wf.s5Title": "ब्रीफ निर्माण",
      "wf.s5Desc": "प्रश्न + चेकलिस्ट",
      "wf.s6Title": "समीक्षा",
      "wf.s6Desc": "संपादित, सेव और कॉपी करें",

      // Features & CTA
      "features.kicker": "04 | मुख्य क्षमताएं",
      "features.title": "कोड लिखने से पहले स्कोप तय करने के लिए सब कुछ",
      "feat.f1Title": "मूल अनुरोध",
      "feat.f1Desc": "ब्रीफ के साथ उपयोगकर्ता द्वारा दर्ज किए गए सटीक मूल टेक्स्ट को सुरक्षित दिखाता है।",
      "feat.f2Title": "आवश्यकता निष्कर्षण",
      "feat.f2Desc": "उल्लिखित डिलीवरेबल्स, फीचर्स, शर्तें, तारीखें और ज़िम्मेदारियां पहचानता है।",
      "feat.f3Title": "स्थिति लेबल",
      "feat.f3Desc": "हर बिंदु को पुष्ट, अस्पष्ट या अनुपलब्ध के रूप में वर्गीकृत करता है।",
      "feat.f4Title": "साक्ष्य वाक्यांश",
      "feat.f4Desc": "पुष्ट और अस्पष्ट बिंदुओं के लिए मूल शब्दों का उद्धरण दिखाता है।",
      "feat.f5Title": "अस्पष्ट-शब्द संकेत",
      "feat.f5Desc": "“modern”, “simple”, “quickly”, और “ASAP” जैसे अस्पष्ट शब्दों को चिह्नित करता है।",
      "feat.f6Title": "लक्षित क्लाइंट प्रश्न",
      "feat.f6Desc": "अस्पष्ट या छूटे हुए निर्णयों को सुलझाने के लिए सटीक प्रश्न तैयार करता है।",
      "feat.f7Title": "डिलीवरेबल्स चेकलिस्ट",
      "feat.f7Desc": "अपेक्षित प्रोजेक्ट आउटपुट की व्यावहारिक और इंटरैक्टिव चेकलिस्ट बनाता है।",
      "feat.f8Title": "संपादन, सेव और कॉपी",
      "feat.f8Desc": "किसी भी बिंदु को सीधे बदलें, लोकल स्टोरेज में सेव करें और भेजने के लिए कॉपी करें।",
      "cta.title": "अस्पष्ट संदेश को स्पष्ट ब्रीफ में बदलने के लिए तैयार हैं?",
      "cta.desc":
        "BriefReady वर्कस्पेस में कोई भी क्लाइंट अनुरोध पेस्ट करें और सेकंडों में साक्ष्य-आधारित विश्लेषण पाएं।",
      "cta.btn": "BriefReady वर्कस्पेस खोलें →",
      "footer.builtBy":
        "<strong>Team Codex</strong> (Ritika Gupta &amp; Lucky Kumar Gupta) द्वारा निर्मित • HackWithPune",
      "footer.launch": "ऐप खोलें",

      // Dashboard Sidebar & Topbar
      "dash.newBrief": "+ नया ब्रीफ",
      "dash.presetsTitle": "सैंपल प्रीसेट्स",
      "dash.presetVagueTitle": "अस्पष्ट वेबसाइट अनुरोध",
      "dash.presetVagueSub": "“Build a modern website quickly.”",
      "dash.presetEcomTitle": "बुटीक ई-कॉमर्स",
      "dash.presetEcomSub": "स्टोर + Razorpay + 20 दिसं",
      "dash.presetSaasTitle": "SaaS लैंडिंग व डैशबोर्ड",
      "dash.presetSaasSub": "क्लीन UI, ASAP, लॉगिन + डार्क मोड",
      "dash.presetClinicTitle": "डेंटल क्लिनिक (उच्च स्पष्टता)",
      "dash.presetClinicSub": "4 पेज, बुकिंग, 15 जन, 2 रिवीज़न",
      "dash.recentTitle": "हाल ही में सेव किए गए ब्रीफ",
      "dash.savedNote": "ब्राउज़र स्टोरेज में लोकली सेव।",
      "dash.backOverview": "← अवलोकन पर वापस जाएं",
      "dash.saveBrief": "ब्रीफ सेव करें",
      "dash.copyQuestionsTop": "क्लाइंट प्रश्न कॉपी करें",
      "dash.previewBrief": "ब्रीफ देखें व कॉपी करें",

      // Dashboard Clarity & Request Panel
      "dash.clarityLabel": "ब्रीफ स्पष्टता स्कोर",
      "dash.step1Title": "1. मूल क्लाइंट अनुरोध",
      "dash.requestPlaceholder":
        "क्लाइंट का संदेश यहाँ पेस्ट करें (जैसे: “Build a modern website quickly.”)...",
      "dash.validationEmpty": "विश्लेषण शुरू करने से पहले कृपया क्लाइंट अनुरोध दर्ज करें।",
      "dash.highlightTitle": "स्रोत साक्ष्य और अस्पष्ट-शब्द हाइलाइट्स",
      "dash.analyzeBtn": "अनुरोध का विश्लेषण करें",
      "dash.buildWebsiteBtn": "✨ मेरी वेबसाइट बनाएं",
      "dash.clearBtn": "साफ करें",
      "dash.tipText": "सुझाव: हरा = स्पष्ट साक्ष्य • पीला = अस्पष्ट शब्द",

      // Board Columns
      "status.confirmed": "पुष्ट (Confirmed)",
      "status.unclear": "अस्पष्ट (Unclear)",
      "status.missing": "अनुपलब्ध (Missing)",
      "dash.addConfirmedPh": "पुष्ट आवश्यकता जोड़ें...",
      "dash.addUnclearPh": "अस्पष्ट शब्द जोड़ें...",
      "dash.addMissingPh": "छूटा हुआ निर्णय जोड़ें...",
      "dash.addBtn": "+ जोड़ें",
      "dash.noConfirmed": "अभी तक कोई पुष्ट बिंदु नहीं है।",
      "dash.noUnclear": "कोई अस्पष्ट शब्द नहीं मिला।",
      "dash.noMissing": "कोई अनुपलब्ध जानकारी नहीं मिली!",
      "dash.evidenceLabel": "साक्ष्य:",
      "dash.flaggedLabel": "चिह्नित:",
      "dash.gapLabel": "कमी:",
      "dash.markUnclear": "अस्पष्ट चिह्नित करें",
      "dash.resolve": "✓ हल करें",
      "dash.markProvided": "✓ प्राप्त चिह्नित करें",
      "dash.remove": "हटाएं",

      // Clarify & Deliver
      "dash.questionsTitle": "लक्षित क्लाइंट प्रश्न",
      "dash.copyForClient": "क्लाइंट के लिए कॉपी करें",
      "dash.addQuestionPh": "क्लाइंट के लिए नया प्रश्न जोड़ें...",
      "dash.noQuestions": "कोई खुला क्लाइंट प्रश्न नहीं है।",
      "dash.deliverablesTitle": "डिलीवरेबल्स चेकलिस्ट",
      "dash.addDeliverablePh": "अपेक्षित डिलीवरेबल जोड़ें...",
      "dash.noDeliverables": "अभी कोई डिलीवरेबल नहीं जोड़ा गया है।",

      // Preview Modal
      "modal.previewTitle": "संरचित प्रोजेक्ट ब्रीफ",
      "modal.formatMd": "मार्कडाउन",
      "modal.formatTxt": "सादा टेक्स्ट",
      "modal.downloadMd": ".md डाउनलोड करें",
      "modal.copyBrief": "ब्रीफ क्लिपबोर्ड पर कॉपी करें",

      // Builder Modal
      "builder.title": "✨ मेरी वेबसाइट बनाएं (नो-कोड)",
      "builder.q1": "1. आप किस प्रकार की वेबसाइट बना रहे हैं?",
      "builder.typeBusiness": "बिज़नेस / कंपनी",
      "builder.typeEcommerce": "ऑनलाइन स्टोर",
      "builder.typeClinic": "क्लिनिक / बुकिंग",
      "builder.typeSaas": "SaaS / स्टार्टअप",
      "builder.typePortfolio": "पोर्टफोलियो / व्यक्तिगत",
      "builder.typeRestaurant": "रेस्टोरेंट / कैफे",
      "builder.q2": "2. वेबसाइट का नाम और उद्देश्य",
      "builder.namePh": "जैसे: ब्राइटस्माइल क्लिनिक",
      "builder.taglinePh": "आप क्या सेवा या उत्पाद देते हैं, संक्षेप में लिखें...",
      "builder.q3": "3. डिज़ाइन स्टाइल चुनें",
      "builder.themeBlue": "मॉडर्न ब्लू",
      "builder.themeMinimal": "क्लीन मिनिमल",
      "builder.themeDark": "बोल्ड डार्क",
      "builder.themeEmerald": "फ्रेश एमराल्ड",
      "builder.themeWarm": "वॉर्म एडिटोरियल",
      "builder.q4": "4. शामिल करने वाले पेज",
      "builder.pageHome": "होम",
      "builder.pageAbout": "हमारे बारे में",
      "builder.pageServices": "सेवाएं / शॉप",
      "builder.pagePricing": "मूल्य (Pricing)",
      "builder.pageContact": "संपर्क",
      "builder.q5": "5. इंटरैक्टिव फीचर्स",
      "builder.featContact": "संपर्क फ़ॉर्म",
      "builder.featBooking": "अपॉइंटमेंट बुकिंग",
      "builder.featCart": "शॉपिंग कार्ट",
      "builder.featTestimonials": "ग्राहक समीक्षाएं",
      "builder.featFaq": "FAQ सेक्शन",
      "builder.q6": "6. फुटर के लिए संपर्क विवरण (वैकल्पिक)",
      "builder.emailPh": "hello@yourbrand.com",
      "builder.locationPh": "शहर, देश",
      "builder.cancel": "रद्द करें",
      "builder.generate": "मेरी वेबसाइट बनाएं →",
      "builder.desktop": "🖥️ डेस्कटॉप",
      "builder.mobile": "📱 मोबाइल",
      "builder.previewHint": "इंटरैक्टिव लाइव पूर्वावलोकन — अंदर बटन व फ़ॉर्म क्लिक करके देखें!",
      "builder.editAnswers": "← उत्तर बदलें",
      "builder.downloadZip": "वेबसाइट डाउनलोड करें (.zip)",

      // Dynamic Strings
      "dyn.chars": "{n} अक्षर",
      "dyn.clearPct": "{n}% स्पष्ट",
      "dyn.confirmedCount": "{n} पुष्ट",
      "dyn.unclearCount": "{n} अस्पष्ट",
      "dyn.missingCount": "{n} अनुपलब्ध",
      "dyn.doneProgress": "{done} / {total} पूर्ण",
      "dyn.noSaved": "अभी कोई सेव किया गया ब्रीफ नहीं है।",
      "dyn.untitled": "बिना शीर्षक प्रोजेक्ट ब्रीफ",
      "dyn.toastAnalyzed": "साक्ष्य लेबल के साथ ब्रीफ का विश्लेषण हो गया।",
      "dyn.toastNeedSave": "सेव करने से पहले विश्लेषण करें या बिंदु जोड़ें।",
      "dyn.toastSaved": "हाल के ब्रीफ में सेव किया गया।",
      "dyn.toastDeleted": "इतिहास से ब्रीफ हटाया गया।",
      "dyn.toastNoQuestions": "कॉपी करने के लिए कोई अनुत्तरित प्रश्न नहीं है।",
      "dyn.toastQuestionsCopied": "क्लाइंट प्रश्न क्लिपबोर्ड पर कॉपी हो गए!",
      "dyn.toastBriefCopied": "पूरा प्रोजेक्ट ब्रीफ कॉपी हो गया!",
      "dyn.toastDownloadedMd": "ब्रीफ मार्कडाउन के रूप में डाउनलोड हुआ।",
      "dyn.toastMoved": "बिंदु को {status} में ले जाया गया।",
      "dyn.toastSiteBuilt": "वेबसाइट तैयार है! लाइव पूर्वावलोकन में जांचें।",
      "dyn.toastZipDownloaded": "पूरी वेबसाइट (.zip) डाउनलोड हो गई!",
      "builder.findingsFound":
        "<strong>आपके ब्रीफ विश्लेषण के आधार पर:</strong> <strong>{c} पुष्ट</strong> आवश्यकताएं, <strong>{u} अस्पष्ट</strong> शब्द और <strong>{m} अनुपलब्ध</strong> विवरण मिले। अपनी वेबसाइट बनाने के लिए नीचे विकल्प चुनें।",
      "builder.findingsEmpty":
        "नीचे कुछ आसान सवालों के जवाब दें और हम आपके लिए एक पूरी, रिस्पॉन्सिव वेबसाइट तैयार कर देंगे।"
    }
  };

  let currentLang = localStorage.getItem(STORAGE_KEY) || "en";
  if (!TRANSLATIONS[currentLang]) currentLang = "en";

  function getLang() {
    return currentLang;
  }

  function t(key, vars) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    let str = dict[key] !== undefined ? dict[key] : TRANSLATIONS.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), vars[k]);
      });
    }
    return str;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.langBtn === currentLang);
    });
  }

  function setLang(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    applyTranslations();
    window.dispatchEvent(new CustomEvent("briefready:langchange", { detail: { lang } }));
  }

  function init() {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.langBtn));
    });
    applyTranslations();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  return {
    getLang,
    setLang,
    t,
    applyTranslations
  };
})();
