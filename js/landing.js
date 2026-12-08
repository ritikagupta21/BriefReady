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

  const SAMPLES_BY_LANG = {
    en: {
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
    },
    hi: {
      vague: {
        clarity: "25% स्पष्ट",
        clarityClass: "status-pill--unclear",
        quoteHtml:
          '“एक <span class="vague-mark">आधुनिक</span> <span class="confirmed-mark">वेबसाइट</span> <span class="vague-mark">जल्दी</span> बनाएं।”',
        rows: [
          {
            status: "confirmed",
            label: "पुष्ट",
            title: "एक वेबसाइट बनाना आवश्यक है",
            evidence: 'साक्ष्य: "website"'
          },
          {
            status: "unclear",
            label: "अस्पष्ट",
            title: '"आधुनिक" — डिज़ाइन स्टाइल स्पष्ट नहीं है',
            evidence: 'चिह्नित शब्द: "modern"'
          },
          {
            status: "unclear",
            label: "अस्पष्ट",
            title: '"जल्दी" — कोई सटीक समय-सीमा नहीं बताई गई',
            evidence: 'चिह्नित शब्द: "quickly"'
          },
          {
            status: "missing",
            label: "अनुपलब्ध",
            title: "पेजों की संख्या, कंटेंट मालिक और अंतिम तारीख",
            evidence: "अनुरोध में उल्लेख नहीं है"
          }
        ]
      },
      ecom: {
        clarity: "50% स्पष्ट",
        clarityClass: "status-pill--unclear",
        quoteHtml:
          '“<span class="confirmed-mark">Razorpay</span> के साथ एक <span class="vague-mark">साधारण</span> <span class="confirmed-mark">ई-कॉमर्स स्टोर</span> <span class="vague-mark">जल्दी</span> चाहिए।”',
        rows: [
          {
            status: "confirmed",
            label: "पुष्ट",
            title: "Razorpay पेमेंट इंटीग्रेशन के साथ ई-कॉमर्स स्टोर",
            evidence: 'साक्ष्य: "e-commerce store", "Razorpay"'
          },
          {
            status: "unclear",
            label: "अस्पष्ट",
            title: '"साधारण" और "जल्दी" — दायरा और समय-सीमा अस्पष्ट',
            evidence: 'चिह्नित शब्द: "simple", "ASAP"'
          },
          {
            status: "missing",
            label: "अनुपलब्ध",
            title: "उत्पादों की संख्या, कैटलॉग प्रदाता और रिवीज़न दौर",
            evidence: "अनुरोध में उल्लेख नहीं है"
          }
        ]
      },
      clinic: {
        clarity: "82% स्पष्ट",
        clarityClass: "status-pill--confirmed",
        quoteHtml:
          '“<span class="confirmed-mark">15 जन</span> तक <span class="confirmed-mark">बुकिंग फ़ॉर्म</span> वाली <span class="confirmed-mark">4-पेज क्लिनिक वेबसाइट</span> बनाएं, <span class="confirmed-mark">टेक्स्ट और फ़ोटो हम देंगे</span>।”',
        rows: [
          {
            status: "confirmed",
            label: "पुष्ट",
            title: "अपॉइंटमेंट बुकिंग फ़ॉर्म के साथ 4-पेज क्लिनिक वेबसाइट",
            evidence: 'साक्ष्य: "4-page clinic website", "booking form"'
          },
          {
            status: "confirmed",
            label: "पुष्ट",
            title: "अंतिम तारीख 15 जन; क्लाइंट टेक्स्ट और फ़ोटो देगा",
            evidence: 'साक्ष्य: "Jan 15", "we provide text & photos"'
          },
          {
            status: "missing",
            label: "अनुपलब्ध",
            title: "रिवीज़न दौर और अंतिम स्वीकृति मानदंड",
            evidence: "अनुरोध में उल्लेख नहीं है"
          }
        ]
      }
    }
  };

  const quoteBox = document.getElementById("heroQuoteBox");
  const resultList = document.getElementById("heroResultList");
  const clarityBadge = document.getElementById("heroClarityBadge");
  const sampleTabs = document.querySelectorAll(".sample-tab-btn");
  let activeSample = "vague";

  function renderSample(key) {
    activeSample = key;
    const lang = window.BriefI18n ? window.BriefI18n.getLang() : "en";
    const dict = SAMPLES_BY_LANG[lang] || SAMPLES_BY_LANG.en;
    const data = dict[key];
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

  window.addEventListener("briefready:langchange", () => renderSample(activeSample));
  renderSample("vague");
})();
