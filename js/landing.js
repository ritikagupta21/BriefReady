/* ==========================================================================
   BriefReady — Landing Page Interactions
   ========================================================================== */

(function () {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("mobile-open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("mobile-open");
      });
    });
  }

  const SAMPLES = {
    vague: {
      clarity: "25% Clear",
      clarityClass: "status-pill--unclear",
      quoteHtml:
        '“Build a <span class="vague-mark">modern</span> <span class="confirmed-mark">website</span> <span class="vague-mark">quickly</span>.”',
      rows: [
        {
          status: "confirmed",
          label: "CONFIRMED",
          title: "A website build is required",
          evidence: 'Evidence: "website"'
        },
        {
          status: "unclear",
          label: "UNCLEAR",
          title: '"modern" — design style is not defined',
          evidence: 'Flagged term: "modern"'
        },
        {
          status: "unclear",
          label: "UNCLEAR",
          title: '"quickly" — no exact timing is stated',
          evidence: 'Flagged term: "quickly"'
        },
        {
          status: "missing",
          label: "MISSING",
          title: "Number of pages, content owner & exact deadline",
          evidence: "Not mentioned in request"
        }
      ]
    },
    ecom: {
      clarity: "50% Clear",
      clarityClass: "status-pill--unclear",
      quoteHtml:
        '“Need a <span class="vague-mark">simple</span> <span class="confirmed-mark">e-commerce store</span> with <span class="confirmed-mark">Razorpay</span> <span class="vague-mark">ASAP</span>.”',
      rows: [
        {
          status: "confirmed",
          label: "CONFIRMED",
          title: "E-commerce store with Razorpay payment integration",
          evidence: 'Evidence: "e-commerce store", "Razorpay"'
        },
        {
          status: "unclear",
          label: "UNCLEAR",
          title: '"simple" & "ASAP" — scope complexity & deadline vague',
          evidence: 'Flagged terms: "simple", "ASAP"'
        },
        {
          status: "missing",
          label: "MISSING",
          title: "Product count, catalog provider & revision rounds",
          evidence: "Not mentioned in request"
        }
      ]
    },
    clinic: {
      clarity: "82% Clear",
      clarityClass: "status-pill--confirmed",
      quoteHtml:
        '“Build a <span class="confirmed-mark">4-page clinic website</span> with <span class="confirmed-mark">booking form</span> by <span class="confirmed-mark">Jan 15</span>, <span class="confirmed-mark">we provide text & photos</span>.”',
      rows: [
        {
          status: "confirmed",
          label: "CONFIRMED",
          title: "4-page clinic website with appointment booking form",
          evidence: 'Evidence: "4-page clinic website", "booking form"'
        },
        {
          status: "confirmed",
          label: "CONFIRMED",
          title: "Deadline Jan 15; client supplies text & photos",
          evidence: 'Evidence: "Jan 15", "we provide text & photos"'
        },
        {
          status: "missing",
          label: "MISSING",
          title: "Revision rounds & final approval criteria",
          evidence: "Not mentioned in request"
        }
      ]
    }
  };

  const quoteBox = document.getElementById("heroQuoteBox");
  const resultList = document.getElementById("heroResultList");
  const clarityBadge = document.getElementById("heroClarityBadge");
  const sampleTabs = document.querySelectorAll(".sample-tab-btn");

  function renderSample(key) {
    const data = SAMPLES[key];
    if (!data || !quoteBox || !resultList || !clarityBadge) return;

    quoteBox.innerHTML = data.quoteHtml;
    clarityBadge.textContent = data.clarity;
    clarityBadge.className = `status-pill ${data.clarityClass}`;

    resultList.innerHTML = data.rows
      .map(
        (row) => `
        <div class="preview-result-row">
          <div>
            <strong>${row.title}</strong>
            <small>${row.evidence}</small>
          </div>
          <span class="status-pill status-pill--${row.status}">${row.label}</span>
        </div>
      `
      )
      .join("");
  }

  sampleTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      sampleTabs.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderSample(btn.dataset.sample);
    });
  });

  renderSample("vague");
})();
