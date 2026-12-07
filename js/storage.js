/* ==========================================================================
   BriefReady — Local Storage & Sample Presets
   ========================================================================== */

window.BriefStorage = (function () {
  const STORAGE_KEY = "briefready_saved_briefs_v1";

  const PRESETS = {
    vague: {
      title: "Modern Website Request",
      request: "Build a modern website quickly."
    },
    ecom: {
      title: "Boutique E-Commerce Store",
      request:
        "Need a simple e-commerce store for my boutique with shopping cart and Razorpay online payment by Dec 20, 5 pages."
    },
    saas: {
      title: "SaaS Landing & Dashboard",
      request:
        "Build a clean SaaS landing page and admin dashboard ASAP with user-friendly login and dark mode."
    },
    clinic: {
      title: "Dental Clinic Redesign",
      request:
        "Redesign our 4-page clinic website (Home, Services, Doctors, Contact) with booking form by Jan 15. We will provide text and photos, 2 revision rounds."
    }
  };

  function seedInitialHistory() {
    if (!window.BriefAnalyzer) return [];
    const sample1 = window.BriefAnalyzer.analyze(PRESETS.vague.request);
    const sample2 = window.BriefAnalyzer.analyze(PRESETS.clinic.request);

    const seeded = [
      {
        id: "brief_seed_1",
        title: PRESETS.vague.title,
        updatedAt: new Date(Date.now() - 3600 * 1000 * 5).toISOString(),
        data: sample1
      },
      {
        id: "brief_seed_2",
        title: PRESETS.clinic.title,
        updatedAt: new Date(Date.now() - 3600 * 1000 * 24).toISOString(),
        data: sample2
      }
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }

  function getAll() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return seedInitialHistory();
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBrief(briefObj) {
    const all = getAll();
    const idx = all.findIndex((b) => b.id === briefObj.id);
    const record = {
      ...briefObj,
      updatedAt: new Date().toISOString()
    };
    if (idx !== -1) {
      all[idx] = record;
    } else {
      all.unshift(record);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all.slice(0, 20)));
    return record;
  }

  function deleteBrief(id) {
    const filtered = getAll().filter((b) => b.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return filtered;
  }

  return {
    PRESETS,
    getAll,
    saveBrief,
    deleteBrief
  };
})();
