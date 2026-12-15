/* ==========================================================================
   BriefReady — Universal AI Website Generator Engine
   Supports ANY website prompt (hospital, education, e-commerce, portfolio,
   restaurant, SaaS, real estate, fitness, company/custom) + manual themes,
   custom colors, fonts, layouts, and live content/image/section editing.
   ========================================================================== */

window.BriefBuilder = (function () {
  const THEMES = {
    modern_blue: {
      name: "Modern Blue",
      bg: "#f8fafc",
      surface: "#ffffff",
      text: "#0f172a",
      muted: "#475569",
      primary: "#2563eb",
      primaryHover: "#1d4ed8",
      accentSoft: "#eff6ff",
      border: "#e2e8f0"
    },
    clean_minimal: {
      name: "Clean Minimal",
      bg: "#ffffff",
      surface: "#f9fafb",
      text: "#111827",
      muted: "#6b7280",
      primary: "#111827",
      primaryHover: "#374151",
      accentSoft: "#f3f4f6",
      border: "#e5e7eb"
    },
    bold_dark: {
      name: "Bold Dark",
      bg: "#0b1120",
      surface: "#111827",
      text: "#f8fafc",
      muted: "#94a3b8",
      primary: "#38bdf8",
      primaryHover: "#0ea5e9",
      accentSoft: "rgba(56, 189, 248, 0.14)",
      border: "#1e293b"
    },
    fresh_emerald: {
      name: "Fresh Emerald",
      bg: "#f7fee7",
      surface: "#ffffff",
      text: "#14532d",
      muted: "#3f6212",
      primary: "#16a34a",
      primaryHover: "#15803d",
      accentSoft: "#ecfdf5",
      border: "#bbf7d0"
    },
    warm_editorial: {
      name: "Warm Editorial",
      bg: "#fffbf5",
      surface: "#ffffff",
      text: "#292524",
      muted: "#78716c",
      primary: "#d97706",
      primaryHover: "#b45309",
      accentSoft: "#fef3c7",
      border: "#fde68a"
    }
  };

  const FONTS = {
    Inter: '"Inter", system-ui, -apple-system, sans-serif',
    Poppins: '"Poppins", "Inter", system-ui, sans-serif',
    "Playfair Display": '"Playfair Display", Georgia, serif',
    "Space Grotesk": '"Space Grotesk", "Inter", system-ui, sans-serif'
  };

  const DOMAIN_BLUEPRINTS = {
    hospital: {
      heroBadge: "24/7 Patient-First Healthcare",
      ctaText: "Book Appointment",
      heroImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
      items: [
        {
          title: "24/7 Emergency & Trauma Care",
          price: "Emergency",
          desc: "Rapid-response triage, diagnostics, and specialist care around the clock.",
          image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Outpatient & Specialist Clinics",
          price: "30 mins",
          desc: "Cardiology, pediatrics, dental, and general consultations with zero wait.",
          image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Digital Diagnostics & Lab",
          price: "Same-Day",
          desc: "Automated pathology, imaging, and online report delivery for patients.",
          image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=80"
        }
      ]
    },
    education: {
      heroBadge: "Modern Learning & Skill Mastery",
      ctaText: "Explore Courses",
      heroImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
      items: [
        {
          title: "Live Cohort Programs",
          price: "12 Weeks",
          desc: "Interactive mentor-led sessions with hands-on capstone projects.",
          image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Self-Paced Video Library",
          price: "Lifetime Access",
          desc: "Structured lessons, quizzes, and downloadable study guides.",
          image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "1-on-1 Career Mentorship",
          price: "Certification",
          desc: "Portfolio reviews, mock interviews, and placement assistance.",
          image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80"
        }
      ]
    },
    ecommerce: {
      heroBadge: "Curated Quality • Fast Shipping",
      ctaText: "Shop Now",
      heroImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80",
      items: [
        {
          title: "Signature Everyday Tote",
          price: "₹1,499",
          desc: "Handcrafted canvas tote with reinforced stitching and inner pocket.",
          image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Minimalist Ceramic Mug",
          price: "₹699",
          desc: "Matte-finish stoneware mug crafted for daily coffee rituals.",
          image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Organic Cotton Hoodie",
          price: "₹2,299",
          desc: "Soft breathable fleece in a relaxed, all-season modern fit.",
          image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80"
        }
      ]
    },
    restaurant: {
      heroBadge: "Freshly Prepared Every Day",
      ctaText: "Reserve a Table",
      heroImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
      items: [
        {
          title: "Artisan Wood-Fired Pizza",
          price: "₹499",
          desc: "Slow-fermented crust topped with fresh basil and mozzarella.",
          image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Chef's Signature Bowl",
          price: "₹429",
          desc: "Seasonal roasted vegetables, grains, and house herb dressing.",
          image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Evening Bistro Dining",
          price: "Table Booking",
          desc: "Warm ambiance for family dinners, dates, and private events.",
          image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=80"
        }
      ]
    },
    saas: {
      heroBadge: "Built for High-Velocity Teams",
      ctaText: "Start Free Trial",
      heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      items: [
        {
          title: "Automated Workflows",
          price: "Real-Time",
          desc: "Eliminate manual handoffs and keep every stakeholder synchronized.",
          image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Executive Analytics",
          price: "Live Insights",
          desc: "Track KPIs, conversions, and bottlenecks in one unified view.",
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Developer-First API",
          price: "Enterprise",
          desc: "Role-based access, webhooks, and SDKs ready for scale.",
          image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=80"
        }
      ]
    },
    portfolio: {
      heroBadge: "Design & Engineering Studio",
      ctaText: "View Work",
      heroImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80",
      items: [
        {
          title: "FinTech Mobile Redesign",
          price: "Case Study",
          desc: "Simplified onboarding flow, boosting user activation by 34%.",
          image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "B2B Analytics Dashboard",
          price: "Web App",
          desc: "Designed a modular reporting interface for 12k+ daily users.",
          image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Brand & Launch Website",
          price: "Identity",
          desc: "Complete visual system and responsive marketing experience.",
          image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=700&q=80"
        }
      ]
    },
    business: {
      heroBadge: "Trusted Partner for Growth",
      ctaText: "Get Started",
      heroImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
      items: [
        {
          title: "Strategy & Consulting",
          price: "Phase 01",
          desc: "Clear roadmap aligned with your business goals and timeline.",
          image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Custom Execution",
          price: "Phase 02",
          desc: "Clean, reliable delivery built for performance and usability.",
          image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Dedicated Support",
          price: "Phase 03",
          desc: "Ongoing optimization and support as your organization grows.",
          image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=700&q=80"
        }
      ]
    }
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function detectDomain(text) {
    const raw = (text || "").toLowerCase();
    if (/hospital|clinic|dental|doctor|medical|health|patient|pharma/.test(raw)) return "hospital";
    if (/education|school|college|university|academy|course|tutor|edtech|learning|bootcamp/.test(raw)) return "education";
    if (/e-commerce|ecommerce|store|shop|cart|razorpay|stripe|product|boutique|fashion/.test(raw)) return "ecommerce";
    if (/restaurant|cafe|bakery|food|menu|bistro|dining|pizza|coffee/.test(raw)) return "restaurant";
    if (/saas|dashboard|software|platform|startup|analytics|ai tool/.test(raw)) return "saas";
    if (/portfolio|freelance|personal|designer|developer|photographer|studio|agency/.test(raw)) return "portfolio";
    return "business";
  }

  function isDarkHex(hex) {
    const clean = String(hex || "").replace("#", "");
    if (clean.length !== 6) return false;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance < 0.45;
  }

  function resolveThemeColors(cfg) {
    const preset = THEMES[cfg.theme] || THEMES.modern_blue;
    const bg = cfg.bgColor || preset.bg;
    const dark = isDarkHex(bg);
    const primary = cfg.primaryColor || preset.primary;
    const text = cfg.textColor || preset.text;
    const surface = cfg.surfaceColor || (dark ? "#111827" : bg === "#ffffff" ? "#f9fafb" : "#ffffff");
    const muted = dark ? "#94a3b8" : "#475569";
    const border = dark ? "#1e293b" : "#e2e8f0";
    const accentSoft = dark ? "rgba(255,255,255,0.08)" : preset.accentSoft;

    return {
      name: preset.name,
      bg,
      surface,
      text,
      muted,
      primary,
      primaryHover: primary,
      accentSoft,
      border
    };
  }

  function inferDefaultsFromBrief(briefData, title) {
    const raw = briefData?.originalRequest || "";
    const type = detectDomain(raw);

    let theme = "modern_blue";
    if (/dark mode|dark theme/.test(raw.toLowerCase())) theme = "bold_dark";
    else if (/clean|minimal/.test(raw.toLowerCase())) theme = "clean_minimal";
    else if (type === "hospital") theme = "fresh_emerald";
    else if (type === "restaurant") theme = "warm_editorial";

    const preset = THEMES[theme];
    const pages = ["home", "about", "services", "contact"];
    if (/pricing|plan/.test(raw.toLowerCase()) || type === "saas" || type === "education") {
      pages.push("pricing");
    }

    const features = ["contact_form", "testimonials"];
    if (/booking|appointment|table|reserve/.test(raw.toLowerCase()) || type === "hospital" || type === "restaurant") {
      features.push("booking_widget");
    }
    if (/cart|razorpay|stripe|store|shop/.test(raw.toLowerCase()) || type === "ecommerce") {
      features.push("cart_widget");
    }
    if (type === "saas" || type === "education" || type === "hospital") {
      features.push("faq");
    }

    const defaultName =
      title && title !== "Untitled Project Brief"
        ? title.replace(/\s*Request$/i, "")
        : type === "hospital"
        ? "CarePlus Medical Center"
        : type === "education"
        ? "Horizon Learning Academy"
        : type === "ecommerce"
        ? "Craft & Co. Store"
        : type === "restaurant"
        ? "Saffron Bistro"
        : type === "saas"
        ? "PulseFlow Cloud"
        : type === "portfolio"
        ? "Aarav Design Studio"
        : "Apex Solutions";

    const bp = DOMAIN_BLUEPRINTS[type] || DOMAIN_BLUEPRINTS.business;

    return {
      prompt: raw || `Build a ${type} website for ${defaultName}`,
      siteName: defaultName,
      tagline:
        raw && raw.length > 15 && !/quickly|asap|modern website/i.test(raw)
          ? raw.slice(0, 110)
          : `${bp.heroBadge} — tailored solutions built for your audience.`,
      type,
      theme,
      primaryColor: preset.primary,
      bgColor: preset.bg,
      textColor: preset.text,
      font: "Inter",
      layout: "centered",
      pages,
      features,
      email: "hello@example.com",
      location: "Pune, India"
    };
  }

  function buildSiteModel(cfg, aiContent) {
    const prompt = cfg.prompt || "";
    const detected = cfg.type && cfg.type !== "auto" ? cfg.type : detectDomain(prompt + " " + (cfg.siteName || ""));
    const bp = DOMAIN_BLUEPRINTS[detected] || DOMAIN_BLUEPRINTS.business;
    const themeColors = resolveThemeColors(cfg);

    const items =
      Array.isArray(aiContent?.items) && aiContent.items.length
        ? aiContent.items.map((it, idx) => ({
            title: it.title || bp.items[idx % bp.items.length].title,
            price: it.price || bp.items[idx % bp.items.length].price,
            desc: it.desc || bp.items[idx % bp.items.length].desc,
            image: bp.items[idx % bp.items.length].image
          }))
        : bp.items.map((it) => ({ ...it }));

    const testimonials =
      Array.isArray(aiContent?.testimonials) && aiContent.testimonials.length
        ? aiContent.testimonials
        : [
            {
              quote: "Super smooth experience from day one. Everything was delivered on time and beyond expectations.",
              author: "Ananya S., Client"
            },
            {
              quote: "Clear communication, responsive design, and measurable results. Highly recommended.",
              author: "Rohan M., Partner"
            }
          ];

    const faqs =
      Array.isArray(aiContent?.faqs) && aiContent.faqs.length
        ? aiContent.faqs
        : [
            {
              q: "How quickly can we get started?",
              a: "We can kick off within 24–48 hours once your goals and requirements are confirmed."
            },
            {
              q: "Is this mobile-friendly?",
              a: "Yes, every page and section adapts seamlessly to phones, tablets, and desktops."
            },
            {
              q: "How do I reach support or book a consultation?",
              a: `Simply use the form below or email ${cfg.email || "hello@example.com"} anytime.`
            }
          ];

    return {
      type: detected,
      siteName: aiContent?.siteName || cfg.siteName || "My Website",
      tagline: aiContent?.tagline || cfg.tagline || bp.heroBadge,
      heroBadge: aiContent?.heroBadge || bp.heroBadge,
      ctaText: aiContent?.ctaText || bp.ctaText,
      heroImage: bp.heroImage,
      aboutText:
        aiContent?.aboutText ||
        "We focus on delivering dependable outcomes with transparent communication, clean execution, and attention to every detail.",
      items,
      testimonials,
      faqs,
      email: cfg.email || "hello@example.com",
      location: cfg.location || "Pune, India",
      pages: [...(cfg.pages || ["home", "about", "services", "contact"])],
      features: [...(cfg.features || ["contact_form", "testimonials"])],
      themeColors,
      font: cfg.font || "Inter",
      layout: cfg.layout || "centered"
    };
  }

  function renderFromModel(model) {
    const t = model.themeColors;
    const siteName = esc(model.siteName);
    const tagline = esc(model.tagline);
    const email = esc(model.email);
    const location = esc(model.location);
    const pages = new Set(model.pages || []);
    const features = new Set(model.features || []);
    const isEcom = model.type === "ecommerce" || features.has("cart_widget");
    const fontStack = FONTS[model.font] || FONTS.Inter;
    const layout = model.layout || "centered";

    const fallbackSvg =
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="380" viewBox="0 0 600 380"><rect width="600" height="380" fill="${t.accentSoft}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="${t.primary}">${siteName}</text></svg>`
      );

    const navLinksHtml = [
      pages.has("home") ? `<a href="#home">Home</a>` : "",
      pages.has("about") ? `<a href="#about">About</a>` : "",
      pages.has("services")
        ? `<a href="#services">${model.type === "ecommerce" ? "Shop" : model.type === "portfolio" ? "Work" : model.type === "restaurant" ? "Menu" : model.type === "education" ? "Courses" : "Services"}</a>`
        : "",
      pages.has("pricing") ? `<a href="#pricing">Pricing</a>` : "",
      pages.has("contact") ? `<a href="#contact">Contact</a>` : ""
    ]
      .filter(Boolean)
      .join("\n        ");

    const cartBtnHtml = isEcom
      ? `<button class="btn btn-outline btn-sm" id="cartToggleBtn" aria-label="Open Cart">🛒 Cart (<span id="cartCount">0</span>)</button>`
      : "";

    const servicesSection = pages.has("services")
      ? `
  <section id="services" class="section">
    <div class="container">
      <div class="section-head">
        <h2>${model.type === "ecommerce" ? "Featured Products" : model.type === "portfolio" ? "Selected Work" : model.type === "restaurant" ? "Signature Menu" : model.type === "education" ? "Programs & Courses" : "Our Offerings"}</h2>
        <p>Designed around quality, clarity, and real-world results.</p>
      </div>
      <div class="grid-3">
        ${model.items
          .map(
            (item) => `
        <div class="card">
          <img class="card-img" src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackSvg}';" />
          <div class="card-badge">${esc(item.price)}</div>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.desc)}</p>
          ${
            isEcom
              ? `<button class="btn btn-primary btn-sm add-cart-btn" data-item="${esc(item.title)}" data-price="${esc(item.price)}" data-image="${esc(item.image)}">Add to Cart</button>`
              : `<a href="#contact" class="card-link">Learn more →</a>`
          }
        </div>`
          )
          .join("")}
      </div>
    </div>
  </section>`
      : "";

    const aboutSection = pages.has("about")
      ? `
  <section id="about" class="section section-alt">
    <div class="container about-grid">
      <div>
        <h2>About ${siteName}</h2>
        <p>${tagline}</p>
        <p>${esc(model.aboutText)}</p>
      </div>
      <div class="stats-box">
        <div class="stat"><strong>100%</strong><span>Client Focus</span></div>
        <div class="stat"><strong>24h</strong><span>Response Time</span></div>
        <div class="stat"><strong>5.0★</strong><span>Satisfaction</span></div>
      </div>
    </div>
  </section>`
      : "";

    const pricingSection = pages.has("pricing")
      ? `
  <section id="pricing" class="section">
    <div class="container">
      <div class="section-head">
        <h2>Simple, Transparent Pricing</h2>
        <p>Choose the plan that fits your stage.</p>
      </div>
      <div class="grid-3">
        <div class="card">
          <h3>Starter</h3>
          <div class="price-tag">₹4,999</div>
          <p>Essential setup for individuals and early projects.</p>
          <a href="#contact" class="btn btn-outline">Get Started</a>
        </div>
        <div class="card card-featured">
          <h3>Growth</h3>
          <div class="price-tag">₹12,999</div>
          <p>Everything growing teams need to launch and scale.</p>
          <a href="#contact" class="btn btn-primary">Choose Growth</a>
        </div>
        <div class="card">
          <h3>Custom</h3>
          <div class="price-tag">Let's Talk</div>
          <p>Tailored scope, dedicated support, and custom integrations.</p>
          <a href="#contact" class="btn btn-outline">Contact Us</a>
        </div>
      </div>
    </div>
  </section>`
      : "";

    const testimonialsSection = features.has("testimonials")
      ? `
  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <h2>What People Say</h2>
      </div>
      <div class="grid-2">
        ${model.testimonials
          .map(
            (tm) => `
        <blockquote class="card quote-card">
          <p>“${esc(tm.quote)}”</p>
          <footer>— ${esc(tm.author)}</footer>
        </blockquote>`
          )
          .join("")}
      </div>
    </div>
  </section>`
      : "";

    const faqSection = features.has("faq")
      ? `
  <section class="section">
    <div class="container" style="max-width: 760px;">
      <div class="section-head">
        <h2>Frequently Asked Questions</h2>
      </div>
      <div class="faq-list">
        ${model.faqs
          .map(
            (fq) => `
        <div class="faq-item">
          <button class="faq-q">${esc(fq.q)}</button>
          <div class="faq-a">${esc(fq.a)}</div>
        </div>`
          )
          .join("")}
      </div>
    </div>
  </section>`
      : "";

    const bookingWidget = features.has("booking_widget")
      ? `
        <div class="card" style="margin-bottom: 18px;">
          <h3>${model.type === "restaurant" ? "Reserve a Table" : "Book an Appointment"}</h3>
          <form id="bookingForm" class="form-grid">
            <input type="text" placeholder="Your Name" required />
            <input type="date" required />
            <select required>
              <option value="">Select Time Slot</option>
              <option>10:00 AM</option>
              <option>01:00 PM</option>
              <option>05:30 PM</option>
            </select>
            <button type="submit" class="btn btn-primary">Confirm Booking</button>
          </form>
        </div>`
      : "";

    const contactSection =
      pages.has("contact") || features.has("contact_form") || features.has("booking_widget")
        ? `
  <section id="contact" class="section">
    <div class="container" style="max-width: 720px;">
      <div class="section-head">
        <h2>Get in Touch</h2>
        <p>Reach us at ${email} • ${location}</p>
      </div>
      ${bookingWidget}
      ${
        features.has("contact_form")
          ? `
      <form id="contactForm" class="card form-grid">
        <input type="text" placeholder="Your Full Name" required />
        <input type="email" placeholder="Email Address" required />
        <textarea rows="4" placeholder="Tell us what you need..." required></textarea>
        <button type="submit" class="btn btn-primary">Send Message</button>
      </form>`
          : ""
      }
    </div>
  </section>`
        : "";

    const heroMarkup =
      layout === "split"
        ? `
    <section id="home" class="hero hero-split">
      <div class="container hero-split-grid">
        <div style="text-align: left;">
          <span class="card-badge">${esc(model.heroBadge)}</span>
          <h1>${siteName}</h1>
          <p style="margin-left: 0;">${tagline}</p>
          <div class="hero-actions" style="justify-content: flex-start;">
            <a href="#${pages.has("services") ? "services" : "contact"}" class="btn btn-primary">${esc(model.ctaText)}</a>
            ${pages.has("about") ? `<a href="#about" class="btn btn-outline">Learn More</a>` : ""}
          </div>
        </div>
        <img class="hero-banner-img" style="margin-top:0;" src="${esc(model.heroImage)}" alt="${siteName}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackSvg}';" />
      </div>
    </section>`
        : `
    <section id="home" class="hero ${layout === "editorial" ? "hero-editorial" : ""}">
      <div class="container">
        <span class="card-badge">${esc(model.heroBadge)}</span>
        <h1>${siteName}</h1>
        <p>${tagline}</p>
        <div class="hero-actions">
          <a href="#${pages.has("services") ? "services" : "contact"}" class="btn btn-primary">${esc(model.ctaText)}</a>
          ${pages.has("about") ? `<a href="#about" class="btn btn-outline">Learn More</a>` : ""}
        </div>
        <img class="hero-banner-img" src="${esc(model.heroImage)}" alt="${siteName}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackSvg}';" />
      </div>
    </section>`;

    const googleFontLink =
      model.font !== "Inter"
        ? `<link href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(model.font)}:wght@400;600;700;800&display=swap" rel="stylesheet" />`
        : `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />`;

    const cssContent = `/* Generated by BriefReady Universal Website Builder */
:root {
  --bg: ${t.bg};
  --surface: ${t.surface};
  --text: ${t.text};
  --muted: ${t.muted};
  --primary: ${t.primary};
  --primary-hover: ${t.primaryHover};
  --accent-soft: ${t.accentSoft};
  --border: ${t.border};
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  font-family: ${fontStack};
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
}
a { color: inherit; text-decoration: none; }
.container { max-width: 1120px; margin: 0 auto; padding: 0 22px; }

.header {
  position: sticky; top: 0; z-index: 20;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}
.nav {
  display: flex; align-items: center; justify-content: space-between;
  height: 66px; gap: 16px;
}
.logo { font-weight: 800; font-size: 1.15rem; letter-spacing: -0.02em; }
.nav-links { display: flex; align-items: center; gap: 22px; font-size: 0.92rem; color: var(--muted); font-weight: 500; }
.nav-links a:hover { color: var(--primary); }
.menu-btn { display: none; background: transparent; border: 1px solid var(--border); color: var(--text); border-radius: 6px; padding: 6px 10px; cursor: pointer; }

.btn {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 11px 20px; border-radius: 8px; font-weight: 600; font-size: 0.92rem;
  border: 1px solid transparent; cursor: pointer; transition: 160ms ease;
}
.btn-sm { padding: 7px 14px; font-size: 0.84rem; }
.btn-primary { background: var(--primary); color: #ffffff; }
.btn-primary:hover { filter: brightness(0.92); }
.btn-outline { background: transparent; border-color: var(--border); color: var(--text); }
.btn-outline:hover { border-color: var(--primary); color: var(--primary); }

.hero { padding: 68px 0 60px; text-align: center; }
.hero-editorial h1 { font-size: clamp(2.4rem, 5vw, 3.6rem); letter-spacing: -0.04em; }
.hero-split-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; align-items: center; }
.hero h1 { font-size: clamp(2rem, 4vw, 3.1rem); line-height: 1.15; margin: 0 0 14px; letter-spacing: -0.03em; }
.hero p { max-width: 600px; margin: 0 auto 26px; color: var(--muted); font-size: 1.06rem; }
.hero-actions { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
.hero-banner-img {
  display: block; width: 100%; max-width: 860px; max-height: 360px;
  margin: 34px auto 0; border-radius: 14px; object-fit: cover;
  border: 1px solid var(--border); box-shadow: 0 12px 30px rgba(0,0,0,0.08);
}

.section { padding: 64px 0; }
.section-alt { background: var(--surface); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
.section-head { text-align: center; max-width: 600px; margin: 0 auto 38px; }
.section-head h2 { margin: 0 0 8px; font-size: 1.75rem; }
.section-head p { margin: 0; color: var(--muted); }

.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }

.card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 12px; padding: 24px;
}
.card-img {
  display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover;
  border-radius: 8px; margin-bottom: 14px; background: var(--accent-soft);
}
.card-featured { border-color: var(--primary); box-shadow: 0 8px 24px rgba(0,0,0,0.06); }
.card-badge {
  display: inline-block; font-size: 0.78rem; font-weight: 700;
  padding: 4px 10px; border-radius: 999px;
  background: var(--accent-soft); color: var(--primary); margin-bottom: 12px;
}
.card h3 { margin: 0 0 8px; font-size: 1.1rem; }
.card p { margin: 0 0 16px; color: var(--muted); font-size: 0.92rem; }
.card-link { color: var(--primary); font-weight: 600; font-size: 0.9rem; }
.price-tag { font-size: 1.7rem; font-weight: 800; margin: 8px 0 12px; }

.about-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 32px; align-items: center; }
.stats-box { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.stat { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 16px; text-align: center; }
.stat strong { display: block; font-size: 1.35rem; color: var(--primary); }
.stat span { font-size: 0.78rem; color: var(--muted); }

.quote-card { margin: 0; }
.quote-card footer { font-size: 0.84rem; font-weight: 600; color: var(--text); }

.faq-list { display: flex; flex-direction: column; gap: 10px; }
.faq-item { border: 1px solid var(--border); border-radius: 10px; background: var(--surface); overflow: hidden; }
.faq-q { width: 100%; text-align: left; padding: 16px; background: transparent; border: none; color: var(--text); font-weight: 600; font-size: 0.95rem; cursor: pointer; }
.faq-a { display: none; padding: 0 16px 16px; color: var(--muted); font-size: 0.9rem; }
.faq-item.open .faq-a { display: block; }

.form-grid { display: grid; gap: 12px; }
.form-grid input, .form-grid textarea, .form-grid select {
  width: 100%; padding: 11px 14px; border-radius: 8px;
  border: 1px solid var(--border); background: var(--bg); color: var(--text); font-family: inherit;
}

.footer { padding: 32px 0; border-top: 1px solid var(--border); text-align: center; color: var(--muted); font-size: 0.86rem; }

.toast {
  position: fixed; bottom: 20px; right: 20px; background: var(--primary); color: #fff;
  padding: 12px 18px; border-radius: 8px; font-weight: 600; font-size: 0.88rem;
  opacity: 0; transform: translateY(12px); transition: 200ms ease; pointer-events: none; z-index: 60;
}
.toast.show { opacity: 1; transform: translateY(0); }

.cart-backdrop {
  position: fixed; inset: 0; background: rgba(15, 23, 42, 0.5);
  display: none; z-index: 45;
}
.cart-backdrop.open { display: block; }
.cart-drawer {
  position: fixed; top: 0; right: -420px; width: 100%; max-width: 400px; height: 100vh;
  background: var(--surface); border-left: 1px solid var(--border); z-index: 50;
  display: flex; flex-direction: column; transition: right 220ms ease;
  box-shadow: -8px 0 30px rgba(0, 0, 0, 0.12);
}
.cart-drawer.open { right: 0; }
.cart-drawer-head {
  padding: 16px 18px; border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
}
.cart-drawer-head h3 { margin: 0; font-size: 1.05rem; }
.cart-items {
  flex: 1; overflow-y: auto; padding: 14px 18px;
  display: flex; flex-direction: column; gap: 12px;
}
.cart-item-row {
  display: flex; gap: 12px; align-items: center;
  padding: 10px; border: 1px solid var(--border); border-radius: 10px; background: var(--bg);
}
.cart-item-img {
  width: 58px; height: 58px; border-radius: 8px; object-fit: cover; flex-shrink: 0;
}
.cart-item-info { flex: 1; min-width: 0; }
.cart-item-info strong { display: block; font-size: 0.9rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cart-item-info span { font-size: 0.82rem; color: var(--muted); }
.cart-qty-controls { display: flex; align-items: center; gap: 6px; margin-top: 6px; }
.cart-qty-btn {
  width: 26px; height: 26px; border-radius: 6px; border: 1px solid var(--border);
  background: var(--surface); color: var(--text); font-weight: 700; cursor: pointer;
}
.cart-remove-btn {
  border: none; background: transparent; color: #dc2626; font-size: 0.78rem; font-weight: 600; cursor: pointer;
}
.cart-drawer-foot {
  padding: 16px 18px; border-top: 1px solid var(--border); background: var(--surface);
}
.cart-total-row {
  display: flex; justify-content: space-between; align-items: center;
  font-size: 1.05rem; font-weight: 800; margin-bottom: 12px;
}

@media (max-width: 820px) {
  .grid-3, .grid-2, .about-grid, .hero-split-grid { grid-template-columns: 1fr; }
  .nav-links { display: none; position: absolute; top: 66px; left: 0; right: 0; background: var(--surface); flex-direction: column; padding: 16px; border-bottom: 1px solid var(--border); }
  .nav-links.open { display: flex; }
  .menu-btn { display: inline-block; }
}
`;

    const jsContent = `/* Generated by BriefReady Universal Website Builder */
(function () {
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));
  }

  const toast = document.getElementById("toast");
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
  }

  const CART_KEY = "briefready_ecom_cart_" + (location.pathname || "site").replace(/[^a-z0-9]/gi, "_");
  let cart = [];
  try {
    const saved = localStorage.getItem(CART_KEY);
    if (saved) cart = JSON.parse(saved) || [];
  } catch (e) {
    cart = [];
  }

  function parsePrice(priceStr) {
    const num = Number(String(priceStr || "0").replace(/[^0-9.]/g, ""));
    return isNaN(num) ? 0 : num;
  }

  function formatMoney(num) {
    return "₹" + Number(num || 0).toLocaleString("en-IN");
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {}
    if (location.protocol.startsWith("http")) {
      fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cartKey: CART_KEY, items: cart })
      }).catch(() => {});
    }
  }

  const cartSpan = document.getElementById("cartCount");
  const cartToggleBtn = document.getElementById("cartToggleBtn");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartCloseBtn = document.getElementById("cartCloseBtn");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotalEl = document.getElementById("cartTotalAmount");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");

  function openCart() {
    if (cartDrawer) cartDrawer.classList.add("open");
    if (cartBackdrop) cartBackdrop.classList.add("open");
  }

  function closeCart() {
    if (cartDrawer) cartDrawer.classList.remove("open");
    if (cartBackdrop) cartBackdrop.classList.remove("open");
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalAmt = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    if (cartSpan) cartSpan.textContent = totalQty;
    if (cartTotalEl) cartTotalEl.textContent = formatMoney(totalAmt);
    if (!cartItemsList) return;

    if (cart.length === 0) {
      cartItemsList.innerHTML = '<p style="color:var(--muted); font-size:0.9rem;">Your cart is empty. Add products to get started.</p>';
      return;
    }

    cartItemsList.innerHTML = cart
      .map(
        (item, idx) =>
          '<div class="cart-item-row">' +
          '<img class="cart-item-img" src="' + item.image + '" alt="' + item.name.replace(/"/g, "&quot;") + '" />' +
          '<div class="cart-item-info">' +
          "<strong>" + item.name + "</strong>" +
          "<span>" + formatMoney(item.unitPrice) + " × " + item.qty + " = " + formatMoney(item.unitPrice * item.qty) + "</span>" +
          '<div class="cart-qty-controls">' +
          '<button type="button" class="cart-qty-btn" data-act="dec" data-idx="' + idx + '">-</button>' +
          "<span>" + item.qty + "</span>" +
          '<button type="button" class="cart-qty-btn" data-act="inc" data-idx="' + idx + '">+</button>' +
          '<button type="button" class="cart-remove-btn" data-act="rem" data-idx="' + idx + '">Remove</button>' +
          "</div>" +
          "</div>" +
          "</div>"
      )
      .join("");
  }

  if (cartItemsList) {
    cartItemsList.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-act]");
      if (!btn) return;
      const idx = Number(btn.dataset.idx);
      const act = btn.dataset.act;
      if (!cart[idx]) return;
      if (act === "inc") cart[idx].qty += 1;
      else if (act === "dec") {
        cart[idx].qty -= 1;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
      } else if (act === "rem") {
        cart.splice(idx, 1);
      }
      saveCart();
      renderCart();
    });
  }

  if (cartToggleBtn) cartToggleBtn.addEventListener("click", openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCart);
  if (cartBackdrop) cartBackdrop.addEventListener("click", closeCart);
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart = [];
      saveCart();
      renderCart();
      showToast("Cart cleared.");
    });
  }
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) {
        showToast("Your cart is empty.");
        return;
      }
      const total = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
      cart = [];
      saveCart();
      renderCart();
      closeCart();
      showToast("Order placed! Total: " + formatMoney(total));
    });
  }

  document.querySelectorAll(".add-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.item || "Product";
      const unitPrice = parsePrice(btn.dataset.price);
      const image = btn.dataset.image || "";
      const existing = cart.find((c) => c.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, unitPrice, image, qty: 1 });
      }
      saveCart();
      renderCart();
      showToast("Your product has been added to cart");
    });
  });

  renderCart();
  if (location.protocol.startsWith("http")) {
    fetch("/api/cart?cartKey=" + encodeURIComponent(CART_KEY))
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && Array.isArray(d.items) && d.items.length > 0 && cart.length === 0) {
          cart = d.items;
          renderCart();
        }
      })
      .catch(() => {});
  }

  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"));
  });

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactForm.reset();
      showToast("Thank you! Your message has been received.");
    });
  }

  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      bookingForm.reset();
      showToast("Booking request confirmed!");
    });
  }
})();
`;

    const bodyHtml = `
  <header class="header">
    <div class="container nav">
      <a href="#home" class="logo">${siteName}</a>
      <nav class="nav-links" id="navLinks">
        ${navLinksHtml}
      </nav>
      <div style="display:flex; align-items:center; gap:10px;">
        ${cartBtnHtml}
        <button class="menu-btn" id="menuBtn" aria-label="Menu">☰</button>
      </div>
    </div>
  </header>

  <main>
    ${heroMarkup}
    ${servicesSection}
    ${aboutSection}
    ${pricingSection}
    ${testimonialsSection}
    ${faqSection}
    ${contactSection}
  </main>

  <footer class="footer">
    <div class="container">
      © ${new Date().getFullYear()} ${siteName} • ${location} • ${email}
    </div>
  </footer>

  <div class="toast" id="toast"></div>
  ${
    isEcom
      ? `
  <div class="cart-backdrop" id="cartBackdrop"></div>
  <aside class="cart-drawer" id="cartDrawer" aria-label="Shopping Cart">
    <div class="cart-drawer-head">
      <h3>🛒 Your Cart</h3>
      <button type="button" class="btn btn-outline btn-sm" id="cartCloseBtn" aria-label="Close Cart">✕</button>
    </div>
    <div class="cart-items" id="cartItemsList"></div>
    <div class="cart-drawer-foot">
      <div class="cart-total-row">
        <span>Total Amount</span>
        <span id="cartTotalAmount">₹0</span>
      </div>
      <div style="display:flex; gap:8px;">
        <button type="button" class="btn btn-outline btn-sm" id="clearCartBtn" style="flex:1;">Clear</button>
        <button type="button" class="btn btn-primary btn-sm" id="checkoutBtn" style="flex:2;">Checkout</button>
      </div>
    </div>
  </aside>`
      : ""
  }
`;

    const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${siteName}</title>
  ${googleFontLink}
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
${bodyHtml}
  <script src="script.js"></script>
</body>
</html>
`;

    const previewHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${siteName}</title>
  ${googleFontLink}
  <style>${cssContent}</style>
</head>
<body>
${bodyHtml}
  <script>${jsContent}</script>
</body>
</html>
`;

    const readmeTxt = `${model.siteName}
========================================
Generated with BriefReady Universal Website Builder.

How to open your website:
1. Extract (unzip) this folder.
2. Double-click "index.html" to open it in any web browser.

Included files:
- index.html (Website structure & content)
- styles.css (Responsive layout & custom theme)
- script.js  (Interactive navigation, forms, and widgets)
`;

    return {
      siteModel: model,
      files: [
        { name: "index.html", content: indexHtml },
        { name: "styles.css", content: cssContent },
        { name: "script.js", content: jsContent },
        { name: "README.txt", content: readmeTxt }
      ],
      previewHtml
    };
  }

  function generateWebsite(cfg, aiContent) {
    const model = buildSiteModel(cfg, aiContent);
    return renderFromModel(model);
  }

  return {
    THEMES,
    FONTS,
    detectDomain,
    resolveThemeColors,
    inferDefaultsFromBrief,
    buildSiteModel,
    renderFromModel,
    generateWebsite
  };
})();
