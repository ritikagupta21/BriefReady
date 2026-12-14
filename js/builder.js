/* ==========================================================================
   BriefReady — No-Code Website Builder Engine
   Uses analyzed brief findings + beginner-friendly user answers to generate
   a complete, responsive, multi-file website (HTML, CSS, JS) + live preview.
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
      accentSoft: "rgba(56, 189, 248, 0.12)",
      border: "#1e293b"
    },
    fresh_emerald: {
      name: "Fresh Emerald",
      bg: "#f7fee7",
      surface: "#ffffff",
      text: "#14532d",
      muted: "#4d7c0f",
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

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function inferDefaultsFromBrief(briefData, title) {
    const raw = (briefData?.originalRequest || "").toLowerCase();
    let type = "business";
    if (/e-commerce|ecommerce|store|shop|cart|razorpay|stripe/.test(raw)) type = "ecommerce";
    else if (/restaurant|cafe|bakery|food|menu|bistro|dining/.test(raw)) type = "restaurant";
    else if (/clinic|dental|doctor|booking|appointment/.test(raw)) type = "clinic";
    else if (/saas|dashboard|app|platform|startup/.test(raw)) type = "saas";
    else if (/portfolio|freelance|personal|designer|developer/.test(raw)) type = "portfolio";

    let theme = "modern_blue";
    if (/dark mode/.test(raw)) theme = "bold_dark";
    else if (/clean|minimal/.test(raw)) theme = "clean_minimal";

    const pages = ["home", "about", "services", "contact"];
    if (/pricing/.test(raw) || type === "saas") pages.push("pricing");

    const features = ["contact_form", "testimonials"];
    if (/booking|appointment/.test(raw) || type === "clinic") features.push("booking_widget");
    if (/cart|razorpay|stripe|store|shop/.test(raw) || type === "ecommerce") features.push("cart_widget");
    if (type === "saas") features.push("faq");

    return {
      siteName: title && title !== "Untitled Project Brief" ? title.replace(/\s*Request$/i, "") : "Nova Studio",
      tagline:
        type === "ecommerce"
          ? "Curated products delivered straight to your door."
          : type === "clinic"
          ? "Compassionate care and easy online appointment booking."
          : type === "saas"
          ? "The smarter way for modern teams to ship faster."
          : type === "portfolio"
          ? "Designing and building thoughtful digital experiences."
          : "Reliable solutions tailored to help your business grow.",
      type,
      theme,
      pages,
      features,
      email: "hello@example.com",
      location: "Pune, India"
    };
  }

  function getHeroImageByType(type) {
    const map = {
      ecommerce: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80",
      clinic: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
      saas: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      portfolio: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80",
      restaurant: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
      business: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
    };
    return map[type] || map.business;
  }

  function getCatalogByType(type) {
    if (type === "ecommerce") {
      return [
        {
          title: "Signature Everyday Tote",
          price: "₹1,499",
          desc: "Handcrafted canvas tote with reinforced stitching.",
          image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Minimalist Ceramic Mug",
          price: "₹699",
          desc: "Matte-finish stoneware mug for daily coffee rituals.",
          image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Organic Cotton Hoodie",
          price: "₹2,299",
          desc: "Soft breathable fleece in a relaxed modern fit.",
          image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80"
        }
      ];
    }
    if (type === "restaurant") {
      return [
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
          title: "Warm Bistro Dining",
          price: "Table Booking",
          desc: "Cozy evening seating for family dinners and celebrations.",
          image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=80"
        }
      ];
    }
    if (type === "clinic") {
      return [
        {
          title: "General Consultation",
          price: "30 mins",
          desc: "Comprehensive checkup and personalized care plan.",
          image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Preventive Care & Cleaning",
          price: "45 mins",
          desc: "Gentle routine hygiene and digital diagnostics.",
          image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Specialist Follow-Up",
          price: "20 mins",
          desc: "Dedicated review of ongoing treatment progress.",
          image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80"
        }
      ];
    }
    if (type === "saas") {
      return [
        {
          title: "Instant Workflow Sync",
          price: "Automated",
          desc: "Connect your tools and keep every team member aligned.",
          image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Real-Time Analytics",
          price: "Live Data",
          desc: "Track key metrics and bottlenecks in one clean view.",
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Developer-First API",
          price: "Enterprise",
          desc: "Granular permissions and clean SDKs to keep workspaces secure.",
          image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=80"
        }
      ];
    }
    if (type === "portfolio") {
      return [
        {
          title: "FinTech Mobile Redesign",
          price: "Case Study",
          desc: "Simplified onboarding flow, boosting activation by 34%.",
          image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "B2B Analytics Dashboard",
          price: "Web App",
          desc: "Designed a modular reporting system for 12k+ users.",
          image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=700&q=80"
        },
        {
          title: "Brand & Marketing Site",
          price: "Identity",
          desc: "Complete visual system and responsive launch website.",
          image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=700&q=80"
        }
      ];
    }
    return [
      {
        title: "Strategy & Planning",
        price: "Step 01",
        desc: "Clear roadmap aligned with your business goals and timeline.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80"
      },
      {
        title: "Custom Implementation",
        price: "Step 02",
        desc: "Clean, reliable execution built for speed and usability.",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80"
      },
      {
        title: "Ongoing Support",
        price: "Step 03",
        desc: "Dedicated maintenance and updates as your needs evolve.",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=700&q=80"
      }
    ];
  }

  function generateWebsite(cfg) {
    const t = THEMES[cfg.theme] || THEMES.modern_blue;
    const siteName = esc(cfg.siteName || "My Website");
    const tagline = esc(cfg.tagline || "Welcome to our official website.");
    const email = esc(cfg.email || "hello@example.com");
    const location = esc(cfg.location || "India");
    const pages = new Set(cfg.pages || ["home", "about", "services", "contact"]);
    const features = new Set(cfg.features || ["contact_form"]);
    const isEcom = cfg.type === "ecommerce" || features.has("cart_widget");
    const catalog = getCatalogByType(cfg.type);
    const heroImage = getHeroImageByType(cfg.type);
    const fallbackSvg =
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="380" viewBox="0 0 600 380"><rect width="600" height="380" fill="${t.accentSoft}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="${t.primary}">${siteName}</text></svg>`
      );

    const navLinksHtml = [
      pages.has("home") ? `<a href="#home">Home</a>` : "",
      pages.has("about") ? `<a href="#about">About</a>` : "",
      pages.has("services")
        ? `<a href="#services">${cfg.type === "ecommerce" ? "Shop" : cfg.type === "portfolio" ? "Work" : "Services"}</a>`
        : "",
      pages.has("pricing") ? `<a href="#pricing">Pricing</a>` : "",
      pages.has("contact") ? `<a href="#contact">Contact</a>` : ""
    ]
      .filter(Boolean)
      .join("\n        ");

    const cartBtnHtml = isEcom
      ? `<button class="btn btn-outline btn-sm" id="cartToggleBtn">Cart (<span id="cartCount">0</span>)</button>`
      : "";

    const servicesSection = pages.has("services")
      ? `
  <section id="services" class="section">
    <div class="container">
      <div class="section-head">
        <h2>${cfg.type === "ecommerce" ? "Featured Products" : cfg.type === "portfolio" ? "Selected Work" : "Our Services"}</h2>
        <p>Built around clarity, quality, and measurable results.</p>
      </div>
      <div class="grid-3">
        ${catalog
          .map(
            (item) => `
        <div class="card">
          <img class="card-img" src="${item.image}" alt="${esc(item.title)}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackSvg}';" />
          <div class="card-badge">${esc(item.price)}</div>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.desc)}</p>
          ${
            isEcom
              ? `<button class="btn btn-primary btn-sm add-cart-btn" data-item="${esc(item.title)}">Add to Cart</button>`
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
        <p>We focus on delivering dependable outcomes with transparent communication, clean execution, and attention to every detail.</p>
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
        <h2>What Clients Say</h2>
      </div>
      <div class="grid-2">
        <blockquote class="card quote-card">
          <p>“Super smooth experience from day one. Everything was delivered on time and exactly as promised.”</p>
          <footer>— Ananya S., Founder</footer>
        </blockquote>
        <blockquote class="card quote-card">
          <p>“Clear communication, responsive design, and zero guesswork. Highly recommended.”</p>
          <footer>— Rohan M., Operations Lead</footer>
        </blockquote>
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
        <div class="faq-item">
          <button class="faq-q">How quickly can we get started?</button>
          <div class="faq-a">We can kick off within 24–48 hours once your goals and requirements are confirmed.</div>
        </div>
        <div class="faq-item">
          <button class="faq-q">Is this mobile-friendly?</button>
          <div class="faq-a">Yes, every page and section adapts seamlessly to phones, tablets, and desktops.</div>
        </div>
        <div class="faq-item">
          <button class="faq-q">How do I request changes or support?</button>
          <div class="faq-a">Simply reach out via the contact form below or email ${email} anytime.</div>
        </div>
      </div>
    </div>
  </section>`
      : "";

    const bookingWidget = features.has("booking_widget")
      ? `
        <div class="card" style="margin-bottom: 18px;">
          <h3>Book an Appointment</h3>
          <form id="bookingForm" class="form-grid">
            <input type="text" placeholder="Your Name" required />
            <input type="date" required />
            <select required>
              <option value="">Select Time Slot</option>
              <option>10:00 AM</option>
              <option>12:30 PM</option>
              <option>04:00 PM</option>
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

    const cssContent = `/* Generated by BriefReady Website Builder */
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
  font-family: "Inter", system-ui, -apple-system, sans-serif;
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
.btn-primary:hover { background: var(--primary-hover); }
.btn-outline { background: transparent; border-color: var(--border); color: var(--text); }
.btn-outline:hover { border-color: var(--primary); color: var(--primary); }

.hero { padding: 72px 0 64px; text-align: center; }
.hero h1 { font-size: clamp(2rem, 4vw, 3.1rem); line-height: 1.15; margin: 0 0 16px; letter-spacing: -0.03em; }
.hero p { max-width: 600px; margin: 0 auto 28px; color: var(--muted); font-size: 1.08rem; }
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
  opacity: 0; transform: translateY(12px); transition: 200ms ease; pointer-events: none; z-index: 40;
}
.toast.show { opacity: 1; transform: translateY(0); }

@media (max-width: 820px) {
  .grid-3, .grid-2, .about-grid { grid-template-columns: 1fr; }
  .nav-links { display: none; position: absolute; top: 66px; left: 0; right: 0; background: var(--surface); flex-direction: column; padding: 16px; border-bottom: 1px solid var(--border); }
  .nav-links.open { display: flex; }
  .menu-btn { display: inline-block; }
}
`;

    const jsContent = `/* Generated by BriefReady Website Builder */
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

  let cartCount = 0;
  const cartSpan = document.getElementById("cartCount");
  document.querySelectorAll(".add-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      cartCount += 1;
      if (cartSpan) cartSpan.textContent = cartCount;
      showToast("Added " + btn.dataset.item + " to cart!");
    });
  });

  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("open");
    });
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
      showToast("Appointment request confirmed!");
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
    <section id="home" class="hero">
      <div class="container">
        <h1>${siteName}</h1>
        <p>${tagline}</p>
        <div class="hero-actions">
          <a href="#${pages.has("services") ? "services" : "contact"}" class="btn btn-primary">
            ${cfg.type === "ecommerce" ? "Shop Now" : cfg.type === "clinic" ? "Book Appointment" : cfg.type === "restaurant" ? "View Menu" : "Get Started"}
          </a>
          ${pages.has("about") ? `<a href="#about" class="btn btn-outline">Learn More</a>` : ""}
        </div>
        <img class="hero-banner-img" src="${heroImage}" alt="${siteName}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackSvg}';" />
      </div>
    </section>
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
`;

    const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${siteName}</title>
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
  <style>${cssContent}</style>
</head>
<body>
${bodyHtml}
  <script>${jsContent}</script>
</body>
</html>
`;

    const readmeTxt = `${cfg.siteName || "My Website"}
========================================
Generated with BriefReady Website Builder.

How to open your website:
1. Extract (unzip) this folder.
2. Double-click "index.html" to open it in any web browser.

Included files:
- index.html (Website structure & content)
- styles.css (Responsive layout & ${t.name} theme)
- script.js  (Interactive navigation, forms, and widgets)
`;

    return {
      files: [
        { name: "index.html", content: indexHtml },
        { name: "styles.css", content: cssContent },
        { name: "script.js", content: jsContent },
        { name: "README.txt", content: readmeTxt }
      ],
      previewHtml
    };
  }

  return {
    THEMES,
    inferDefaultsFromBrief,
    generateWebsite
  };
})();
