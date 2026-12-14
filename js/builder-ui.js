/* ==========================================================================
   BriefReady — Build My Website UI Controller
   ========================================================================== */

(function () {
  const openBuilderBtn = document.getElementById("openBuilderBtn");
  const builderModal = document.getElementById("builderModal");
  const closeBuilderBtn = document.getElementById("closeBuilderBtn");
  const cancelBuilderBtn = document.getElementById("cancelBuilderBtn");

  const builderFindingsBanner = document.getElementById("builderFindingsBanner");
  const builderQuestionsView = document.getElementById("builderQuestionsView");
  const builderPreviewView = document.getElementById("builderPreviewView");
  const builderFooterQuestions = document.getElementById("builderFooterQuestions");
  const builderFooterPreview = document.getElementById("builderFooterPreview");

  const bSiteName = document.getElementById("bSiteName");
  const bTagline = document.getElementById("bTagline");
  const bEmail = document.getElementById("bEmail");
  const bLocation = document.getElementById("bLocation");

  const generateSiteBtn = document.getElementById("generateSiteBtn");
  const backToQuestionsBtn = document.getElementById("backToQuestionsBtn");
  const downloadZipBtn = document.getElementById("downloadZipBtn");
  const publishSiteBtn = document.getElementById("publishSiteBtn");
  const publishResultBanner = document.getElementById("publishResultBanner");
  const publishedUrlLink = document.getElementById("publishedUrlLink");
  const copyPublishedUrlBtn = document.getElementById("copyPublishedUrlBtn");

  const previewDesktopBtn = document.getElementById("previewDesktopBtn");
  const previewMobileBtn = document.getElementById("previewMobileBtn");
  const builderPreviewFrame = document.getElementById("builderPreviewFrame");

  const requestInput = document.getElementById("requestInput");
  const briefTitleInput = document.getElementById("briefTitleInput");
  const toastEl = document.getElementById("toast");

  let lastGenerated = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function showQuestionsStep() {
    builderQuestionsView.style.display = "block";
    builderFooterQuestions.style.display = "flex";
    builderPreviewView.style.display = "none";
    builderFooterPreview.style.display = "none";
  }

  function showPreviewStep() {
    builderQuestionsView.style.display = "none";
    builderFooterQuestions.style.display = "none";
    builderPreviewView.style.display = "block";
    builderFooterPreview.style.display = "flex";
  }

  function openBuilder() {
    const raw = (requestInput?.value || "").trim();
    const title = (briefTitleInput?.value || "").trim();
    const analyzed = raw ? window.BriefAnalyzer.analyze(raw) : null;
    const defaults = window.BriefBuilder.inferDefaultsFromBrief(analyzed, title);

    if (analyzed) {
      builderFindingsBanner.innerHTML =
        `<strong>Using your brief analysis:</strong> Found <strong>${analyzed.confirmed.length} confirmed</strong> requirement(s), ` +
        `<strong>${analyzed.unclear.length} unclear</strong> term(s), and <strong>${analyzed.missing.length} missing</strong> detail(s). ` +
        `Confirm the quick options below to generate your complete website.`;
    } else {
      builderFindingsBanner.innerHTML =
        `Answer a few quick questions below and we'll build a complete, responsive website for you to preview and download.`;
    }

    // Set radio & checkbox defaults
    document.querySelectorAll('input[name="bType"]').forEach((r) => {
      r.checked = r.value === defaults.type;
    });
    document.querySelectorAll('input[name="bTheme"]').forEach((r) => {
      r.checked = r.value === defaults.theme;
    });
    document.querySelectorAll('input[name="bPages"]').forEach((cb) => {
      cb.checked = defaults.pages.includes(cb.value);
    });
    document.querySelectorAll('input[name="bFeatures"]').forEach((cb) => {
      cb.checked = defaults.features.includes(cb.value);
    });

    bSiteName.value = defaults.siteName;
    bTagline.value = defaults.tagline;
    bEmail.value = defaults.email;
    bLocation.value = defaults.location;

    showQuestionsStep();
    builderModal.classList.add("open");
  }

  function collectAnswers() {
    const type = document.querySelector('input[name="bType"]:checked')?.value || "business";
    const theme = document.querySelector('input[name="bTheme"]:checked')?.value || "modern_blue";
    const pages = Array.from(document.querySelectorAll('input[name="bPages"]:checked')).map((c) => c.value);
    const features = Array.from(document.querySelectorAll('input[name="bFeatures"]:checked')).map((c) => c.value);

    return {
      type,
      theme,
      siteName: bSiteName.value.trim() || "My Website",
      tagline: bTagline.value.trim() || "Built to turn ideas into clear results.",
      pages: pages.length ? pages : ["home", "contact"],
      features,
      email: bEmail.value.trim() || "hello@example.com",
      location: bLocation.value.trim() || "Pune, India"
    };
  }

  openBuilderBtn?.addEventListener("click", openBuilder);
  closeBuilderBtn?.addEventListener("click", () => builderModal.classList.remove("open"));
  cancelBuilderBtn?.addEventListener("click", () => builderModal.classList.remove("open"));
  builderModal?.addEventListener("click", (e) => {
    if (e.target === builderModal) builderModal.classList.remove("open");
  });

  generateSiteBtn?.addEventListener("click", () => {
    const config = collectAnswers();
    lastGenerated = window.BriefBuilder.generateWebsite(config);
    builderPreviewFrame.srcdoc = lastGenerated.previewHtml;
    if (publishResultBanner) publishResultBanner.style.display = "none";
    showPreviewStep();
    showToast("Website built! Test it in the live preview.");
  });

  backToQuestionsBtn?.addEventListener("click", showQuestionsStep);

  publishSiteBtn?.addEventListener("click", async () => {
    if (!lastGenerated) return;
    const origText = publishSiteBtn.textContent;
    publishSiteBtn.disabled = true;
    publishSiteBtn.textContent = "Publishing...";
    try {
      const resp = await fetch("/api/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteName: bSiteName.value.trim() || "my-website",
          files: lastGenerated.files
        })
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        throw new Error(data.error || "Publish failed");
      }
      const liveUrl = data.publicUrl || data.localUrl;
      publishedUrlLink.href = liveUrl;
      publishedUrlLink.textContent = liveUrl;
      publishResultBanner.style.display = "flex";
      showToast(
        data.isPublicTunnel
          ? "Website published to a public live URL!"
          : "Website published locally on localhost!"
      );
    } catch (err) {
      showToast("Could not publish right now. Make sure the BriefReady server is running.");
    } finally {
      publishSiteBtn.disabled = false;
      publishSiteBtn.textContent = origText;
    }
  });

  copyPublishedUrlBtn?.addEventListener("click", async () => {
    const url = publishedUrlLink?.textContent || "";
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      showToast("Live URL copied to clipboard!");
    } catch {
      showToast("Copy failed — please copy the link directly.");
    }
  });

  previewDesktopBtn?.addEventListener("click", () => {
    previewDesktopBtn.classList.add("active");
    previewMobileBtn.classList.remove("active");
    builderPreviewFrame.classList.remove("is-mobile");
  });

  previewMobileBtn?.addEventListener("click", () => {
    previewMobileBtn.classList.add("active");
    previewDesktopBtn.classList.remove("active");
    builderPreviewFrame.classList.add("is-mobile");
  });

  downloadZipBtn?.addEventListener("click", () => {
    if (!lastGenerated) return;
    const blob = window.SimpleZip.createZipBlob(lastGenerated.files);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const slug = (bSiteName.value.trim() || "my-website")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
    a.href = url;
    a.download = `${slug}-website.zip`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Downloaded complete website (.zip)!");
  });
})();
