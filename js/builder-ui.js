/* ==========================================================================
   BriefReady — Universal AI Website Builder UI Controller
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

  const bPrompt = document.getElementById("bPrompt");
  const bSiteName = document.getElementById("bSiteName");
  const bTagline = document.getElementById("bTagline");
  const bEmail = document.getElementById("bEmail");
  const bLocation = document.getElementById("bLocation");
  const bPrimaryColor = document.getElementById("bPrimaryColor");
  const bBgColor = document.getElementById("bBgColor");
  const bTextColor = document.getElementById("bTextColor");
  const bFont = document.getElementById("bFont");
  const bLayout = document.getElementById("bLayout");

  const generateSiteBtn = document.getElementById("generateSiteBtn");
  const backToQuestionsBtn = document.getElementById("backToQuestionsBtn");
  const downloadZipBtn = document.getElementById("downloadZipBtn");
  const publishSiteBtn = document.getElementById("publishSiteBtn");
  const updateDeployBtn = document.getElementById("updateDeployBtn");
  const publishResultBanner = document.getElementById("publishResultBanner");
  const publishedUrlLink = document.getElementById("publishedUrlLink");
  const openPublishedUrlBtn = document.getElementById("openPublishedUrlBtn");
  const copyPublishedUrlBtn = document.getElementById("copyPublishedUrlBtn");

  const previewDesktopBtn = document.getElementById("previewDesktopBtn");
  const previewMobileBtn = document.getElementById("previewMobileBtn");
  const toggleEditModeBtn = document.getElementById("toggleEditModeBtn");
  const builderEditorPanel = document.getElementById("builderEditorPanel");
  const builderPreviewFrame = document.getElementById("builderPreviewFrame");

  const editHeroTitle = document.getElementById("editHeroTitle");
  const editHeroTagline = document.getElementById("editHeroTagline");
  const editHeroImage = document.getElementById("editHeroImage");
  const uploadHeroImageInput = document.getElementById("uploadHeroImageInput");
  const editCtaText = document.getElementById("editCtaText");
  const editPrimaryColor = document.getElementById("editPrimaryColor");
  const editBgColor = document.getElementById("editBgColor");
  const editTextColor = document.getElementById("editTextColor");
  const editFont = document.getElementById("editFont");
  const editLayout = document.getElementById("editLayout");
  const editCardsContainer = document.getElementById("editCardsContainer");
  const applyEditsBtn = document.getElementById("applyEditsBtn");

  const requestInput = document.getElementById("requestInput");
  const briefTitleInput = document.getElementById("briefTitleInput");
  const toastEl = document.getElementById("toast");

  let lastGenerated = null;
  let publishedSiteId = null;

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

  // Sync manual color pickers immediately when a preset theme swatch is clicked
  document.querySelectorAll('input[name="bTheme"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const preset = window.BriefBuilder.THEMES[radio.value];
      if (!preset) return;
      if (bPrimaryColor) bPrimaryColor.value = preset.primary;
      if (bBgColor) bBgColor.value = preset.bg;
      if (bTextColor) bTextColor.value = preset.text;
    });
  });

  function openBuilder() {
    const raw = (requestInput?.value || "").trim();
    const title = (briefTitleInput?.value || "").trim();
    const analyzed = raw ? window.BriefAnalyzer.analyze(raw) : null;
    const defaults = window.BriefBuilder.inferDefaultsFromBrief(analyzed, title);

    if (analyzed) {
      builderFindingsBanner.innerHTML =
        `<strong>Using your brief analysis:</strong> Found <strong>${analyzed.confirmed.length} confirmed</strong> requirement(s), ` +
        `<strong>${analyzed.unclear.length} unclear</strong> term(s), and <strong>${analyzed.missing.length} missing</strong> detail(s). ` +
        `Describe any website below or customize theme, colors, fonts, and layout.`;
    } else {
      builderFindingsBanner.innerHTML =
        `Describe any website you want (company, hospital, education, e-commerce, portfolio, etc.) and customize colors, fonts, and layout.`;
    }

    if (bPrompt) bPrompt.value = defaults.prompt;
    document.querySelectorAll('input[name="bType"]').forEach((r) => {
      r.checked = r.value === "auto";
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
    if (bPrimaryColor) bPrimaryColor.value = defaults.primaryColor;
    if (bBgColor) bBgColor.value = defaults.bgColor;
    if (bTextColor) bTextColor.value = defaults.textColor;
    if (bFont) bFont.value = defaults.font;
    if (bLayout) bLayout.value = defaults.layout;

    showQuestionsStep();
    builderModal.classList.add("open");
  }

  function collectAnswers() {
    const type = document.querySelector('input[name="bType"]:checked')?.value || "auto";
    const theme = document.querySelector('input[name="bTheme"]:checked')?.value || "modern_blue";
    const pages = Array.from(document.querySelectorAll('input[name="bPages"]:checked')).map((c) => c.value);
    const features = Array.from(document.querySelectorAll('input[name="bFeatures"]:checked')).map((c) => c.value);

    return {
      prompt: bPrompt?.value.trim() || "",
      type,
      theme,
      primaryColor: bPrimaryColor?.value || "#2563eb",
      bgColor: bBgColor?.value || "#f8fafc",
      textColor: bTextColor?.value || "#0f172a",
      font: bFont?.value || "Inter",
      layout: bLayout?.value || "centered",
      siteName: bSiteName.value.trim() || "My Website",
      tagline: bTagline.value.trim() || "Built to turn ideas into clear results.",
      pages: pages.length ? pages : ["home", "contact"],
      features,
      email: bEmail.value.trim() || "hello@example.com",
      location: bLocation.value.trim() || "Pune, India"
    };
  }

  function populateEditorFromModel(model) {
    if (!model) return;
    if (editHeroTitle) editHeroTitle.value = model.siteName || "";
    if (editHeroTagline) editHeroTagline.value = model.tagline || "";
    if (editHeroImage) editHeroImage.value = model.heroImage || "";
    if (editCtaText) editCtaText.value = model.ctaText || "";
    if (editPrimaryColor) editPrimaryColor.value = model.themeColors.primary;
    if (editBgColor) editBgColor.value = model.themeColors.bg;
    if (editTextColor) editTextColor.value = model.themeColors.text;
    if (editFont) editFont.value = model.font || "Inter";
    if (editLayout) editLayout.value = model.layout || "centered";

    if (editCardsContainer) {
      editCardsContainer.innerHTML = (model.items || [])
        .map(
          (item, idx) => `
          <div class="builder-edit-card" data-card-idx="${idx}">
            <input type="text" class="builder-input edit-card-title" value="${escapeAttr(item.title)}" placeholder="Card Title" />
            <input type="text" class="builder-input edit-card-price" value="${escapeAttr(item.price)}" placeholder="Badge / Price" />
            <input type="text" class="builder-input edit-card-desc" value="${escapeAttr(item.desc)}" placeholder="Description" />
            <div style="display:flex; gap:6px; align-items:center;">
              <input type="url" class="builder-input edit-card-img" value="${escapeAttr(item.image)}" placeholder="Image URL" style="flex:1;" />
              <label class="btn btn-secondary btn-sm" style="margin:0; cursor:pointer;">
                Upload
                <input type="file" class="edit-card-upload" accept="image/*" style="display:none;" />
              </label>
            </div>
          </div>
        `
        )
        .join("");

      editCardsContainer.querySelectorAll(".edit-card-upload").forEach((fileInput, idx) => {
        fileInput.addEventListener("change", () => {
          const file = fileInput.files && fileInput.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            const urlInput = fileInput.closest(".builder-edit-card").querySelector(".edit-card-img");
            if (urlInput) urlInput.value = reader.result;
            if (lastGenerated && lastGenerated.siteModel && lastGenerated.siteModel.items[idx]) {
              lastGenerated.siteModel.items[idx].image = reader.result;
              lastGenerated = window.BriefBuilder.renderFromModel(lastGenerated.siteModel);
              builderPreviewFrame.srcdoc = lastGenerated.previewHtml;
              showToast("Card image uploaded and applied!");
            }
          };
          reader.readAsDataURL(file);
        });
      });
    }
  }

  uploadHeroImageInput?.addEventListener("change", () => {
    const file = uploadHeroImageInput.files && uploadHeroImageInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (editHeroImage) editHeroImage.value = reader.result;
      if (lastGenerated && lastGenerated.siteModel) {
        lastGenerated.siteModel.heroImage = reader.result;
        lastGenerated = window.BriefBuilder.renderFromModel(lastGenerated.siteModel);
        builderPreviewFrame.srcdoc = lastGenerated.previewHtml;
        showToast("Hero image uploaded and applied!");
      }
    };
    reader.readAsDataURL(file);
  });

  function escapeAttr(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  openBuilderBtn?.addEventListener("click", openBuilder);
  closeBuilderBtn?.addEventListener("click", () => builderModal.classList.remove("open"));
  cancelBuilderBtn?.addEventListener("click", () => builderModal.classList.remove("open"));
  builderModal?.addEventListener("click", (e) => {
    if (e.target === builderModal) builderModal.classList.remove("open");
  });

  generateSiteBtn?.addEventListener("click", async () => {
    const config = collectAnswers();
    const origText = generateSiteBtn.textContent;
    generateSiteBtn.disabled = true;
    generateSiteBtn.textContent = "Generating...";

    let aiContent = null;
    try {
      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), 5000);
      const resp = await fetch("/api/generate", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: config.prompt, preferences: config })
      });
      clearTimeout(t);
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.content) aiContent = data.content;
      }
    } catch {
      // Instant local synthesis fallback
    } finally {
      generateSiteBtn.disabled = false;
      generateSiteBtn.textContent = origText;
    }

    lastGenerated = window.BriefBuilder.generateWebsite(config, aiContent);
    publishedSiteId = null;
    if (publishResultBanner) publishResultBanner.style.display = "none";
    if (builderEditorPanel) builderEditorPanel.style.display = "none";
    toggleEditModeBtn?.classList.remove("active");

    builderPreviewFrame.srcdoc = lastGenerated.previewHtml;
    populateEditorFromModel(lastGenerated.siteModel);
    showPreviewStep();
    showToast("Website built! Preview, edit, download ZIP, or publish live.");
  });

  backToQuestionsBtn?.addEventListener("click", showQuestionsStep);

  toggleEditModeBtn?.addEventListener("click", () => {
    if (!builderEditorPanel) return;
    const isHidden = builderEditorPanel.style.display === "none";
    builderEditorPanel.style.display = isHidden ? "flex" : "none";
    toggleEditModeBtn.classList.toggle("active", isHidden);
  });

  applyEditsBtn?.addEventListener("click", () => {
    if (!lastGenerated || !lastGenerated.siteModel) return;
    const m = lastGenerated.siteModel;
    m.siteName = editHeroTitle.value.trim() || m.siteName;
    m.tagline = editHeroTagline.value.trim() || m.tagline;
    m.heroImage = editHeroImage.value.trim() || m.heroImage;
    m.ctaText = editCtaText.value.trim() || m.ctaText;
    m.font = editFont.value || m.font;
    m.layout = editLayout.value || m.layout;
    m.themeColors = window.BriefBuilder.resolveThemeColors({
      theme: "modern_blue",
      primaryColor: editPrimaryColor.value,
      bgColor: editBgColor.value,
      textColor: editTextColor.value
    });

    if (editCardsContainer) {
      const cards = editCardsContainer.querySelectorAll(".builder-edit-card");
      cards.forEach((cardEl, idx) => {
        if (!m.items[idx]) return;
        m.items[idx].title = cardEl.querySelector(".edit-card-title").value.trim() || m.items[idx].title;
        m.items[idx].price = cardEl.querySelector(".edit-card-price").value.trim() || m.items[idx].price;
        m.items[idx].desc = cardEl.querySelector(".edit-card-desc").value.trim() || m.items[idx].desc;
        m.items[idx].image = cardEl.querySelector(".edit-card-img").value.trim() || m.items[idx].image;
      });
    }

    lastGenerated = window.BriefBuilder.renderFromModel(m);
    builderPreviewFrame.srcdoc = lastGenerated.previewHtml;
    showToast("Changes applied to live preview!");
  });

  async function publishOrUpdate(isUpdate) {
    if (!lastGenerated) return;
    const btn = isUpdate ? updateDeployBtn : publishSiteBtn;
    const origText = btn.textContent;
    btn.disabled = true;
    btn.textContent = isUpdate ? "Updating..." : "Publishing...";
    try {
      const resp = await fetch("/api/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteId: isUpdate ? publishedSiteId : undefined,
          siteName: lastGenerated.siteModel?.siteName || bSiteName.value.trim() || "my-website",
          files: lastGenerated.files
        })
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) throw new Error(data.error || "Publish failed");

      publishedSiteId = data.siteId;
      const liveUrl = data.publicUrl || data.localUrl;
      publishedUrlLink.href = liveUrl;
      publishedUrlLink.textContent = liveUrl;
      if (openPublishedUrlBtn) openPublishedUrlBtn.href = liveUrl;
      publishResultBanner.style.display = "flex";
      showToast(
        isUpdate
          ? "Live deployment updated!"
          : data.isPublicTunnel
          ? "Website published to a public live URL!"
          : "Website published locally on localhost!"
      );
    } catch {
      showToast("Could not publish right now. Ensure the BriefReady server is running.");
    } finally {
      btn.disabled = false;
      btn.textContent = origText;
    }
  }

  publishSiteBtn?.addEventListener("click", () => publishOrUpdate(false));
  updateDeployBtn?.addEventListener("click", () => publishOrUpdate(true));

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
    const slug = (lastGenerated.siteModel?.siteName || bSiteName.value.trim() || "my-website")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
    a.href = url;
    a.download = `${slug}-website.zip`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Downloaded complete website (.zip)!");
  });
})();
