/* ==========================================================================
   Reeve Official Website (https://usereeve.si) — Unified Multi-Page Runtime
   - Full zh / en i18n (text, rich HTML, placeholders, titles, dynamic UI)
   - Dark / Light theme persistence with auto-swapped 2x Retina screenshots
   - All 85 Official Plugins with real vector SVG icons + Detail Modal
   - Hero 6-Tab Real Screenshot Switcher, Fullscreen Lightbox, FAQ & Harness Tabs
   ========================================================================== */

(() => {
  const htmlEl = document.documentElement;
  const pageId = document.body.getAttribute("data-page") || "home";
  const themeToggle = document.getElementById("themeToggle");
  const langToggle = document.getElementById("langToggle");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const navbar = document.querySelector(".navbar");
  const scrollBar = document.querySelector(".scroll-progress");

  const CACHE_TTL_MS = 5 * 60 * 1000;

  function readSessionCache(key) {
    try {
      const raw = sessionStorage.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.ts || Date.now() - parsed.ts > CACHE_TTL_MS) return null;
      return parsed.data;
    } catch {
      return null;
    }
  }

  function writeSessionCache(key, data) {
    try {
      sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
    } catch {
      // Ignore storage quota errors
    }
  }

  const bundledPlugins = Array.isArray(window.REEVE_OFFICIAL_PLUGINS) ? window.REEVE_OFFICIAL_PLUGINS : [];
  const bundledTotal = bundledPlugins.length || 86;
  const bundledThemes = bundledPlugins.length ? bundledPlugins.filter((p) => p.kind === "theme").length : 6;
  const bundledTools = Math.max(0, bundledTotal - bundledThemes);

  const cachedRelease = readSessionCache("reeve-live-release-v1");
  const cachedRegistry = readSessionCache("reeve-live-registry-v1");

  const liveState = {
    version: (cachedRelease && cachedRelease.version) || "0.1.050",
    pluginTotal: (cachedRegistry && cachedRegistry.total) || bundledTotal,
    pluginTools: (cachedRegistry && cachedRegistry.tools) || bundledTools,
    pluginThemes: (cachedRegistry && cachedRegistry.themes) || bundledThemes
  };

  function releaseDownloadBase() {
    return `https://github.com/MokitaStark/reeve-releases/releases/download/desktop-v${liveState.version}`;
  }

  const CLI_COMMANDS = {
    unix: "curl -fsSL https://github.com/MokitaStark/reeve-releases/releases/latest/download/install.sh | sh",
    "unix-gitee": "curl -fsSL https://gitee.com/mokitaCheng/reeve-releases/raw/main/install.sh | REEVE_SOURCE=gitee sh",
    "unix-deps": "curl -fsSL https://github.com/MokitaStark/reeve-releases/releases/latest/download/install.sh | sh -s -- --install-deps",
    "unix-check": "curl -fsSL https://github.com/MokitaStark/reeve-releases/releases/latest/download/install.sh | sh -s -- --check-only",
    "unix-uninstall": "curl -fsSL https://github.com/MokitaStark/reeve-releases/releases/latest/download/install.sh | sh -s -- --uninstall",
    windows: "irm https://github.com/MokitaStark/reeve-releases/releases/latest/download/install.ps1 | iex",
    "windows-gitee": '$env:REEVE_SOURCE="gitee"; irm https://gitee.com/mokitaCheng/reeve-releases/raw/main/install.ps1 | iex'
  };

  const LOCALE = window.REEVE_LOCALE || null;
  const I18N = window.REEVE_I18N || { zh: {}, en: {}, titles: { zh: {}, en: {} }, categoryEn: {}, slotNames: { zh: {}, en: {} }, shotMeta: { zh: {}, en: {} } };
  const SUPPORTED_SUBPATHS = new Set(["zh", "zh-tw", "ja", "ko", "de", "fr", "es", "pt", "it", "ru"]);
  const SUBPATH_RE = /^\/(zh-tw|zh|ja|ko|de|fr|es|pt|it|ru)(?=\/|$)/;

  function detectLocaleFromPage() {
    if (LOCALE && LOCALE.code) return LOCALE.code;
    const attr = htmlEl.getAttribute("data-locale");
    if (attr) return attr;
    const m = window.location.pathname.match(SUBPATH_RE);
    return m ? m[1] : "en";
  }

  function isChineseLocale(code) {
    return code === "zh" || code === "zh-tw";
  }

  function setLocaleCookie(lang) {
    try {
      document.cookie = `reeve_lang=${encodeURIComponent(lang)}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // Ignore cookie errors in restricted contexts
    }
  }

  function buildLocalizedPath(targetLang) {
    let p = window.location.pathname || "/";
    p = p.replace(SUBPATH_RE, "") || "/";
    if (p === "/index.html") p = "/";
    else if (p.endsWith(".html")) p = p.slice(0, -5);
    if (!p.startsWith("/")) p = `/${p}`;

    const suffix = `${window.location.search || ""}${window.location.hash || ""}`;
    if (targetLang && targetLang !== "en" && SUPPORTED_SUBPATHS.has(targetLang)) {
      return p === "/" ? `/${targetLang}/${suffix}` : `/${targetLang}${p}${suffix}`;
    }
    return `${p}${suffix}`;
  }

  let currentLang = detectLocaleFromPage();
  let currentShotKey = "swarm";

  function interpolateTokens(str) {
    if (!str || typeof str !== "string") return str || "";
    return str
      .replace(/\{ver\}/g, liveState.version)
      .replace(/\{total\}/g, String(liveState.pluginTotal))
      .replace(/\{tools\}/g, String(liveState.pluginTools))
      .replace(/\{themes\}/g, String(liveState.pluginThemes));
  }

  function t(key, fallback = "") {
    const raw =
      (LOCALE && LOCALE.strings && LOCALE.strings[key]) ||
      (I18N[currentLang] && I18N[currentLang][key]) ||
      (I18N.en && I18N.en[key]) ||
      (I18N.zh && I18N.zh[key]) ||
      fallback;
    return interpolateTokens(raw);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function showToast(msg) {
    let toast = document.getElementById("reeveToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "reeveToast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  async function copyTextWithFeedback(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    if (btn) {
      const orig = btn.getAttribute("data-orig-label") || btn.textContent;
      btn.setAttribute("data-orig-label", orig);
      btn.classList.add("is-copied");
      btn.textContent = t("common.copied", "Copied");
      setTimeout(() => {
        btn.classList.remove("is-copied");
        btn.textContent = orig;
      }, 1500);
    }
    showToast(t("toast.copied", "Copied"));
  }

  // --------------------------------------------------------------------------
  // 1. Scroll Chrome, Theme & OS Detection
  // --------------------------------------------------------------------------
  function updateScrollUI() {
    const scrollY = window.scrollY || 0;
    if (navbar) navbar.classList.toggle("is-scrolled", scrollY > 24);
    if (scrollBar) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollBar.style.transform = `scaleX(${Math.min(1, scrollY / max)})`;
    }
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  let onThemeChangeContributors = null;

  function applyTheme(theme) {
    const next = theme === "light" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("reeve-theme", next);
    if (onThemeChangeContributors) onThemeChangeContributors(next);
  }

  applyTheme(localStorage.getItem("reeve-theme") || "dark");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => navLinks.classList.remove("open"))
    );
  }

  function detectPlatform() {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes("win")) return "win-x64";
    if (ua.includes("linux") && !ua.includes("android")) return "linux";
    return "mac";
  }
  const detectedPlatform = detectPlatform();

  function syncVersionAndCountsUI() {
    const v = liveState.version;
    const base = releaseDownloadBase();
    const files = {
      mac: `reeve-${v}-arm64.dmg`,
      "win-x64": `reeve-setup-${v}-amd64.exe`,
      "win-arm64": `reeve-setup-${v}-arm64.exe`,
      linux: `reeve-${v}-linux-amd64.tar.gz`
    };

    document.querySelectorAll(".version-chip, [data-reeve-version]").forEach((el) => {
      el.textContent = el.hasAttribute("data-version-raw") ? v : `v${v}`;
    });

    document.querySelectorAll("[data-download-file]").forEach((el) => {
      const k = el.getAttribute("data-download-file");
      if (files[k]) el.textContent = files[k];
    });

    document.querySelectorAll("[data-download-link]").forEach((el) => {
      const k = el.getAttribute("data-download-link");
      if (files[k]) el.setAttribute("href", `${base}/${files[k]}`);
    });

    document.querySelectorAll("[data-plugin-count]").forEach((el) => {
      const mode = el.getAttribute("data-plugin-count");
      if (mode === "tools") el.textContent = String(liveState.pluginTools);
      else if (mode === "themes") el.textContent = String(liveState.pluginThemes);
      else el.textContent = String(liveState.pluginTotal);
    });
  }

  function syncOSDownloads() {
    const btn = document.getElementById("heroPrimaryDownload");
    const lbl = document.getElementById("heroDownloadLabel");
    const heroCmd = document.getElementById("heroInstallCmd");
    const v = liveState.version;
    const base = releaseDownloadBase();

    document.querySelectorAll("[data-platform-card]").forEach((card) => {
      card.classList.toggle("is-detected", card.getAttribute("data-platform-card") === detectedPlatform);
    });

    if (btn && lbl) {
      if (detectedPlatform === "win-x64") {
        btn.href = `${base}/reeve-setup-${v}-amd64.exe`;
        lbl.textContent = t("hero.downloadWin");
        if (heroCmd) heroCmd.textContent = CLI_COMMANDS.windows;
      } else if (detectedPlatform === "linux") {
        btn.href = `${base}/reeve-${v}-linux-amd64.tar.gz`;
        lbl.textContent = t("hero.downloadLinux");
        if (heroCmd) heroCmd.textContent = CLI_COMMANDS.unix;
      } else {
        btn.href = `${base}/reeve-${v}-arm64.dmg`;
        lbl.textContent = t("hero.downloadMac");
        if (heroCmd) heroCmd.textContent = CLI_COMMANDS.unix;
      }
    }
    syncVersionAndCountsUI();
  }

  // --------------------------------------------------------------------------
  // 2. Hero Real Screenshot Switcher, Lightbox, Harness Tabs & FAQ
  // --------------------------------------------------------------------------
  const shotTabs = document.querySelectorAll("[data-shot-tab]");
  const shotSlides = document.querySelectorAll("[data-shot-slide]");
  const figCodeEl = document.getElementById("heroFigCode");
  const figDescEl = document.getElementById("heroFigDesc");
  const heroZoomBtn = document.getElementById("heroShotZoom");

  function syncShotCaption(key) {
    const meta =
      (LOCALE && LOCALE.shotMeta && LOCALE.shotMeta[key]) ||
      (I18N.shotMeta && I18N.shotMeta[currentLang] && I18N.shotMeta[currentLang][key]) ||
      (I18N.shotMeta && I18N.shotMeta.en && I18N.shotMeta.en[key]);
    if (!meta) return;
    if (figCodeEl) figCodeEl.textContent = meta.fig;
    if (figDescEl) figDescEl.textContent = meta.desc;
  }

  function activateShot(key) {
    currentShotKey = key;
    shotTabs.forEach((btn) => {
      const active = btn.getAttribute("data-shot-tab") === key;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    shotSlides.forEach((slide) => {
      slide.classList.toggle("active", slide.getAttribute("data-shot-slide") === key);
    });
    syncShotCaption(key);
  }

  shotTabs.forEach((btn) => {
    btn.addEventListener("click", () => activateShot(btn.getAttribute("data-shot-tab")));
  });

  // Fullscreen Lightbox (needed on screenshot galleries AND plugin preview modals)
  let lightbox = document.getElementById("shotLightbox");
  if (!lightbox && (document.querySelector("[data-lightbox-group]") || document.getElementById("officialPluginCards"))) {
    lightbox = document.createElement("div");
    lightbox.id = "shotLightbox";
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.innerHTML = `
      <div class="lightbox-inner">
        <div class="lightbox-bar">
          <span id="lightboxCaption">Reeve Desktop · 2x Retina</span>
          <button type="button" class="lightbox-close" id="lightboxClose"></button>
        </div>
        <img id="lightboxImg" class="lightbox-img" src="" alt="Reeve Desktop Screenshot" />
      </div>
    `;
    document.body.appendChild(lightbox);
  }

  const lbImg = document.getElementById("lightboxImg");
  const lbCaption = document.getElementById("lightboxCaption");
  const lbClose = document.getElementById("lightboxClose");

  function openLightboxImage(src, alt, caption) {
    if (!lightbox || !lbImg || !src) return;
    lbImg.src = src;
    lbImg.alt = alt || "Reeve Preview";
    if (lbCaption) lbCaption.textContent = caption || alt || "Reeve Preview";
    if (lbClose) lbClose.textContent = t("common.closeEsc", "Close (ESC)");
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function openLightboxFromContainer(container) {
    if (!lightbox || !lbImg || !container) return;
    const isLight = htmlEl.getAttribute("data-theme") === "light";
    const img = container.querySelector(isLight ? "img.shot-light" : "img.shot-dark") || container.querySelector("img");
    if (!img) return;
    const capKey = isChineseLocale(currentLang) ? "data-lightbox-caption" : "data-lightbox-caption-en";
    const cap = container.getAttribute(capKey) || container.getAttribute("data-lightbox-caption") || img.alt || "Reeve Desktop";
    openLightboxImage(img.currentSrc || img.src, img.alt || "Reeve Desktop Screenshot", cap);
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    const modalOpen =
      (document.getElementById("pluginDetailModal") && document.getElementById("pluginDetailModal").classList.contains("open")) ||
      (document.getElementById("contributorDetailModal") && document.getElementById("contributorDetailModal").classList.contains("open"));
    if (!modalOpen) document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox-group]").forEach((el) => {
    el.addEventListener("click", () => {
      const activeSlide = el.querySelector(".shot-slide.active") || el;
      openLightboxFromContainer(activeSlide);
    });
  });

  if (heroZoomBtn) {
    heroZoomBtn.addEventListener("click", () => {
      const activeSlide = document.querySelector(".shot-slide.active");
      if (activeSlide) openLightboxFromContainer(activeSlide);
    });
  }
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

  // Harness 6-Pillar Tabs
  const harnessTabs = document.querySelectorAll("[data-harness-tab]");
  const harnessPanes = document.querySelectorAll("[data-harness-pane]");
  harnessTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-harness-tab");
      harnessTabs.forEach((tb) => tb.classList.toggle("active", tb === tab));
      harnessPanes.forEach((p) => p.classList.toggle("active", p.getAttribute("data-harness-pane") === key));
    });
  });

  // FAQ Accordion
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.toggle("open");
      const marker = btn.querySelector(".faq-marker");
      if (marker) marker.textContent = isOpen ? "[-]" : "[+]";
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Spotlight mouse tracking on Bento cells
  document.querySelectorAll(".bento-cell").forEach((cell) => {
    cell.addEventListener("pointermove", (e) => {
      const rect = cell.getBoundingClientRect();
      cell.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      cell.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // --------------------------------------------------------------------------
  // 3. Plugins Page: Real SVG Icons (85) + Search/Category + Detail Modal
  // --------------------------------------------------------------------------
  let rerenderPluginsUI = null;
  let mergeRemotePlugins = null;
  let rerenderContributorsUI = null;
  let pluginCatalogApi = null;
  let closeContributorModalRef = null;
  let activePluginModalId = null;
  let activePluginInstallOpen = false;

  const pluginGridEl = document.getElementById("officialPluginCards");
  if (pluginGridEl && Array.isArray(window.REEVE_OFFICIAL_PLUGINS)) {
    let allPlugins = window.REEVE_OFFICIAL_PLUGINS.slice();
    let pluginMap = new Map(allPlugins.map((p) => [p.id, p]));
    const catBar = document.getElementById("pluginCategoryBar");
    const quickFiltersEl = document.getElementById("pluginQuickFilters");
    const searchInput = document.getElementById("pluginSearchInput");
    const countEl = document.getElementById("pluginMatchCount");

    let categories = ["全部", ...Array.from(new Set(allPlugins.map((p) => p.category)))];
    let activeCategory = "全部";
    let activeQuickFilter = "";
    let searchQuery = "";

    // Build Frosted Detail Modal once
    const modalBackdrop = document.createElement("div");
    modalBackdrop.id = "pluginDetailModal";
    modalBackdrop.className = "plugin-modal-backdrop";
    modalBackdrop.setAttribute("role", "dialog");
    modalBackdrop.setAttribute("aria-modal", "true");
    modalBackdrop.innerHTML = `<div class="plugin-modal" id="pluginDetailContent"></div>`;
    document.body.appendChild(modalBackdrop);

    function closePluginModal() {
      modalBackdrop.classList.remove("open");
      activePluginModalId = null;
      activePluginInstallOpen = false;
      document.body.style.overflow = "";
    }

    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closePluginModal();
    });

    function catLabel(cat) {
      if (LOCALE && LOCALE.categoryMap && LOCALE.categoryMap[cat]) return LOCALE.categoryMap[cat];
      if (!isChineseLocale(currentLang) && I18N.categoryEn && I18N.categoryEn[cat]) return I18N.categoryEn[cat];
      return cat;
    }

    function pluginName(p) {
      return !isChineseLocale(currentLang) && p.nameEn ? p.nameEn : p.name;
    }

    function pluginDesc(p) {
      return !isChineseLocale(currentLang) && p.descriptionEn ? p.descriptionEn : p.description;
    }

    function slotLabel(slotId) {
      return (
        (LOCALE && LOCALE.slotNames && LOCALE.slotNames[slotId]) ||
        (I18N.slotNames && I18N.slotNames[currentLang] && I18N.slotNames[currentLang][slotId]) ||
        slotId
      );
    }

    function hasCjk(str) {
      return /[\u4e00-\u9fff]/.test(String(str || ""));
    }

    function humanizeId(id) {
      return String(id || "").replace(/[_-]+/g, " ").trim();
    }

    function formatCount(n, unitKey, enSingular, enPlural) {
      if (currentLang === "en") return `${n} ${n === 1 ? enSingular : enPlural}`;
      return `${n} ${t(unitKey, enPlural)}`;
    }

    function openPluginModal(pid, opts = {}) {
      const p = pluginMap.get(pid);
      if (!p) return;
      activePluginModalId = pid;
      if (typeof opts.focusInstall === "boolean") {
        activePluginInstallOpen = opts.focusInstall;
      }
      const pName = pluginName(p);
      const pDesc = pluginDesc(p);
      const installPrompt = `${t("plg.installPromptPrefix")}${p.id}`;
      const cliInstallCmd = p.external && p.sourceRegistryUrl
        ? `reeve plugin install ${p.id} --source ${p.sourceRegistryUrl}`
        : `reeve plugin install ${p.id}`;
      const registryUrl = p.sourceRegistryUrl || "https://github.com/MokitaStark/reeve-plugins";
      const sourceUrl =
        (p.sourceUrl && /^https:\/\//i.test(p.sourceUrl) ? p.sourceUrl : "") ||
        (p.homepage && /^https:\/\//i.test(p.homepage) ? p.homepage : "") ||
        `https://github.com/MokitaStark/reeve-plugins/tree/main/${encodeURIComponent(p.id)}`;
      const downloadPageHref = currentLang && currentLang !== "en" && SUPPORTED_SUBPATHS.has(currentLang) ? `/${currentLang}/download` : "/download";
      const content = document.getElementById("pluginDetailContent");
      const kindTag =
        p.kind === "theme"
          ? `<span class="tag tag-amber">theme</span>`
          : p.kind === "config"
            ? `<span class="tag tag-green">config</span>`
            : `<span class="tag tag-blue">worker</span>`;

      const iconHtml = p.icon
        ? `<img src="${escapeHtml(p.icon)}" alt="${escapeHtml(pName)}" class="${p.mono ? "is-mono" : ""}" />`
        : `<span class="mono" style="font-size:13px;">${escapeHtml(p.id.slice(0, 2).toUpperCase())}</span>`;

      // Static Vector UI Previews (Click to zoom in Lightbox)
      const previewSection = (p.previews && p.previews.length)
        ? `<div>
            <h4 class="pm-section-title"><span>${escapeHtml(t("plg.mPreview"))}</span><span>${p.previews.length}</span></h4>
            <div class="pm-preview-gallery">
              ${p.previews.map((src, idx) => `
                <button type="button" class="pm-preview-frame" data-pm-preview-src="${escapeHtml(src)}" data-pm-preview-alt="${escapeHtml(pName)} Preview ${idx + 1}" aria-label="${escapeHtml(pName)} ${escapeHtml(t("plg.clickZoom"))}">
                  <img src="${escapeHtml(src)}" alt="${escapeHtml(pName)} UI Preview" loading="lazy" />
                  <span class="pm-preview-zoom">${escapeHtml(t("plg.clickZoom"))}</span>
                </button>
              `).join("")}
            </div>
          </div>`
        : "";

      function renderSafeInlineMd(rawLine) {
        return escapeHtml(rawLine)
          .replace(/`([^`]+)`/g, "<code>$1</code>")
          .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      }

      function renderSafeDetailMd(mdText) {
        const lines = String(mdText || "").replace(/\r\n/g, "\n").split("\n");
        const out = [];
        let inList = false;
        const closeList = () => {
          if (inList) {
            out.push("</ul>");
            inList = false;
          }
        };
        for (let i = 0; i < lines.length; i++) {
          const trimmed = lines[i].trim();
          if (!trimmed) {
            closeList();
            continue;
          }
          const headingMatch = trimmed.match(/^#{1,4}\s+(.+)$/);
          if (headingMatch) {
            closeList();
            out.push(`<h5>${renderSafeInlineMd(headingMatch[1])}</h5>`);
            continue;
          }
          const listMatch = trimmed.match(/^[-*]\s+(.+)$/);
          if (listMatch) {
            if (!inList) {
              out.push("<ul>");
              inList = true;
            }
            out.push(`<li>${renderSafeInlineMd(listMatch[1])}</li>`);
            continue;
          }
          closeList();
          out.push(`<p>${renderSafeInlineMd(trimmed)}</p>`);
        }
        closeList();
        return out.join("");
      }

      // Bilingual Rich Detail (from locale/{zh,en}.json; non-Chinese locales use English detail)
      const nonZh = !isChineseLocale(currentLang);
      const rawDetail = nonZh ? (p.detailEn || "") : (p.detail || "");
      const detailHtml = rawDetail ? renderSafeDetailMd(rawDetail) : "";
      const detailSection = detailHtml
        ? `<div>
            <h4 class="pm-section-title"><span>${escapeHtml(t("plg.mDetail"))}</span>${p.locales && p.locales.length ? `<span>${escapeHtml(p.locales.join(" / ").toUpperCase())}</span>` : ""}</h4>
            <div class="pm-detail-prose">${detailHtml}</div>
          </div>`
        : "";

      // Security Contract & Integrity Strip (permissionRisk + contractVersion + UTF-8 SHA-256)
      const riskVal = String(p.permissionRisk || "low").toLowerCase();
      const riskTagClass = riskVal === "high" ? "tag-red" : riskVal === "medium" ? "tag-amber" : "tag-green";
      const riskLabel = riskVal === "high" ? t("plg.riskHigh") : riskVal === "medium" ? t("plg.riskMedium") : t("plg.riskLow");
      const shaStr = String(p.sha256 || "").trim();
      const integritySection = (shaStr || p.permissionRisk)
        ? `<div>
            <h4 class="pm-section-title"><span>${escapeHtml(t("plg.mIntegrity"))}</span><span>Contract v${escapeHtml(String(p.contractVersion || 1))}</span></h4>
            <div class="pm-security-bar">
              <div class="pm-security-left">
                <span class="tag ${riskTagClass}">${escapeHtml(riskLabel)}</span>
                <span class="tag">Manifest v1</span>
                ${p.locales && p.locales.length >= 2 ? `<span class="tag tag-blue">ZH / EN</span>` : ""}
              </div>
              ${shaStr ? `
                <div class="pm-sha-wrap">
                  <span>SHA-256</span>
                  <code title="${escapeHtml(shaStr)}">${escapeHtml(shaStr.slice(0, 14))}…</code>
                  <button type="button" class="copy-mini-btn" data-pm-copy="${escapeHtml(shaStr)}">${escapeHtml(t("common.copy"))}</button>
                </div>` : ""}
            </div>
          </div>`
        : "";

      // Unified Platform Auth Section (manifest.auth)
      const authSection = (p.auth && Array.isArray(p.auth.methods) && p.auth.methods.length)
        ? (() => {
            const safeDocsUrl = p.auth.docsUrl && /^https:\/\//i.test(p.auth.docsUrl) ? p.auth.docsUrl : "";
            const authSummary = nonZh && hasCjk(p.auth.summary) ? "" : (p.auth.summary || "");
            return `<div>
              <h4 class="pm-section-title">
                <span>${escapeHtml(t("plg.mAuth"))}</span>
                ${safeDocsUrl ? `<a href="${escapeHtml(safeDocsUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent); text-transform:none; letter-spacing:0;">${escapeHtml(t("plg.authDocs"))}</a>` : `<span>${p.auth.methods.length}</span>`}
              </h4>
              ${authSummary ? `<p class="pm-auth-summary">${escapeHtml(authSummary)}</p>` : ""}
              <div class="pm-tools-list">
                ${p.auth.methods.map((m) => {
                  const typeLabel =
                    m.type === "oauth2"
                      ? t("plg.authOauth")
                      : m.type === "cli_session"
                        ? t("plg.authCli")
                        : t("plg.authToken");
                  const typeClass = m.type === "oauth2" ? "tag-blue" : m.type === "cli_session" ? "tag-green" : "tag-amber";
                  const methodTitle = nonZh && hasCjk(m.label)
                    ? (m.provider ? `${typeLabel} (${m.provider})` : typeLabel)
                    : (m.label || typeLabel);
                  const metaParts = [];
                  if (m.provider) metaParts.push(`CLI: ${m.provider}`);
                  if (m.scopesCount) metaParts.push(`${m.scopesCount} OAuth scopes`);
                  if (m.envNames && m.envNames.length) metaParts.push(m.envNames.join(" · "));
                  return `
                  <div class="pm-tool-card">
                    <div class="pm-tool-head">
                      <span class="pm-tool-name">${escapeHtml(methodTitle)}</span>
                      <span class="tag ${typeClass}">${escapeHtml(typeLabel)}</span>
                    </div>
                    ${metaParts.length ? `<div class="pm-tool-desc mono" style="font-size:11.5px;">${escapeHtml(metaParts.join(" · "))}</div>` : ""}
                  </div>`;
                }).join("")}
              </div>
            </div>`;
          })()
        : "";

      // Declarative ConfigSchema Section
      const cfgFields = p.configSchema && Array.isArray(p.configSchema.fields) ? p.configSchema.fields : [];
      const configSection = cfgFields.length
        ? `<div>
            <h4 class="pm-section-title"><span>${escapeHtml(t("plg.mConfig"))}</span><span>${cfgFields.length}</span></h4>
            <div class="pm-tools-list">
              ${cfgFields.map((f) => {
                const desc = nonZh && hasCjk(f.description)
                  ? `${humanizeId(f.key)} (${f.type})`
                  : (f.description || "");
                const defText = f.default !== null && f.default !== undefined ? `default: ${JSON.stringify(f.default)}` : "";
                return `
                <div class="pm-tool-card">
                  <div class="pm-tool-head">
                    <span class="pm-tool-name">${escapeHtml(f.key)}</span>
                    <div style="display:inline-flex; align-items:center; gap:6px;">
                      ${defText ? `<span class="pm-config-default">${escapeHtml(defText)}</span>` : ""}
                      <span class="tag">${escapeHtml(f.type || "string")}</span>
                    </div>
                  </div>
                  ${desc ? `<div class="pm-tool-desc">${escapeHtml(desc)}</div>` : ""}
                </div>`;
              }).join("")}
            </div>
          </div>`
        : "";

      // Declared Inter-Plugin Dependencies
      const depsSection = (p.dependencies && p.dependencies.length)
        ? `<div>
            <h4 class="pm-section-title"><span>${escapeHtml(t("plg.mDeps"))}</span><span>${p.dependencies.length}</span></h4>
            <div class="pm-pills">
              ${p.dependencies.map((d) => `
                <button type="button" class="tag ${d.optional ? "" : "tag-blue"} tag-btn" data-pm-jump-dep="${escapeHtml(d.pluginId)}">
                  ${escapeHtml(d.pluginId)} ${escapeHtml(d.versionRange || "*")}${d.optional ? " (optional)" : ""}
                </button>
              `).join("")}
            </div>
          </div>`
        : "";

      const slotsSection = (p.slots && p.slots.length)
        ? `<div>
            <h4 class="pm-section-title"><span>${escapeHtml(t("plg.mSlots"))}</span><span>${p.slots.length}</span></h4>
            <div class="pm-tools-list">
              ${p.slots.map((s) => {
                const rawDesc = s.title ? `${s.title}${s.description ? ` — ${s.description}` : ""}` : (s.description || "");
                const displayDesc = nonZh && hasCjk(rawDesc)
                  ? `Native ${slotLabel(s.slot)} panel (${humanizeId(s.id || s.slot)})`
                  : rawDesc;
                return `
                <div class="pm-tool-card">
                  <div class="pm-tool-head">
                    <span class="pm-tool-name">${escapeHtml(s.slot)}</span>
                    <span class="tag">${escapeHtml(slotLabel(s.slot))}</span>
                  </div>
                  ${displayDesc ? `<div class="pm-tool-desc">${escapeHtml(displayDesc)}</div>` : ""}
                </div>`;
              }).join("")}
            </div>
          </div>`
        : "";

      const toolsSection = (p.tools && p.tools.length)
        ? `<div>
            <h4 class="pm-section-title"><span>${escapeHtml(t("plg.mTools"))}</span><span>${p.tools.length}</span></h4>
            <div class="pm-tools-list">
              ${p.tools.map((tl) => {
                const displayDesc = nonZh && hasCjk(tl.description)
                  ? `${tl.readOnly ? "Read-only" : "Controlled write"} tool · ${humanizeId(tl.name)}`
                  : (tl.description || "");
                return `
                <div class="pm-tool-card">
                  <div class="pm-tool-head">
                    <span class="pm-tool-name">${escapeHtml(tl.name)}</span>
                    ${tl.readOnly
                      ? `<span class="tag tag-green">${escapeHtml(t("plg.readOnly"))}</span>`
                      : `<span class="tag tag-amber">${escapeHtml(t("plg.write"))}</span>`}
                  </div>
                  ${displayDesc ? `<div class="pm-tool-desc">${escapeHtml(displayDesc)}</div>` : ""}
                </div>`;
              }).join("")}
            </div>
          </div>`
        : "";

      const skillsSection = (p.skills && p.skills.length)
        ? `<div>
            <h4 class="pm-section-title"><span>${escapeHtml(t("plg.mSkills"))}</span><span>${p.skills.length}</span></h4>
            <div class="pm-tools-list">
              ${p.skills.map((sk) => {
                const displayDesc = nonZh && hasCjk(sk.description)
                  ? `Bundled agent skill · ${humanizeId(sk.name)}`
                  : (sk.description || "");
                return `
                <div class="pm-tool-card">
                  <div class="pm-tool-head"><span class="pm-tool-name">${escapeHtml(sk.name)}</span><span class="tag tag-blue">SKILL</span></div>
                  ${displayDesc ? `<div class="pm-tool-desc">${escapeHtml(displayDesc)}</div>` : ""}
                </div>`;
              }).join("")}
            </div>
          </div>`
        : "";

      const themesSection = (p.themes && p.themes.length)
        ? `<div>
            <h4 class="pm-section-title"><span>${escapeHtml(t("plg.mThemes"))}</span><span>${p.themes.length}</span></h4>
            <div class="pm-pills">
              ${p.themes.map((th) => `
                <span class="tag">
                  <span style="width:9px;height:9px;border-radius:50%;background:${escapeHtml(th.accentDark || th.accentLight || "#0a84ff")};display:inline-block;"></span>
                  ${escapeHtml(nonZh && hasCjk(th.name) ? (p.nameEn || th.id) : th.name)}
                </span>
              `).join("")}
            </div>
          </div>`
        : "";

      const permsSection = (p.permissions && p.permissions.length)
        ? `<div>
            <h4 class="pm-section-title"><span>${escapeHtml(t("plg.mPerms"))}</span><span>${p.permissions.length}</span></h4>
            <div class="pm-pills">
              ${p.permissions.map((perm) => `<span class="perm-badge">${escapeHtml(perm)}</span>`).join("")}
            </div>
          </div>`
        : "";

      const activeReqs = nonZh && p.runtimeRequirementsEn && p.runtimeRequirementsEn.length
        ? p.runtimeRequirementsEn
        : p.runtimeRequirements;

      const reqsSection = (activeReqs && activeReqs.length)
        ? `<div>
            <h4 class="pm-section-title"><span>${escapeHtml(t("plg.mReqs"))}</span></h4>
            <ul class="spec-list" style="margin:0;">
              ${activeReqs.map((req) => `<li><span class="spec-check">•</span><span>${escapeHtml(req)}</span></li>`).join("")}
            </ul>
          </div>`
        : "";

      content.innerHTML = `
        <div class="plugin-modal-head">
          <div class="plugin-modal-title-row">
            <div class="plugin-modal-icon">${iconHtml}</div>
            <div>
              <h3 class="plugin-modal-name">${escapeHtml(pName)}</h3>
              <div class="plugin-modal-meta">
                <span>${escapeHtml(p.id)}</span>
                <span>·</span>
                <span>v${escapeHtml(p.version)}</span>
                <span>·</span>
                <span>${escapeHtml(catLabel(p.category))}</span>
                <span>·</span>
                <span>Reeve ${escapeHtml(p.reeveVersion)}</span>
                ${kindTag}
                ${p.external ? `<span class="tag tag-green">Community</span>` : ""}
              </div>
            </div>
          </div>
          <button type="button" class="plugin-modal-close" id="pmCloseBtn" aria-label="Close">×</button>
        </div>

        <div class="plugin-modal-body" id="pmModalBody">
          <p class="plugin-modal-desc">${escapeHtml(pDesc)}</p>

          <div class="pm-install-box" id="pmInstallBox" ${activePluginInstallOpen ? "" : "hidden"}>
            <div class="pm-install-head">
              <span class="pm-install-title">${escapeHtml(t("plg.installBoxTitle"))}</span>
              <a href="${escapeHtml(downloadPageHref)}" class="btn btn-secondary btn-sm">${escapeHtml(t("plg.downloadApp"))}</a>
            </div>
            <div class="pm-install-steps">
              <div class="pm-install-row">
                <div class="pm-install-row-text">
                  <span class="pm-install-row-label">${escapeHtml(t("plg.installMethod1"))}</span>
                  <code>${escapeHtml(installPrompt)}</code>
                </div>
                <button type="button" class="copy-mini-btn" data-pm-copy="${escapeHtml(installPrompt)}">${escapeHtml(t("common.copy"))}</button>
              </div>
              <div class="pm-install-row">
                <div class="pm-install-row-text">
                  <span class="pm-install-row-label">${escapeHtml(t("plg.installMethodCli"))}</span>
                  <code>${escapeHtml(cliInstallCmd)}</code>
                </div>
                <button type="button" class="copy-mini-btn" data-pm-copy="${escapeHtml(cliInstallCmd)}">${escapeHtml(t("common.copy"))}</button>
              </div>
              <div class="pm-install-row">
                <div class="pm-install-row-text">
                  <span class="pm-install-row-label">${escapeHtml(t("plg.installMethod2"))}</span>
                  <code>${escapeHtml(p.id)}</code>
                </div>
                <button type="button" class="copy-mini-btn" data-pm-copy="${escapeHtml(p.id)}">${escapeHtml(t("common.copy"))}</button>
              </div>
              <div class="pm-install-row">
                <div class="pm-install-row-text">
                  <span class="pm-install-row-label">${escapeHtml(t("plg.installMethod3"))}</span>
                  <code>${escapeHtml(registryUrl)}</code>
                </div>
                <button type="button" class="copy-mini-btn" data-pm-copy="${escapeHtml(registryUrl)}">${escapeHtml(t("common.copy"))}</button>
              </div>
            </div>
          </div>

          ${previewSection}
          ${detailSection}
          ${integritySection}
          ${authSection}
          ${configSection}
          ${depsSection}
          ${reqsSection}
          ${slotsSection}
          ${toolsSection}
          ${skillsSection}
          ${themesSection}
          ${permsSection}
        </div>

        <div class="plugin-modal-foot">
          <span>${escapeHtml(t("plg.mInstallTip"))}</span>
          <div class="plugin-modal-foot-actions">
            <a href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">${escapeHtml(t("plg.mSource"))}</a>
            <button type="button" class="btn btn-primary btn-sm" id="pmInstallToggleBtn">${escapeHtml(t("plg.installNow"))}</button>
          </div>
        </div>
      `;

      const closeBtn = document.getElementById("pmCloseBtn");
      if (closeBtn) closeBtn.addEventListener("click", closePluginModal);

      const installToggleBtn = document.getElementById("pmInstallToggleBtn");
      const installBox = document.getElementById("pmInstallBox");
      const modalBody = document.getElementById("pmModalBody");
      if (installToggleBtn && installBox) {
        installToggleBtn.addEventListener("click", () => {
          activePluginInstallOpen = !activePluginInstallOpen;
          installBox.hidden = !activePluginInstallOpen;
          if (activePluginInstallOpen && modalBody) {
            modalBody.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      }

      content.querySelectorAll("[data-pm-copy]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          copyTextWithFeedback(btn.getAttribute("data-pm-copy") || "", btn);
        });
      });

      content.querySelectorAll("[data-pm-preview-src]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const src = btn.getAttribute("data-pm-preview-src");
          const alt = btn.getAttribute("data-pm-preview-alt") || pName;
          openLightboxImage(src, alt, `${pName} · ${t("plg.mPreview")}`);
        });
      });

      content.querySelectorAll("[data-pm-jump-dep]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const depId = btn.getAttribute("data-pm-jump-dep");
          if (depId && pluginMap.has(depId)) {
            openPluginModal(depId, { focusInstall: false });
          }
        });
      });

      modalBackdrop.classList.add("open");
      document.body.style.overflow = "hidden";
      if (activePluginInstallOpen && modalBody) modalBody.scrollTop = 0;
    }

    function renderQuickFilters() {
      if (!quickFiltersEl) return;
      const authCount = allPlugins.filter((p) => p.auth && p.auth.methods && p.auth.methods.length).length;
      const previewCount = allPlugins.filter((p) => p.previews && p.previews.length).length;
      const configCount = allPlugins.filter((p) => p.configSchema && p.configSchema.fields && p.configSchema.fields.length).length;
      const defs = [
        { key: "auth", label: t("plg.filterAuth"), count: authCount },
        { key: "preview", label: t("plg.filterPreview"), count: previewCount },
        { key: "config", label: t("plg.filterConfig"), count: configCount }
      ].filter((d) => d.count > 0);
      quickFiltersEl.innerHTML = defs
        .map(
          (d) => `<button type="button" class="quick-filter-chip${activeQuickFilter === d.key ? " active" : ""}" data-qf="${d.key}" aria-pressed="${activeQuickFilter === d.key}"><span>${escapeHtml(d.label)}</span><span class="qf-count">${d.count}</span></button>`
        )
        .join("");
      quickFiltersEl.querySelectorAll("[data-qf]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.getAttribute("data-qf") || "";
          activeQuickFilter = activeQuickFilter === key ? "" : key;
          renderQuickFilters();
          renderPluginCards();
        });
      });
    }

    function renderCategoryBar() {
      renderQuickFilters();
      if (!catBar) return;
      catBar.innerHTML = "";
      categories.forEach((cat) => {
        const count = cat === "全部" ? allPlugins.length : allPlugins.filter((p) => p.category === cat).length;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `filter-pill${cat === activeCategory ? " active" : ""}`;
        btn.textContent = `${catLabel(cat)} (${count})`;
        btn.addEventListener("click", () => {
          activeCategory = cat;
          renderCategoryBar();
          renderPluginCards();
        });
        catBar.appendChild(btn);
      });
    }

    function renderPluginCards() {
      const q = searchQuery.trim().toLowerCase();
      const list = allPlugins.filter((p) => {
        const catOk = activeCategory === "全部" || p.category === activeCategory;
        if (!catOk) return false;
        if (activeQuickFilter === "auth" && !(p.auth && p.auth.methods && p.auth.methods.length)) return false;
        if (activeQuickFilter === "preview" && !(p.previews && p.previews.length)) return false;
        if (activeQuickFilter === "config" && !(p.configSchema && p.configSchema.fields && p.configSchema.fields.length)) return false;
        if (!q) return true;
        const toolHit = (p.tools || []).some((tl) => tl.name.toLowerCase().includes(q));
        const tagHit = (p.tags || []).some((tg) => String(tg).toLowerCase().includes(q));
        const authHit =
          p.auth &&
          Array.isArray(p.auth.methods) &&
          p.auth.methods.some(
            (m) =>
              String(m.type || "").toLowerCase().includes(q) ||
              String(m.provider || "").toLowerCase().includes(q) ||
              String(m.label || "").toLowerCase().includes(q)
          );
        return (
          p.id.toLowerCase().includes(q) ||
          p.name.toLowerCase().includes(q) ||
          (p.nameEn && p.nameEn.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q) ||
          catLabel(p.category).toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.descriptionEn && p.descriptionEn.toLowerCase().includes(q)) ||
          toolHit ||
          tagHit ||
          authHit
        );
      });

      if (countEl) countEl.textContent = `${list.length} / ${allPlugins.length}`;

      if (!list.length) {
        pluginGridEl.innerHTML = `<div style="grid-column:1/-1; padding:32px; text-align:center; color:var(--text-muted); border:1px dashed var(--hairline); border-radius:var(--r-md);">${escapeHtml(t("plg.empty"))}</div>`;
        return;
      }

      pluginGridEl.innerHTML = list
        .map((p) => {
          const pName = pluginName(p);
          const pDesc = pluginDesc(p);
          const kindTag =
            p.kind === "theme"
              ? `<span class="tag tag-amber">theme</span>`
              : p.kind === "config"
                ? `<span class="tag tag-green">config</span>`
                : `<span class="tag tag-blue">worker</span>`;

          const monogram = escapeHtml(String(p.id || "PL").slice(0, 2).toUpperCase());
          const iconHtml = p.icon
            ? `<div class="plugin-icon-box" data-monogram="${monogram}"><img src="${escapeHtml(p.icon)}" alt="${escapeHtml(pName)}" loading="lazy" class="${p.mono ? "is-mono" : ""}" /></div>`
            : `<div class="plugin-icon-box"><span class="mono" style="font-size:12px;font-weight:600;color:var(--text-secondary);">${monogram}</span></div>`;

          const stats = [];
          if (p.tools && p.tools.length) stats.push(formatCount(p.tools.length, "plg.toolsCount", "tool", "tools"));
          if (p.slots && p.slots.length) stats.push(formatCount(p.slots.length, "plg.slotsCount", "slot", "slots"));
          else if (p.slotsCount) stats.push(formatCount(p.slotsCount, "plg.slotsCount", "slot", "slots"));
          if (p.themes && p.themes.length) stats.push(formatCount(p.themes.length, "plg.themesCount", "theme", "themes"));
          if (!stats.length && p.skills && p.skills.length) stats.push(formatCount(p.skills.length, "plg.mSkills", "skill", "skills"));
          else if (!stats.length && p.skillsCount) stats.push(formatCount(p.skillsCount, "plg.mSkills", "skill", "skills"));

          const capPills = [];
          if (p.auth && p.auth.methods && p.auth.methods.length) {
            capPills.push(`<span class="plugin-cap-pill is-auth">${escapeHtml(t("plg.badgeAuth"))}</span>`);
          }
          if (p.previews && p.previews.length) {
            capPills.push(`<span class="plugin-cap-pill is-preview">${escapeHtml(t("plg.badgePreview"))}</span>`);
          }
          if (p.configSchema && p.configSchema.fields && p.configSchema.fields.length) {
            capPills.push(`<span class="plugin-cap-pill">${escapeHtml(t("plg.badgeConfig"))}</span>`);
          }

          return `
            <article class="plugin-card" data-plugin-id="${escapeHtml(p.id)}" tabindex="0" role="button" aria-label="${escapeHtml(pName)}">
              <div class="plugin-card-head">
                <div class="plugin-card-head-left">
                  ${iconHtml}
                  <div class="plugin-card-title-wrap">
                    <div class="plugin-card-name">${escapeHtml(pName)}</div>
                    <div class="plugin-card-id">${escapeHtml(p.id)} · v${escapeHtml(p.version)} · ${escapeHtml(catLabel(p.category))}</div>
                  </div>
                </div>
                ${kindTag}
              </div>
              <p class="plugin-card-desc">${escapeHtml(pDesc)}</p>
              ${capPills.length ? `<div class="plugin-card-badges">${capPills.join("")}</div>` : ""}
              <div class="plugin-card-footer">
                <span>${escapeHtml(stats.join(" · "))}</span>
                <div class="plugin-card-actions">
                  <span class="plugin-card-more">${escapeHtml(t("plg.viewDetail"))}</span>
                  <button type="button" class="plugin-install-mini" data-install-plugin="${escapeHtml(p.id)}">${escapeHtml(t("plg.install"))}</button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      pluginGridEl.querySelectorAll(".plugin-card[data-plugin-id]").forEach((card) => {
        const pid = card.getAttribute("data-plugin-id");
        card.addEventListener("click", () => openPluginModal(pid, { focusInstall: false }));
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openPluginModal(pid, { focusInstall: false });
          }
        });
      });

      pluginGridEl.querySelectorAll("[data-install-plugin]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          openPluginModal(btn.getAttribute("data-install-plugin"), { focusInstall: true });
        });
      });

      // Graceful monogram fallback if an external repo plugin has no icon.svg (zero broken images)
      pluginGridEl.querySelectorAll("[data-monogram] img").forEach((img) => {
        img.addEventListener("error", () => {
          const box = img.parentElement;
          if (!box) return;
          const mono = box.getAttribute("data-monogram") || "PL";
          box.innerHTML = `<span class="mono" style="font-size:12px;font-weight:600;color:var(--text-secondary);">${escapeHtml(mono)}</span>`;
        }, { once: true });
      });
    }

    // Wire spotlight cards on plugins.html to open detail modal directly
    document.querySelectorAll("[data-open-plugin]").forEach((el) => {
      const pid = el.getAttribute("data-open-plugin");
      el.addEventListener("click", () => openPluginModal(pid, { focusInstall: false }));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPluginModal(pid, { focusInstall: false });
        }
      });
    });

    document.querySelectorAll(".new-plugin-spotlight [data-install-plugin]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openPluginModal(btn.getAttribute("data-install-plugin"), { focusInstall: true });
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        renderPluginCards();
      });
    }

    mergeRemotePlugins = (remoteList) => {
      if (!Array.isArray(remoteList) || !remoteList.length) return;
      const merged = remoteList.map((rp) => {
        const local = pluginMap.get(rp.id);
        if (local) {
          return {
            ...local,
            name: rp.name || local.name,
            version: rp.version || local.version,
            reeveVersion: rp.reeveVersion || local.reeveVersion,
            kind: rp.kind || local.kind,
            category: rp.category || local.category,
            description: rp.description || local.description,
            author: rp.author || local.author || "Reeve Official",
            addedAt: rp.addedAt || local.addedAt || "2026-11-30T12:00:00+08:00",
            permissions: Array.isArray(rp.permissions) ? rp.permissions : local.permissions,
            permissionRisk: rp.permissionRisk || local.permissionRisk || "low",
            sha256: rp.sha256 || local.sha256 || "",
            contractVersion: rp.contractVersion || local.contractVersion || 1,
            sourceUrl: rp.sourceUrl || local.sourceUrl || "",
            sourceRepo: rp.sourceRepo || local.sourceRepo || "",
            sourceRegistryUrl: rp.sourceRegistryUrl || local.sourceRegistryUrl || "",
            githubOwner: rp.githubOwner || local.githubOwner || "",
            external: Boolean(rp.external),
            runtimeRequirements: Array.isArray(rp.runtimeRequirements) ? rp.runtimeRequirements : local.runtimeRequirements
          };
        }

        // Hydrate full registry.json fields directly for community / external repo JSON entries
        const locEn = rp.locales && (rp.locales.en || rp.locales["en-US"]);
        const locZh = rp.locales && (rp.locales.zh || rp.locales["zh-CN"]);
        const regTools = Array.isArray(rp.tools)
          ? rp.tools.map((tl) => ({
              name: tl.name || "",
              description: tl.description || "",
              readOnly: Boolean(tl.readOnly)
            }))
          : [];
        const regAuthMethods = Array.isArray(rp.authMethods) && rp.authMethods.length
          ? {
              summary: "",
              docsUrl: rp.homepage || rp.sourceUrl || "",
              defaultMethod: rp.authMethods[0],
              methods: rp.authMethods.map((mt) => ({
                type: String(mt),
                id: String(mt),
                label: String(mt),
                provider: "",
                scopesCount: 0,
                envNames: []
              }))
            }
          : null;
        const canFetchManifest = Boolean(rp.path || (rp.sourceRepo && rp.external));

        return {
          id: rp.id,
          name: (locZh && locZh.name) || rp.name || rp.id,
          nameEn: (locEn && locEn.name) || rp.nameEn || rp.name || rp.id,
          version: rp.version || "1.0.0",
          reeveVersion: rp.reeveVersion || (rp.engines && rp.engines.reeve) || ">=0.1.020",
          contractVersion: rp.contractVersion || 1,
          kind: rp.kind || "worker",
          category: rp.category || "基础设施",
          tags: Array.isArray(rp.tags) ? rp.tags : [],
          description: (locZh && locZh.description) || rp.description || "",
          descriptionEn: (locEn && locEn.description) || rp.descriptionEn || rp.description || "",
          detail: (locZh && locZh.detail) || "",
          detailEn: (locEn && locEn.detail) || "",
          locales: rp.locales && typeof rp.locales === "object" ? Object.keys(rp.locales) : [],
          author: rp.author || rp.githubOwner || "Reeve Official",
          githubOwner: rp.githubOwner || "",
          homepage: rp.homepage || "",
          downloadUrl: rp.downloadUrl || "",
          sourceUrl: rp.sourceUrl || rp.homepage || "",
          sourceRepo: rp.sourceRepo || "",
          sourceBranch: rp.sourceBranch || "main",
          sourceSubpath: rp.sourceSubpath || "",
          sourceRegistryUrl: rp.sourceRegistryUrl || "",
          external: Boolean(rp.external),
          addedAt: rp.addedAt || rp.updatedAt || new Date().toISOString(),
          permissions: Array.isArray(rp.permissions) ? rp.permissions : [],
          permissionRisk: rp.permissionRisk || "low",
          sha256: rp.sha256 || "",
          runtimeRequirements: Array.isArray(rp.runtimeRequirements) ? rp.runtimeRequirements : [],
          featured: Boolean(rp.featured),
          icon: rp.resolvedIconUrl || (rp.path ? `/api/plugin-asset?id=${encodeURIComponent(rp.id)}&file=icon.svg` : ""),
          mono: false,
          auth: regAuthMethods,
          tools: regTools,
          slots: [],
          slotsCount: Number(rp.slotsCount) || 0,
          skills: [],
          skillsCount: Number(rp.skillsCount) || 0,
          themes: [],
          _remoteManifestPending: canFetchManifest && !regTools.length
        };
      });
      allPlugins = merged;
      pluginMap = new Map(allPlugins.map((p) => [p.id, p]));
      categories = ["全部", ...Array.from(new Set(allPlugins.map((p) => p.category)))];
      if (!categories.includes(activeCategory)) activeCategory = "全部";
      renderCategoryBar();
      renderPluginCards();
      if (rerenderContributorsUI) rerenderContributorsUI(true);
      if (activePluginModalId && pluginMap.has(activePluginModalId)) {
        openPluginModal(activePluginModalId);
      }
    };

    // Hydrate newly added remote plugins on modal open (supports both official & external GitHub repos)
    const origOpenPluginModal = openPluginModal;
    openPluginModal = (pid, opts = {}) => {
      origOpenPluginModal(pid, opts);
      const target = pluginMap.get(pid);
      if (target && target._remoteManifestPending) {
        target._remoteManifestPending = false;
        const qs = new URLSearchParams({ id: pid, file: "reeve.plugin.json" });
        if (target.external && target.sourceRepo) {
          qs.set("repo", target.sourceRepo);
          if (target.sourceBranch) qs.set("branch", target.sourceBranch);
          if (target.sourceSubpath) qs.set("subpath", target.sourceSubpath);
        }
        fetch(`/api/plugin-asset?${qs.toString()}`)
          .then((r) => (r.ok ? r.json() : null))
          .then((mf) => {
            if (!mf) return;
            if (Array.isArray(mf.tools)) {
              target.tools = mf.tools.map((tl) => ({
                name: tl.name || "",
                description: tl.description || "",
                readOnly: Boolean(tl.readOnly)
              }));
            }
            if (Array.isArray(mf.slots)) {
              target.slots = mf.slots.map((s) => ({
                slot: s.slot || "",
                id: s.id || "",
                title: s.title || "",
                description: s.description || ""
              }));
            }
            if (Array.isArray(mf.skills)) {
              target.skills = mf.skills.map((sk) => ({
                name: sk.name || "",
                description: sk.description || ""
              }));
            }
            if (Array.isArray(mf.themes)) {
              target.themes = mf.themes.map((th) => ({
                id: th.id || "",
                name: th.name || th.id || "",
                accentDark: (th.dark && th.dark.accent) || "",
                accentLight: (th.light && th.light.accent) || ""
              }));
            }
            if (mf.auth && Array.isArray(mf.auth.methods) && mf.auth.methods.length) {
              target.auth = {
                summary: mf.auth.summary || "",
                docsUrl: mf.auth.docsUrl || "",
                defaultMethod: mf.auth.defaultMethod || "",
                methods: mf.auth.methods.map((m) => ({
                  type: m.type || "",
                  id: m.id || m.type || "",
                  label: m.label || m.type || "",
                  provider: (m.cli && m.cli.provider) || "",
                  scopesCount: (m.oauth && Array.isArray(m.oauth.scopes)) ? m.oauth.scopes.length : 0,
                  envNames: Array.isArray(m.fields) ? m.fields.map((f) => f.env || f.key || "").filter(Boolean) : []
                }))
              };
            }
            if (mf.configSchema && Array.isArray(mf.configSchema.fields) && mf.configSchema.fields.length) {
              target.configSchema = {
                summary: mf.configSchema.summary || "",
                fields: mf.configSchema.fields.map((f) => ({
                  key: f.key || "",
                  label: f.label || f.key || "",
                  description: f.description || "",
                  type: f.type || "string",
                  required: Boolean(f.required),
                  default: f.default !== undefined ? f.default : null
                }))
              };
            }
            if (Array.isArray(mf.dependencies) && mf.dependencies.length) {
              target.dependencies = mf.dependencies.map((d) => ({
                pluginId: d.pluginId || "",
                versionRange: d.versionRange || "*",
                optional: Boolean(d.optional)
              }));
            }
            if (Array.isArray(mf.previews) && mf.previews.includes("previews/panel.svg")) {
              target.previews = [`/api/plugin-asset?id=${encodeURIComponent(pid)}&file=previews%2Fpanel.svg`];
            }
            renderCategoryBar();
            renderPluginCards();
            if (activePluginModalId === pid) origOpenPluginModal(pid);
          })
          .catch(() => {});
      }
    };

    pluginCatalogApi = {
      getPlugins: () => allPlugins.slice(),
      getPlugin: (pid) => pluginMap.get(pid) || null,
      openModal: (pid, opts) => openPluginModal(pid, opts),
      getName: (p) => pluginName(p),
      getDesc: (p) => pluginDesc(p),
      getCat: (cat) => catLabel(cat)
    };

    rerenderPluginsUI = () => {
      renderCategoryBar();
      renderPluginCards();
      if (activePluginModalId) openPluginModal(activePluginModalId);
    };

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (lightbox && lightbox.classList.contains("open")) {
          closeLightbox();
          return;
        }
        closePluginModal();
        if (closeContributorModalRef) closeContributorModalRef();
      }
    });
  } else {
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  // --------------------------------------------------------------------------
  // 4. Download Page CLI Tabs & Unified Copy
  // --------------------------------------------------------------------------
  const cliTabs = Array.from(document.querySelectorAll("[data-cli-os]"));
  const cliCode = document.getElementById("cliInstallCode");
  if (cliTabs.length && cliCode) {
    const activateCliTab = (tab, moveFocus = false) => {
      const key = tab.getAttribute("data-cli-os");
      cliTabs.forEach((tb) => {
        const selected = tb === tab;
        tb.classList.toggle("active", selected);
        tb.setAttribute("aria-selected", selected ? "true" : "false");
        tb.setAttribute("tabindex", selected ? "0" : "-1");
      });
      if (CLI_COMMANDS[key]) cliCode.textContent = CLI_COMMANDS[key];
      if (moveFocus) tab.focus();
    };
    cliTabs.forEach((tab, idx) => {
      tab.setAttribute("tabindex", tab.classList.contains("active") ? "0" : "-1");
      tab.addEventListener("click", () => activateCliTab(tab, false));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          activateCliTab(cliTabs[(idx + 1) % cliTabs.length], true);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          activateCliTab(cliTabs[(idx - 1 + cliTabs.length) % cliTabs.length], true);
        } else if (e.key === "Home") {
          e.preventDefault();
          activateCliTab(cliTabs[0], true);
        } else if (e.key === "End") {
          e.preventDefault();
          activateCliTab(cliTabs[cliTabs.length - 1], true);
        }
      });
    });
    if (detectedPlatform === "win-x64") {
      const winTab = document.querySelector('[data-cli-os="windows"]');
      if (winTab) activateCliTab(winTab, false);
    }
  }

  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetEl = document.getElementById(btn.getAttribute("data-copy-target"));
      if (!targetEl) return;
      const text = targetEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      btn.classList.add("is-copied");
      btn.textContent = t("common.copied", "Copied");
      showToast(t("toast.copied", "Copied"));
      setTimeout(() => {
        btn.classList.remove("is-copied");
        btn.textContent = t("common.copy", "Copy");
      }, 1500);
    });
  });

  // --------------------------------------------------------------------------
  // 5. Docs Page ScrollSpy & Scroll Reveal
  // --------------------------------------------------------------------------
  const docNavLinks = document.querySelectorAll(".docs-nav-link");
  const docSections = document.querySelectorAll(".doc-section[id]");
  if (docNavLinks.length && docSections.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            docNavLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    docSections.forEach((s) => spy.observe(s));
  }

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // --------------------------------------------------------------------------
  // 6. Full-Site Language Runtime (URL-driven subpath + dynamic live token sync)
  // --------------------------------------------------------------------------
  function applyLanguage(lang, forceStaticRewrite = false) {
    currentLang = lang || detectLocaleFromPage();
    localStorage.setItem("reeve-lang", currentLang);
    if (LOCALE && LOCALE.htmlLang) {
      htmlEl.lang = LOCALE.htmlLang;
    }
    const pageTitle =
      (LOCALE && LOCALE.titles && LOCALE.titles[pageId]) ||
      (I18N.titles && I18N.titles[currentLang] && I18N.titles[currentLang][pageId]);
    if (pageTitle) {
      document.title = interpolateTokens(pageTitle);
    }

    // Static HTML is already pre-rendered for the URL locale; only rewrite static nodes when live tokens change or forced
    if (forceStaticRewrite || !htmlEl.hasAttribute("data-locale")) {
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const val = t(el.getAttribute("data-i18n"));
        if (val) el.textContent = val;
      });

      document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const val = t(el.getAttribute("data-i18n-html"));
        if (val) el.innerHTML = val;
      });

      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const val = t(el.getAttribute("data-i18n-placeholder"));
        if (val) el.setAttribute("placeholder", val);
      });

      document.querySelectorAll("[data-lang-block]").forEach((el) => {
        const wantBlock = isChineseLocale(currentLang) ? "zh" : "en";
        el.hidden = el.getAttribute("data-lang-block") !== wantBlock;
      });
    }

    syncOSDownloads();
    syncShotCaption(currentShotKey);
    if (rerenderPluginsUI) rerenderPluginsUI();
    if (rerenderContributorsUI) rerenderContributorsUI();
  }

  // --------------------------------------------------------------------------
  // 7. Contributors & Plugins Chronological Reeve Logo Mosaic Wall
  // --------------------------------------------------------------------------
  const contribStageEl = document.getElementById("contribStage");
  const contribCanvas = document.getElementById("contribLogoCanvas");
  if (contribStageEl && contribCanvas) {
    const contribFrameEl = document.getElementById("contribWallFrame");
    const hudDateEl = document.getElementById("contribHudDate");
    const hudVerEl = document.getElementById("contribHudVer");
    const hudPeopleEl = document.getElementById("contribHudPeople");
    const hudPluginsEl = document.getElementById("contribHudPlugins");
    const feedEl = document.getElementById("contribArrivalFeed");
    const hoverCardEl = document.getElementById("contribHoverCard");
    const playBtn = document.getElementById("contribPlayBtn");
    const replayBtn = document.getElementById("contribReplayBtn");
    const fsBtn = document.getElementById("contribFsBtn");
    const histTrackEl = document.getElementById("contribHistTrack");
    const histBarsEl = document.getElementById("contribHistBars");
    const playheadEl = document.getElementById("contribPlayhead");

    const contribModalBackdrop = document.getElementById("contributorDetailModal");
    const contribModalHead = document.getElementById("contribModalHead");
    const contribModalBody = document.getElementById("contribModalBody");
    const contribModalFoot = document.getElementById("contribModalFoot");

    const ctx = contribCanvas.getContext("2d");
    const REDUCED_MOTION = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const DEFAULT_PAYLOAD = {
      totalCount: 1,
      contributors: [
        {
          login: "MokitaStark",
          avatarUrl: "https://avatars.githubusercontent.com/u/29447810?v=4&s=96",
          profileUrl: "https://github.com/MokitaStark",
          contributions: 12,
          maintainer: true,
          firstCommitAt: "2026-11-16T03:17:49Z",
          lastCommitAt: "2026-12-01T05:02:03Z"
        }
      ],
      timeline: [
        { date: "2026-11-16T03:17:49Z", version: "0.1.018", login: "MokitaStark", message: "init core plugins" },
        { date: "2026-11-28T07:03:25Z", version: "0.1.021", login: "MokitaStark", message: "initialize reeve-plugins" },
        { date: "2026-11-28T15:52:11Z", version: "0.1.025", login: "MokitaStark", message: "sync v0.1.025" },
        { date: "2026-11-30T05:10:49Z", version: "0.1.027", login: "MokitaStark", message: "sync v0.1.027" },
        { date: "2026-11-30T12:17:17Z", version: "0.1.028", login: "MokitaStark", message: "sync v0.1.028" },
        { date: "2026-12-01T05:02:03Z", version: "0.1.030", login: "MokitaStark", message: "sync v0.1.030" },
        { date: "2026-12-06T13:40:47Z", version: "0.1.050", login: "MokitaStark", message: "sync v0.1.050 (86 official plugins incl. aide-connectors)" }
      ]
    };

    const cachedContrib = readSessionCache("reeve-live-contributors-v2");
    let contribPayload =
      cachedContrib && Array.isArray(cachedContrib.contributors) && cachedContrib.contributors.length
        ? cachedContrib
        : DEFAULT_PAYLOAD;

    const WORLD_SIZE = 520;
    const HIST_BUCKETS = 48;
    const PLAY_DURATION_SEC = 13.5;

    let W = 900;
    let H = 440;
    let logoReady = false;
    let hexSlots = [];
    let currentGridCols = 0;
    let originWorldX = 0;
    let originWorldY = 0;
    let worldSlotRadius = 8;

    let timelineNodes = [];
    let inviteSlot = null;
    let minTs = Date.parse("2026-11-16T03:17:49Z");
    let maxTs = Date.parse("2026-12-01T05:02:03Z");
    let contributorByKey = new Map();
    let activeContributorModalLogin = null;

    let playing = false;
    let hasAutoPlayed = false;
    let tNorm = REDUCED_MOTION ? 1 : 0;
    let lastRafTs = null;
    let scrubbing = false;
    let isStageVisible = false;
    let camX = 0;
    let camY = 0;
    let camScale = 1;
    let camInitialized = false;

    const pointer = { x: -999, y: -999, inside: false };
    let hoveredNode = null;
    let hoverCardTarget = null;
    let hoverCardHideTimer = null;
    let isPointerInCard = false;
    let lastFeedSig = "";
    let histBarEls = [];

    // Image caches (real GitHub avatars + real plugin SVGs + inverted mono SVGs)
    const imageCache = new Map();
    const monoLightCache = new Map();

    function getCachedImage(src, useCors) {
      if (!src) return null;
      const key = `${useCors ? "c:" : "n:"}${src}`;
      let entry = imageCache.get(key);
      if (entry) return entry;
      const img = new Image();
      if (useCors) img.crossOrigin = "anonymous";
      entry = { img, loaded: false, failed: false };
      img.onload = () => {
        entry.loaded = true;
      };
      img.onerror = () => {
        if (useCors) {
          // Retry without crossOrigin if remote avatar host rejects CORS
          const fallbackImg = new Image();
          fallbackImg.onload = () => {
            entry.img = fallbackImg;
            entry.loaded = true;
            entry.failed = false;
          };
          fallbackImg.onerror = () => {
            entry.failed = true;
          };
          fallbackImg.src = src;
        } else {
          entry.failed = true;
        }
      };
      img.src = src;
      imageCache.set(key, entry);
      return entry;
    }

    function getWhiteTintedSvg(src, img) {
      let c = monoLightCache.get(src);
      if (c) return c;
      try {
        c = document.createElement("canvas");
        c.width = 64;
        c.height = 64;
        const g = c.getContext("2d");
        g.drawImage(img, 4, 4, 56, 56);
        g.globalCompositeOperation = "source-in";
        g.fillStyle = "#f4f6fb";
        g.fillRect(0, 0, 64, 64);
        monoLightCache.set(src, c);
        return c;
      } catch {
        return img;
      }
    }

    // Pure transparent-cutout Reeve 'r' ribbon emblem (obsidian for Light mode, luminous white for Dark mode)
    const logoMarkImg = new Image();
    let ribbonLightCanvas = null;
    let ribbonDarkCanvas = null;

    function buildTransparentRibbonEmblems() {
      if (!logoMarkImg.complete || !logoMarkImg.naturalWidth) return;
      const size = 128;
      const src = document.createElement("canvas");
      src.width = size;
      src.height = size;
      const sctx = src.getContext("2d");
      sctx.drawImage(logoMarkImg, 0, 0, size, size);
      const sd = sctx.getImageData(0, 0, size, size).data;

      function makeTinted(rCol, gCol, bCol, shadeScale) {
        const out = document.createElement("canvas");
        out.width = size;
        out.height = size;
        const octx = out.getContext("2d");
        const od = octx.createImageData(size, size);
        for (let i = 0; i < sd.length; i += 4) {
          const lum = (0.299 * sd[i] + 0.587 * sd[i + 1] + 0.114 * sd[i + 2]) / 255;
          const a = Math.max(0, Math.min(1, (lum - 0.16) / 0.34));
          const shade = 0.8 + 0.2 * Math.min(1, lum);
          od.data[i] = Math.min(255, Math.round(rCol * (shadeScale ? shade : 1)));
          od.data[i + 1] = Math.min(255, Math.round(gCol * (shadeScale ? shade : 1)));
          od.data[i + 2] = Math.min(255, Math.round(bCol * (shadeScale ? shade : 1)));
          od.data[i + 3] = Math.round(a * 255);
        }
        octx.putImageData(od, 0, 0);
        return out;
      }
      ribbonLightCanvas = makeTinted(22, 22, 28, false);
      ribbonDarkCanvas = makeTinted(245, 246, 250, true);
    }

    function isDarkMode() {
      return htmlEl.getAttribute("data-theme") !== "light";
    }

    function formatDateByLang(ms) {
      const d = new Date(ms);
      if (Number.isNaN(d.getTime())) return "2026-12-01";
      try {
        return new Intl.DateTimeFormat(htmlEl.lang || "en", {
          year: "numeric",
          month: "short",
          day: "numeric"
        }).format(d);
      } catch {
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      }
    }

    function formatShortDate(ms) {
      const d = new Date(ms);
      if (Number.isNaN(d.getTime())) return "";
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${m}/${day}`;
    }

    function formatIsoDate(ms) {
      const d = new Date(ms);
      if (Number.isNaN(d.getTime())) return "";
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${y}-${m}-${day}`;
    }

    function resolveAuthorLogin(plugin, contributors) {
      const maintainer = contributors.find((c) => c.maintainer) || contributors[0];
      const rawAuthor = String((plugin && plugin.author) || "").trim().replace(/^@/, "");
      const ghOwner = String((plugin && plugin.githubOwner) || "").trim().replace(/^@/, "");
      const candidate =
        rawAuthor && rawAuthor.toLowerCase() !== "reeve official" && rawAuthor.toLowerCase() !== "reeve"
          ? rawAuthor
          : ghOwner;
      if (!candidate) {
        return maintainer ? maintainer.login : "MokitaStark";
      }
      const match = contributors.find((c) => c.login.toLowerCase() === candidate.toLowerCase());
      return match ? match.login : candidate;
    }

    function pickAdaptiveCols(totalItems) {
      if (totalItems <= 140) return 24;
      if (totalItems <= 420) return 36;
      if (totalItems <= 950) return 48;
      return 62;
    }

    function sampleLogoHexGrid(cols) {
      if (!logoMarkImg.complete || !logoMarkImg.naturalWidth) return;
      buildTransparentRibbonEmblems();
      const off = document.createElement("canvas");
      const sw = 128;
      const sh = 128;
      off.width = sw;
      off.height = sh;
      const octx = off.getContext("2d");
      octx.drawImage(logoMarkImg, 0, 0, sw, sh);
      const data = octx.getImageData(0, 0, sw, sh).data;

      let minX = sw;
      let maxX = 0;
      let minY = sh;
      let maxY = 0;
      for (let y = 0; y < sh; y++) {
        for (let x = 0; x < sw; x++) {
          const idx = (y * sw + x) * 4;
          const lum = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
          if (data[idx + 3] > 180 && lum > 0.26) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      const bw = Math.max(1, maxX - minX);
      const bh = Math.max(1, maxY - minY);
      const dx = bw / cols;
      const dy = (dx * Math.sqrt(3)) / 2;
      const rows = Math.ceil(bh / dy);

      const worldW = WORLD_SIZE * 1.04;
      const worldH = WORLD_SIZE;
      const hexStepWorld = worldW / cols;
      worldSlotRadius = hexStepWorld * 0.4;

      // Exact upper-right wing tip of Reeve's 'r'
      originWorldX = (0.86 - 0.5) * worldW;
      originWorldY = (0.17 - 0.5) * worldH;

      const raw = [];
      for (let r = 0; r <= rows; r++) {
        const y = minY + r * dy;
        const xOff = r % 2 === 1 ? dx * 0.5 : 0;
        for (let c = 0; c <= cols; c++) {
          const x = minX + c * dx + xOff;
          if (x < minX || x > maxX || y < minY || y > maxY) continue;
          const idx = (Math.min(sh - 1, Math.floor(y)) * sw + Math.min(sw - 1, Math.floor(x))) * 4;
          const lum = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
          if (data[idx + 3] > 180 && lum > 0.27) {
            const nx = (x - minX) / bw;
            const ny = (y - minY) / bh;
            const wx = (nx - 0.5) * worldW;
            const wy = (ny - 0.5) * worldH;
            const dOrigin = Math.hypot(wx - originWorldX, wy - originWorldY);
            if (dOrigin < hexStepWorld * 1.15) continue;
            raw.push({ nx, ny, wx, wy, lum, dOrigin });
          }
        }
      }

      // Sweep organically from upper-right wing tip leftward across the arch and down the stem
      raw.sort((a, b) => {
        const jA = Math.sin(a.nx * 47.3 + a.ny * 83.1) * hexStepWorld * 1.35;
        const jB = Math.sin(b.nx * 47.3 + b.ny * 83.1) * hexStepWorld * 1.35;
        return a.dOrigin + jA - (b.dOrigin + jB);
      });

      hexSlots = raw;
      currentGridCols = cols;
      logoReady = true;
    }

    function buildChronologicalData() {
      const contributors = (contribPayload && Array.isArray(contribPayload.contributors) && contribPayload.contributors.length
        ? contribPayload.contributors
        : DEFAULT_PAYLOAD.contributors
      ).map((c) => ({ ...c, plugins: [] }));

      const plugins = pluginCatalogApi
        ? pluginCatalogApi.getPlugins()
        : Array.isArray(window.REEVE_OFFICIAL_PLUGINS)
          ? window.REEVE_OFFICIAL_PLUGINS.slice()
          : [];

      contributorByKey = new Map();
      contributors.forEach((c) => contributorByKey.set(c.login.toLowerCase(), c));

      // Attach each plugin to its contributor chronologically (auto-synthesizes external registry authors if missing!)
      const sortedPlugins = plugins
        .map((p, idx) => {
          const ts = Date.parse(p.addedAt || p.updatedAt || "") || Date.parse("2026-11-30T12:00:00Z") + idx * 1000;
          const authorLogin = resolveAuthorLogin(p, contributors);
          const authorKey = authorLogin.toLowerCase();
          let authorObj = contributorByKey.get(authorKey);
          if (!authorObj && /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(authorLogin)) {
            authorObj = {
              login: authorLogin,
              avatarUrl: `https://github.com/${encodeURIComponent(authorLogin)}.png?size=96`,
              profileUrl: `https://github.com/${encodeURIComponent(authorLogin)}`,
              contributions: 0,
              registryAuthor: true,
              externalRepo: p.sourceUrl || p.homepage || "",
              maintainer: false,
              firstCommitAt: new Date(ts).toISOString(),
              plugins: []
            };
            contributorByKey.set(authorKey, authorObj);
            contributors.push(authorObj);
          }
          return { plugin: p, ts, authorLogin, authorObj: authorObj || contributors[0], origIdx: idx };
        })
        .sort((a, b) => a.ts - b.ts || a.origIdx - b.origIdx);

      sortedPlugins.forEach((item) => {
        if (item.authorObj) {
          item.authorObj.plugins.push({ ...item.plugin, _ts: item.ts });
        }
      });

      // Merge contributors + plugins into a single chronological stream
      const events = [];
      contributors.forEach((c) => {
        const earliestPluginTs = c.plugins.length ? c.plugins[0]._ts : null;
        const rawTs = Date.parse(c.firstCommitAt || "") || earliestPluginTs || Date.parse("2026-11-16T03:17:49Z");
        const ts = earliestPluginTs ? Math.min(rawTs, earliestPluginTs - 60000) : rawTs;
        c._firstTs = ts;
        events.push({ kind: "contributor", ts, contributor: c });
      });

      sortedPlugins.forEach((item) => {
        events.push({
          kind: "plugin",
          ts: item.ts,
          plugin: item.plugin,
          contributor: item.authorObj || contributors[0]
        });
      });

      events.sort((a, b) => {
        if (a.ts !== b.ts) return a.ts - b.ts;
        if (a.kind !== b.kind) return a.kind === "contributor" ? -1 : 1;
        return 0;
      });

      const desiredCols = pickAdaptiveCols(events.length);
      if (!logoReady || currentGridCols !== desiredCols) {
        sampleLogoHexGrid(desiredCols);
      }
      if (!hexSlots.length) return;

      const count = Math.min(events.length, hexSlots.length);
      minTs = events.length ? events[0].ts : Date.parse("2026-11-16T03:17:49Z");
      const tlArr = Array.isArray(contribPayload.timeline) ? contribPayload.timeline : DEFAULT_PAYLOAD.timeline;
      const latestTimelineTs = tlArr.length ? Date.parse(tlArr[tlArr.length - 1].date || "") || 0 : 0;
      maxTs = Math.max(events.length ? events[events.length - 1].ts : minTs + 86400000, latestTimelineTs, minTs + 3600000);

      // Compute smooth chronological arrival curve (blend real time 55% + even rank 45% so bursts feel rhythmic yet strictly chronological!)
      const spanTs = Math.max(1, maxTs - minTs);
      timelineNodes = [];
      for (let i = 0; i < count; i++) {
        const ev = events[i];
        const sl = hexSlots[i];
        const realNorm = Math.max(0, Math.min(1, (ev.ts - minTs) / spanTs));
        const rankNorm = count > 1 ? i / (count - 1) : 0;
        const arriveAt = 0.02 + (realNorm * 0.55 + rankNorm * 0.45) * 0.92;
        const bend = ((i % 2 === 0 ? 1 : -1) * (12 + (i % 5) * 5)) * (sl.dOrigin / 260);
        const mx = (originWorldX + sl.wx) * 0.5;
        const my = (originWorldY + sl.wy) * 0.5;
        const ang = Math.atan2(sl.wy - originWorldY, sl.wx - originWorldX) + Math.PI / 2;

        // Preload avatar / plugin SVG icon lazily
        let imgEntry = null;
        if (ev.kind === "contributor" && ev.contributor && ev.contributor.avatarUrl) {
          imgEntry = getCachedImage(ev.contributor.avatarUrl, true);
        } else if (ev.kind === "plugin" && ev.plugin && ev.plugin.icon) {
          imgEntry = getCachedImage(ev.plugin.icon, false);
        }

        timelineNodes.push({
          idx: i,
          kind: ev.kind,
          ts: ev.ts,
          arriveAt,
          wx: sl.wx,
          wy: sl.wy,
          cx: mx + Math.cos(ang) * bend,
          cy: my + Math.sin(ang) * bend,
          contributor: ev.contributor,
          plugin: ev.plugin || null,
          imgEntry
        });
      }

      inviteSlot = count < hexSlots.length ? hexSlots[count] : null;
      buildHistogramBars();
      camInitialized = false;
      lastFeedSig = "";
      updateHud(tNorm);
    }

    function buildHistogramBars() {
      const buckets = new Array(HIST_BUCKETS).fill(0);
      timelineNodes.forEach((n) => {
        const bi = Math.min(HIST_BUCKETS - 1, Math.max(0, Math.floor(n.arriveAt * HIST_BUCKETS)));
        buckets[bi] += n.kind === "contributor" ? 2.5 : 1;
      });
      const maxVal = Math.max(1, ...buckets);
      histBarsEl.innerHTML = buckets
        .map((val, i) => {
          const pct = val > 0 ? Math.max(18, Math.round((val / maxVal) * 100)) : 10;
          return `<div class="contrib-hist-bar" data-bi="${i}" style="height:${pct}%;"></div>`;
        })
        .join("");
      histBarEls = Array.from(histBarsEl.children);
    }

    function getVersionAtTs(ts) {
      const tlArr = Array.isArray(contribPayload.timeline) ? contribPayload.timeline : DEFAULT_PAYLOAD.timeline;
      let ver = "";
      for (let i = 0; i < tlArr.length; i++) {
        const tms = Date.parse(tlArr[i].date || "") || 0;
        if (tms <= ts && tlArr[i].version) ver = tlArr[i].version;
      }
      return ver || liveState.version || "0.1.050";
    }

    function getInterpolatedDateMs(norm) {
      if (!timelineNodes.length) return maxTs;
      let lastArrived = null;
      for (let i = timelineNodes.length - 1; i >= 0; i--) {
        if (timelineNodes[i].arriveAt <= norm) {
          lastArrived = timelineNodes[i];
          break;
        }
      }
      if (!lastArrived) return minTs;
      if (norm >= 0.99) return maxTs;
      return lastArrived.ts;
    }

    function updateHud(norm) {
      const clamped = Math.max(0, Math.min(1, norm));
      const curMs = getInterpolatedDateMs(clamped);

      if (hudDateEl) hudDateEl.textContent = formatDateByLang(curMs);
      if (hudVerEl) hudVerEl.textContent = `v${getVersionAtTs(curMs)}`;

      let peopleArrived = 0;
      let pluginsArrived = 0;
      const recent = [];
      for (let i = 0; i < timelineNodes.length; i++) {
        const n = timelineNodes[i];
        if (clamped >= n.arriveAt) {
          if (n.kind === "contributor") peopleArrived++;
          else pluginsArrived++;
          recent.push(n);
        }
      }

      const displayPeople =
        clamped >= 0.99 && contribPayload && contribPayload.totalCount > peopleArrived
          ? contribPayload.totalCount
          : Math.max(peopleArrived, clamped > 0.02 ? 1 : 0);

      if (hudPeopleEl) {
        hudPeopleEl.textContent =
          currentLang === "en"
            ? `${displayPeople.toLocaleString()} ${displayPeople === 1 ? "contributor" : "contributors"}`
            : `${displayPeople.toLocaleString()} ${t("plg.contribPeopleUnit", "人")}`;
      }
      if (hudPluginsEl) {
        hudPluginsEl.textContent =
          currentLang === "en"
            ? `${pluginsArrived.toLocaleString()} ${pluginsArrived === 1 ? "plugin" : "plugins"}`
            : `${pluginsArrived.toLocaleString()} ${t("plg.contribPluginsUnit", "款插件")}`;
      }

      if (playheadEl) playheadEl.style.left = `${clamped * 100}%`;
      if (histTrackEl) histTrackEl.setAttribute("aria-valuenow", String(Math.round(clamped * 100)));
      for (let i = 0; i < histBarEls.length; i++) {
        histBarEls[i].classList.toggle("is-past", i / HIST_BUCKETS <= clamped);
      }

      // Live bottom-left chronological feed (contributors + plugins)
      const tail = recent.slice(-3).reverse();
      const sig = `${currentLang}|${tail.map((n) => n.idx).join(",")}`;
      if (sig !== lastFeedSig && feedEl) {
        lastFeedSig = sig;
        feedEl.innerHTML = tail
          .map((n, idx) => {
            const cls = idx === 2 ? "is-oldest" : idx === 1 ? "is-older" : "";
            const dateStr = formatShortDate(n.ts);
            if (n.kind === "contributor") {
              const login = n.contributor.login;
              return `
                <div class="contrib-feed-row ${cls}">
                  <span class="contrib-feed-date">${escapeHtml(dateStr)}</span>
                  <button type="button" class="contrib-feed-btn" data-open-contributor="${escapeHtml(login)}">
                    <span>+ @${escapeHtml(login)}</span>
                  </button>
                </div>`;
            }
            const pName = pluginCatalogApi ? pluginCatalogApi.getName(n.plugin) : n.plugin.name;
            const authorLogin = n.contributor ? n.contributor.login : "MokitaStark";
            return `
              <div class="contrib-feed-row ${cls}">
                <span class="contrib-feed-date">${escapeHtml(dateStr)}</span>
                <button type="button" class="contrib-feed-btn" data-open-plugin="${escapeHtml(n.plugin.id)}">
                  <span>+ ${escapeHtml(pName)}</span>
                </button>
                <button type="button" class="contrib-feed-author" data-open-contributor="${escapeHtml(authorLogin)}">@${escapeHtml(authorLogin)}</button>
              </div>`;
          })
          .join("");
      }
    }

    if (feedEl) {
      feedEl.addEventListener("click", (e) => {
        const contribBtn = e.target.closest("[data-open-contributor]");
        if (contribBtn) {
          openContributorModal(contribBtn.getAttribute("data-open-contributor"));
          return;
        }
        const pluginBtn = e.target.closest("[data-open-plugin]");
        if (pluginBtn && pluginCatalogApi) {
          pluginCatalogApi.openModal(pluginBtn.getAttribute("data-open-plugin"));
        }
      });
    }

    function openContributorModal(login) {
      if (!contribModalBackdrop || !login) return;
      const c =
        contributorByKey.get(String(login).toLowerCase()) ||
        (contribPayload.contributors && contribPayload.contributors[0]);
      if (!c) return;

      activeContributorModalLogin = c.login;
      const roleTag = c.maintainer
        ? `<span class="tag tag-blue">${escapeHtml(t("plg.contribMaintainer", "维护者"))}</span>`
        : `<span class="tag">${escapeHtml(t("plg.contribAuthor", "贡献者"))}</span>`;
      const firstDateStr = formatIsoDate(c._firstTs || Date.parse(c.firstCommitAt || ""));
      const hasCommits = Number(c.contributions) > 0;
      const commitsText = `${c.contributions || 0} ${t("plg.contribCommits", "次提交")}`;
      const pluginsCountText =
        currentLang === "en"
          ? `${c.plugins.length} ${c.plugins.length === 1 ? "plugin" : "plugins"}`
          : `${c.plugins.length} ${t("plg.contribPluginsUnit", "款插件")}`;

      const avatarHtml = c.avatarUrl
        ? `<img class="contrib-hc-avatar" style="width:52px;height:52px;" src="${escapeHtml(c.avatarUrl)}" alt="${escapeHtml(c.login)}" />`
        : `<span class="contrib-hc-avatar" style="width:52px;height:52px;display:inline-flex;align-items:center;justify-content:center;font-weight:600;">${escapeHtml(c.login.slice(0, 2).toUpperCase())}</span>`;

      const commitsUrl = c.externalRepo && !hasCommits
        ? c.externalRepo
        : `https://github.com/MokitaStark/reeve-plugins/commits?author=${encodeURIComponent(c.login)}`;

      contribModalHead.innerHTML = `
        <div class="plugin-modal-title-row">
          ${avatarHtml}
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 class="plugin-modal-name">@${escapeHtml(c.login)}</h3>
              ${roleTag}
            </div>
            <div class="plugin-modal-meta">
              <span>${escapeHtml(t("plg.contribFirstAt", "首次贡献"))} ${escapeHtml(firstDateStr)}</span>
              ${hasCommits ? `<span>·</span><span>${escapeHtml(commitsText)}</span>` : ""}
              <span>·</span>
              <span>${escapeHtml(pluginsCountText)}</span>
            </div>
          </div>
        </div>
        <button type="button" class="plugin-modal-close" id="contribModalCloseBtn" aria-label="Close">×</button>
      `;

      const pluginCardsHtml = c.plugins
        .slice()
        .reverse()
        .map((p) => {
          const pName = pluginCatalogApi ? pluginCatalogApi.getName(p) : p.name;
          const catText = pluginCatalogApi ? pluginCatalogApi.getCat(p.category) : p.category;
          const pDate = formatShortDate(p._ts);
          const iconHtml = p.icon
            ? `<img src="${escapeHtml(p.icon)}" alt="${escapeHtml(pName)}" class="${p.mono ? "is-mono" : ""}" />`
            : `<span class="mono" style="font-size:11px;">${escapeHtml(p.id.slice(0, 2).toUpperCase())}</span>`;
          return `
            <button type="button" class="contrib-modal-plugin-item" data-modal-plugin-id="${escapeHtml(p.id)}">
              <span class="contrib-modal-plugin-icon">${iconHtml}</span>
              <span class="contrib-modal-plugin-info">
                <div class="contrib-modal-plugin-name">${escapeHtml(pName)}</div>
                <div class="contrib-modal-plugin-meta">
                  <span>${escapeHtml(pDate)}</span>
                  <span>·</span>
                  <span>${escapeHtml(catText)}</span>
                </div>
              </span>
            </button>
          `;
        })
        .join("");

      contribModalBody.innerHTML = `
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <a href="${escapeHtml(c.profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${escapeHtml(t("plg.contribProfileBtn", "GitHub 主页 ↗"))}</a>
          <a href="${escapeHtml(commitsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">${escapeHtml(t("plg.contribCommitsBtn", "提交记录 ↗"))}</a>
        </div>
        <div>
          <h4 class="pm-section-title">
            <span>${escapeHtml(t("plg.contribModalPlugins", "按时间贡献的插件与主题"))}</span>
            <span>${c.plugins.length}</span>
          </h4>
          <div class="contrib-modal-plugins-grid">${pluginCardsHtml}</div>
        </div>
      `;

      contribModalFoot.innerHTML = `
        <span>MokitaStark/reeve-plugins · @${escapeHtml(c.login)}</span>
        <a href="${escapeHtml(c.profileUrl)}" target="_blank" rel="noopener noreferrer" class="contrib-hc-action">${escapeHtml(t("plg.contribProfileBtn", "GitHub 主页 ↗"))}</a>
      `;

      const closeBtn = document.getElementById("contribModalCloseBtn");
      if (closeBtn) closeBtn.addEventListener("click", closeContributorModal);

      contribModalBody.querySelectorAll("[data-modal-plugin-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pid = btn.getAttribute("data-modal-plugin-id");
          closeContributorModal();
          if (pluginCatalogApi && pid) pluginCatalogApi.openModal(pid);
        });
      });

      contribModalBackdrop.classList.add("open");
      contribModalBackdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      hideHoverCardNow();
    }

    function closeContributorModal() {
      if (!contribModalBackdrop) return;
      contribModalBackdrop.classList.remove("open");
      contribModalBackdrop.setAttribute("aria-hidden", "true");
      activeContributorModalLogin = null;
      document.body.style.overflow = "";
      if (window.location.hash.startsWith("#contributor=")) {
        try {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        } catch {
          // Ignore
        }
      }
    }

    closeContributorModalRef = closeContributorModal;
    if (contribModalBackdrop) {
      contribModalBackdrop.addEventListener("click", (e) => {
        if (e.target === contribModalBackdrop) closeContributorModal();
      });
    }

    function hideHoverCardNow() {
      clearTimeout(hoverCardHideTimer);
      hoverCardTarget = null;
      if (hoverCardEl) hoverCardEl.hidden = true;
    }

    function scheduleHideHoverCard() {
      clearTimeout(hoverCardHideTimer);
      hoverCardHideTimer = setTimeout(() => {
        if (!isPointerInCard) hideHoverCardNow();
      }, 170);
    }

    function showHoverCardForNode(node, sx, sy) {
      if (!hoverCardEl || !node) return;
      clearTimeout(hoverCardHideTimer);

      const sameTarget = hoverCardTarget === node;
      hoverCardTarget = node;

      if (!sameTarget) {
        if (node.kind === "contributor") {
          const c = node.contributor;
          const roleTag = c.maintainer
            ? `<span class="tag tag-blue" style="padding:1px 6px;font-size:10px;">${escapeHtml(t("plg.contribMaintainer", "维护者"))}</span>`
            : `<span class="tag" style="padding:1px 6px;font-size:10px;">${escapeHtml(t("plg.contribAuthor", "贡献者"))}</span>`;
          const firstDate = formatIsoDate(c._firstTs || Date.parse(c.firstCommitAt || ""));
          const topPlugins = c.plugins.slice(0, 4);
          const extraCount = Math.max(0, c.plugins.length - topPlugins.length);
          const pillsHtml = topPlugins
            .map((p) => {
              const pName = pluginCatalogApi ? pluginCatalogApi.getName(p) : p.name;
              const imgHtml = p.icon
                ? `<img src="${escapeHtml(p.icon)}" alt="" class="${p.mono ? "is-mono" : ""}" />`
                : "";
              return `<button type="button" class="contrib-hc-pill" data-hc-plugin="${escapeHtml(p.id)}">${imgHtml}<span>${escapeHtml(pName)}</span></button>`;
            })
            .join("");
          const morePill =
            extraCount > 0
              ? `<button type="button" class="contrib-hc-pill" data-hc-contributor="${escapeHtml(c.login)}">+${extraCount} ${escapeHtml(t("plg.contribMorePlugins", "更多插件"))}</button>`
              : "";

          hoverCardEl.innerHTML = `
            <div class="contrib-hc-head">
              <img class="contrib-hc-avatar" src="${escapeHtml(c.avatarUrl)}" alt="${escapeHtml(c.login)}" />
              <div style="min-width:0;flex:1;">
                <div class="contrib-hc-title-row">
                  <span class="contrib-hc-title">@${escapeHtml(c.login)}</span>
                  ${roleTag}
                </div>
                <div class="contrib-hc-sub">${escapeHtml(firstDate)} · ${
                  Number(c.contributions) > 0
                    ? `${c.contributions} ${escapeHtml(t("plg.contribCommits", "次提交"))}`
                    : `${c.plugins.length} ${escapeHtml(currentLang === "en" ? (c.plugins.length === 1 ? "plugin" : "plugins") : t("plg.contribPluginsUnit", "款插件"))}`
                }</div>
              </div>
            </div>
            ${pillsHtml ? `<div class="contrib-hc-pills">${pillsHtml}${morePill}</div>` : ""}
            <div class="contrib-hc-foot">
              <button type="button" class="contrib-hc-action" data-hc-contributor="${escapeHtml(c.login)}">${escapeHtml(t("plg.contribClickAvatar", "点击头像查看贡献者详情 →"))}</button>
              <a href="${escapeHtml(c.profileUrl)}" target="_blank" rel="noopener noreferrer" class="contrib-hc-gh">GitHub ↗</a>
            </div>
          `;
        } else {
          const p = node.plugin;
          const c = node.contributor;
          const pName = pluginCatalogApi ? pluginCatalogApi.getName(p) : p.name;
          const pDesc = pluginCatalogApi ? pluginCatalogApi.getDesc(p) : p.description;
          const catText = pluginCatalogApi ? pluginCatalogApi.getCat(p.category) : p.category;
          const addedStr = formatIsoDate(node.ts);
          const iconHtml = p.icon
            ? `<img src="${escapeHtml(p.icon)}" alt="${escapeHtml(pName)}" class="${p.mono ? "is-mono" : ""}" />`
            : `<span class="mono" style="font-size:12px;">${escapeHtml(p.id.slice(0, 2).toUpperCase())}</span>`;

          hoverCardEl.innerHTML = `
            <div class="contrib-hc-head">
              <span class="contrib-hc-icon">${iconHtml}</span>
              <div style="min-width:0;flex:1;">
                <div class="contrib-hc-title-row">
                  <span class="contrib-hc-title">${escapeHtml(pName)}</span>
                  <span class="tag" style="padding:1px 6px;font-size:10px;">${escapeHtml(catText)}</span>
                </div>
                <div class="contrib-hc-sub">${escapeHtml(addedStr)} · v${escapeHtml(p.version || "1.0.0")}</div>
              </div>
            </div>
            ${pDesc ? `<p class="contrib-hc-desc">${escapeHtml(pDesc)}</p>` : ""}
            <div class="contrib-hc-foot">
              <button type="button" class="contrib-hc-action" data-hc-plugin="${escapeHtml(p.id)}">${escapeHtml(t("plg.contribClickPlugin", "点击查看详情与安装 →"))}</button>
              ${c ? `<button type="button" class="contrib-hc-gh" style="background:none;border:none;padding:0;cursor:pointer;" data-hc-contributor="${escapeHtml(c.login)}">@${escapeHtml(c.login)}</button>` : ""}
            </div>
          `;
        }
      }

      hoverCardEl.hidden = false;
      const cw = 288;
      const ch = hoverCardEl.offsetHeight || 156;
      const left = Math.max(12, Math.min(W - cw - 12, sx + 18));
      const top = Math.max(12, Math.min(H - ch - 12, sy - ch * 0.45));
      hoverCardEl.style.left = `${left}px`;
      hoverCardEl.style.top = `${top}px`;
    }

    if (hoverCardEl) {
      hoverCardEl.addEventListener("pointerenter", () => {
        isPointerInCard = true;
        clearTimeout(hoverCardHideTimer);
      });
      hoverCardEl.addEventListener("pointerleave", () => {
        isPointerInCard = false;
        scheduleHideHoverCard();
      });
      hoverCardEl.addEventListener("click", (e) => {
        const pluginBtn = e.target.closest("[data-hc-plugin]");
        if (pluginBtn && pluginCatalogApi) {
          hideHoverCardNow();
          pluginCatalogApi.openModal(pluginBtn.getAttribute("data-hc-plugin"));
          return;
        }
        const contribBtn = e.target.closest("[data-hc-contributor]");
        if (contribBtn) {
          openContributorModal(contribBtn.getAttribute("data-hc-contributor"));
        }
      });
    }

    function resizeCanvas() {
      const rect = contribStageEl.getBoundingClientRect();
      W = Math.max(300, rect.width || 900);
      H = Math.max(260, rect.height || 440);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      contribCanvas.width = Math.round(W * dpr);
      contribCanvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function computeTargetCamera(norm) {
      const fitScale = Math.min((W - 88) / (WORLD_SIZE * 1.1), (H - 72) / (WORLD_SIZE * 1.04));

      // Early intro: tight close-up on upper-right wing tip; smoothly pulls back to frame full Reeve 'r' silhouette
      const introProgress = Math.min(1, Math.max(0, norm / 0.36));
      const easePull = 1 - Math.pow(1 - introProgress, 2.6);

      const startScale = Math.min(fitScale * 2.75, 2.15);
      const endScale = fitScale;
      const targetScale = startScale + (endScale - startScale) * easePull;
      const targetX = originWorldX * (1 - easePull);
      const targetY = originWorldY * (1 - easePull);
      return { x: targetX, y: targetY, scale: targetScale };
    }

    function worldToScreen(wx, wy) {
      return {
        x: W * 0.5 + (wx - camX) * camScale,
        y: H * 0.5 + (wy - camY) * camScale
      };
    }

    function drawFrame(ts) {
      if (lastRafTs === null) lastRafTs = ts;
      const dt = Math.min(0.05, Math.max(0, (ts - lastRafTs) / 1000));
      lastRafTs = ts;

      if (playing && !scrubbing && isStageVisible) {
        tNorm += dt / PLAY_DURATION_SEC;
        if (tNorm >= 1) {
          tNorm = 1;
          playing = false;
          syncPlayBtn();
        }
        updateHud(tNorm);
      }

      if (logoReady) {
        const tgt = computeTargetCamera(tNorm);
        if (!camInitialized) {
          camX = tgt.x;
          camY = tgt.y;
          camScale = tgt.scale;
          camInitialized = true;
        } else {
          const lerp = scrubbing ? 0.32 : Math.min(1, dt * 6.5);
          camX += (tgt.x - camX) * lerp;
          camY += (tgt.y - camY) * lerp;
          camScale += (tgt.scale - camScale) * lerp;
        }
      }

      ctx.clearRect(0, 0, W, H);
      if (!logoReady) {
        requestAnimationFrame(drawFrame);
        return;
      }

      const dark = isDarkMode();
      const baseRadius = Math.max(3.2, worldSlotRadius * camScale);

      // 1. Soft Reeve 'r' hex silhouette blueprint (unfilled future slots)
      ctx.fillStyle = dark ? "rgba(255, 255, 255, 0.065)" : "rgba(15, 23, 42, 0.075)";
      const bpR = Math.max(1.2, baseRadius * 0.34);
      ctx.beginPath();
      for (let i = 0; i < hexSlots.length; i++) {
        const s = worldToScreen(hexSlots[i].wx, hexSlots[i].wy);
        if (s.x < -12 || s.x > W + 12 || s.y < -12 || s.y > H + 12) continue;
        ctx.moveTo(s.x + bpR, s.y);
        ctx.arc(s.x, s.y, bpR, 0, Math.PI * 2);
      }
      ctx.fill();

      const originScreen = worldToScreen(originWorldX, originWorldY);

      // 2. Hit-testing hovered arrived node
      let hitNode = null;
      let hitDist = Infinity;
      if (pointer.inside && !isPointerInCard) {
        const pickR = Math.max(16, baseRadius + 7);
        for (let i = timelineNodes.length - 1; i >= 0; i--) {
          const n = timelineNodes[i];
          if (tNorm < n.arriveAt) continue;
          const p = worldToScreen(n.wx, n.wy);
          const d = Math.hypot(pointer.x - p.x, pointer.y - p.y);
          if (d < pickR && d < hitDist) {
            hitDist = d;
            hitNode = n;
          }
        }
      }
      hoveredNode = hitNode;

      // Also check invite "+" slot hover
      let hitInvite = false;
      let inviteScreen = null;
      if (inviteSlot && tNorm > 0.92) {
        inviteScreen = worldToScreen(inviteSlot.wx, inviteSlot.wy);
        if (pointer.inside && !hitNode && Math.hypot(pointer.x - inviteScreen.x, pointer.y - inviteScreen.y) < Math.max(14, baseRadius + 5)) {
          hitInvite = true;
        }
      }
      contribCanvas.style.cursor = hitNode || hitInvite ? "pointer" : "default";

      // 3. Outward curved Bezier arcs bursting from Reeve 'r' emblem
      for (let i = 0; i < timelineNodes.length; i++) {
        const n = timelineNodes[i];
        const age = tNorm - n.arriveAt;
        if (age < 0 || age > 0.08) continue;
        const fly = Math.min(1, age / 0.022);
        const fade = Math.max(0, 1 - age / 0.08);
        const dst = worldToScreen(n.wx, n.wy);
        const ctrl = worldToScreen(n.cx, n.cy);
        const u = fly;
        const ex = (1 - u) * (1 - u) * originScreen.x + 2 * (1 - u) * u * ctrl.x + u * u * dst.x;
        const ey = (1 - u) * (1 - u) * originScreen.y + 2 * (1 - u) * u * ctrl.y + u * u * dst.y;
        ctx.beginPath();
        ctx.moveTo(originScreen.x, originScreen.y);
        ctx.quadraticCurveTo(
          originScreen.x + (ctrl.x - originScreen.x) * u,
          originScreen.y + (ctrl.y - originScreen.y) * u,
          ex,
          ey
        );
        ctx.strokeStyle = dark
          ? `rgba(147, 197, 253, ${(0.34 * fade).toFixed(3)})`
          : `rgba(15, 23, 42, ${(0.2 * fade).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 4. Draw arrived contributor avatars & plugin SVG icons (equal uniform sizing)
      for (let i = 0; i < timelineNodes.length; i++) {
        const n = timelineNodes[i];
        const age = tNorm - n.arriveAt;
        if (age < 0) continue;

        const p = worldToScreen(n.wx, n.wy);
        if (p.x < -40 || p.x > W + 40 || p.y < -40 || p.y > H + 40) continue;

        const pop = Math.min(1, age / 0.02);
        const easeOut = 1 - Math.pow(1 - pop, 3);
        const r = Math.max(2.6, baseRadius * (0.35 + 0.65 * easeOut));

        // Expanding arrival ripple ring
        if (age < 0.05) {
          const rf = age / 0.05;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r + 2 + rf * Math.min(14, r * 0.85), 0, Math.PI * 2);
          ctx.strokeStyle = dark
            ? `rgba(56, 152, 255, ${(0.42 * (1 - rf)).toFixed(3)})`
            : `rgba(0, 102, 204, ${(0.34 * (1 - rf)).toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        drawNodeGlyph(n, p.x, p.y, r, dark, false);
      }

      // 5. Subtle "+" next-contributor invite slot right beside latest arrived item
      if (inviteScreen && tNorm > 0.92) {
        const alpha = Math.min(1, (tNorm - 0.92) / 0.08);
        const ir = baseRadius * (hitInvite ? 1.18 : 0.96);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(inviteScreen.x, inviteScreen.y, ir, 0, Math.PI * 2);
        ctx.fillStyle = hitInvite
          ? dark ? "rgba(10, 132, 255, 0.2)" : "rgba(0, 102, 204, 0.14)"
          : dark ? "rgba(255, 255, 255, 0.04)" : "rgba(15, 23, 42, 0.04)";
        ctx.fill();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = hitInvite
          ? dark ? "#3898ff" : "#0066cc"
          : dark ? "rgba(255, 255, 255, 0.34)" : "rgba(15, 23, 42, 0.3)";
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = hitInvite ? (dark ? "#60a5fa" : "#0066cc") : (dark ? "rgba(255,255,255,0.62)" : "rgba(15,23,42,0.55)");
        ctx.font = `500 ${Math.round(ir * 1.25)}px -apple-system, system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("+", inviteScreen.x, inviteScreen.y + 0.5);
        ctx.restore();
      }

      // 6. Pure transparent-cutout Reeve 'r' ribbon emblem sitting directly on the upper-right wing tip
      const emblem = dark ? ribbonDarkCanvas : ribbonLightCanvas;
      if (emblem) {
        const eSize = Math.max(26, Math.min(46, 22 + camScale * 14));
        const halo = ctx.createRadialGradient(originScreen.x, originScreen.y, 1, originScreen.x, originScreen.y, eSize * 0.72);
        if (dark) {
          halo.addColorStop(0, "rgba(11, 13, 18, 0.86)");
          halo.addColorStop(0.58, "rgba(11, 13, 18, 0.42)");
          halo.addColorStop(1, "rgba(11, 13, 18, 0)");
        } else {
          halo.addColorStop(0, "rgba(250, 251, 253, 0.92)");
          halo.addColorStop(0.58, "rgba(250, 251, 253, 0.46)");
          halo.addColorStop(1, "rgba(250, 251, 253, 0)");
        }
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(originScreen.x, originScreen.y, eSize * 0.72, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.shadowColor = dark ? "rgba(255,255,255,0.22)" : "rgba(15,23,42,0.2)";
        ctx.shadowBlur = 7;
        ctx.drawImage(emblem, originScreen.x - eSize / 2, originScreen.y - eSize / 2, eSize, eSize);
        ctx.restore();
      }

      // 7. Hover spotlight magnified avatar / icon + hover card positioning
      if (hoveredNode) {
        const hp = worldToScreen(hoveredNode.wx, hoveredNode.wy);
        const hr = Math.max(baseRadius * 1.6, 17);
        ctx.save();
        ctx.shadowColor = dark ? "rgba(0, 0, 0, 0.55)" : "rgba(15, 23, 42, 0.24)";
        ctx.shadowBlur = 16;
        drawNodeGlyph(hoveredNode, hp.x, hp.y, hr, dark, true);
        ctx.restore();
        showHoverCardForNode(hoveredNode, hp.x, hp.y);
      } else if (!isPointerInCard && hoverCardTarget) {
        scheduleHideHoverCard();
      }

      requestAnimationFrame(drawFrame);
    }

    function drawNodeGlyph(node, x, y, r, dark, isHovered) {
      if (node.kind === "contributor") {
        // Real GitHub Avatar
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        if (node.imgEntry && node.imgEntry.loaded && !node.imgEntry.failed) {
          ctx.drawImage(node.imgEntry.img, x - r, y - r, r * 2, r * 2);
        } else {
          ctx.fillStyle = dark ? "#1e293b" : "#e2e8f0";
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
          ctx.fillStyle = dark ? "#f8fafc" : "#0f172a";
          ctx.font = `600 ${Math.max(8, Math.round(r * 0.9))}px -apple-system, system-ui, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(node.contributor.login.slice(0, 2).toUpperCase(), x, y + 0.5);
        }
        ctx.restore();

        // Crisp contributor ring (subtle blue accent ring so user immediately sees it's a clickable profile avatar)
        ctx.beginPath();
        ctx.arc(x, y, r + 0.6, 0, Math.PI * 2);
        ctx.strokeStyle = isHovered
          ? dark ? "#60a5fa" : "#0066cc"
          : dark ? "rgba(56, 152, 255, 0.72)" : "rgba(0, 102, 204, 0.65)";
        ctx.lineWidth = isHovered ? 2.2 : 1.5;
        ctx.stroke();
        return;
      }

      // Real Plugin SVG Icon inside clean circular glass medallion
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = isHovered
        ? dark ? "#1c2434" : "#ffffff"
        : dark ? "#151a24" : "#ffffff";
      ctx.fill();
      ctx.strokeStyle = isHovered
        ? dark ? "rgba(96, 165, 250, 0.85)" : "rgba(0, 102, 204, 0.7)"
        : dark ? "rgba(255, 255, 255, 0.13)" : "rgba(15, 23, 42, 0.12)";
      ctx.lineWidth = isHovered ? 1.8 : 0.9;
      ctx.stroke();

      if (node.imgEntry && node.imgEntry.loaded && !node.imgEntry.failed) {
        const pad = r * 0.32;
        const drawSrc = dark && node.plugin && node.plugin.mono
          ? getWhiteTintedSvg(node.plugin.icon, node.imgEntry.img)
          : node.imgEntry.img;
        ctx.drawImage(drawSrc, x - (r - pad), y - (r - pad), (r - pad) * 2, (r - pad) * 2);
      } else {
        ctx.fillStyle = dark ? "#3898ff" : "#0066cc";
        ctx.beginPath();
        ctx.arc(x, y, Math.max(1.6, r * 0.34), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function syncPlayBtn() {
      if (!playBtn) return;
      playBtn.textContent = playing ? "❚❚" : "▶";
      playBtn.setAttribute(
        "aria-label",
        playing ? t("plg.contribPause", "暂停时间轴") : t("plg.contribPlay", "播放时间轴")
      );
      playBtn.title = playing ? t("plg.contribPause", "暂停时间轴") : t("plg.contribPlay", "播放时间轴");
    }

    function syncFsBtn() {
      if (!fsBtn) return;
      const isFs =
        Boolean(document.fullscreenElement === contribFrameEl) ||
        Boolean(contribFrameEl && contribFrameEl.classList.contains("is-fullscreen"));
      fsBtn.textContent = isFs ? "✕" : "⛶";
      fsBtn.title = isFs ? t("plg.contribExitFullscreen", "退出全屏") : t("plg.contribFullscreen", "全屏查看");
      setTimeout(resizeCanvas, 40);
    }

    // Pointer & Click Interactions on Canvas
    contribCanvas.addEventListener("pointermove", (e) => {
      const rect = contribCanvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = true;
    });

    contribCanvas.addEventListener("pointerleave", () => {
      pointer.inside = false;
      scheduleHideHoverCard();
    });

    contribCanvas.addEventListener("click", (e) => {
      const rect = contribCanvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const baseR = Math.max(3.2, worldSlotRadius * camScale);
      const pickR = Math.max(16, baseR + 7);

      let clicked = null;
      let bestD = Infinity;
      for (let i = timelineNodes.length - 1; i >= 0; i--) {
        const n = timelineNodes[i];
        if (tNorm < n.arriveAt) continue;
        const p = worldToScreen(n.wx, n.wy);
        const d = Math.hypot(px - p.x, py - p.y);
        if (d < pickR && d < bestD) {
          bestD = d;
          clicked = n;
        }
      }

      if (clicked) {
        if (clicked.kind === "contributor") {
          if (e.metaKey || e.ctrlKey) {
            window.open(clicked.contributor.profileUrl, "_blank", "noopener,noreferrer");
          } else {
            openContributorModal(clicked.contributor.login);
          }
          return;
        }
        if (clicked.kind === "plugin" && clicked.plugin && pluginCatalogApi) {
          hideHoverCardNow();
          pluginCatalogApi.openModal(clicked.plugin.id);
          return;
        }
      }

      if (inviteSlot && tNorm > 0.92) {
        const inv = worldToScreen(inviteSlot.wx, inviteSlot.wy);
        if (Math.hypot(px - inv.x, py - inv.y) < Math.max(16, baseR + 6)) {
          window.open("https://github.com/MokitaStark/reeve-plugins/pulls", "_blank", "noopener,noreferrer");
        }
      }
    });

    // Playback, Scrubber, Replay, Fullscreen controls
    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (tNorm >= 0.995) {
          tNorm = 0;
          camInitialized = false;
        }
        playing = !playing;
        syncPlayBtn();
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        tNorm = 0;
        camInitialized = false;
        playing = true;
        syncPlayBtn();
        updateHud(0);
      });
    }

    if (fsBtn && contribFrameEl) {
      fsBtn.addEventListener("click", async () => {
        const activeFs = document.fullscreenElement === contribFrameEl || contribFrameEl.classList.contains("is-fullscreen");
        if (activeFs) {
          contribFrameEl.classList.remove("is-fullscreen");
          if (document.fullscreenElement === contribFrameEl && document.exitFullscreen) {
            try {
              await document.exitFullscreen();
            } catch {
              // Ignore
            }
          }
        } else if (contribFrameEl.requestFullscreen) {
          try {
            await contribFrameEl.requestFullscreen();
          } catch {
            contribFrameEl.classList.add("is-fullscreen");
          }
        } else {
          contribFrameEl.classList.add("is-fullscreen");
        }
        syncFsBtn();
      });
      document.addEventListener("fullscreenchange", syncFsBtn);
    }

    function scrubFromClientX(clientX) {
      if (!histTrackEl) return;
      const rect = histTrackEl.getBoundingClientRect();
      tNorm = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
      updateHud(tNorm);
    }

    if (histTrackEl) {
      histTrackEl.addEventListener("pointerdown", (e) => {
        scrubbing = true;
        playing = false;
        syncPlayBtn();
        if (histTrackEl.setPointerCapture) histTrackEl.setPointerCapture(e.pointerId);
        scrubFromClientX(e.clientX);
      });
      histTrackEl.addEventListener("pointermove", (e) => {
        if (scrubbing) scrubFromClientX(e.clientX);
      });
      histTrackEl.addEventListener("pointerup", () => {
        scrubbing = false;
      });
      histTrackEl.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          playing = false;
          syncPlayBtn();
          tNorm = Math.max(0, Math.min(1, tNorm + (e.key === "ArrowRight" ? 0.05 : -0.05)));
          updateHud(tNorm);
        }
      });
    }

    // Auto-start playback once when Contributors section scrolls into view
    if ("IntersectionObserver" in window) {
      const stageObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isStageVisible = entry.isIntersecting;
            if (isStageVisible && !hasAutoPlayed && !REDUCED_MOTION) {
              hasAutoPlayed = true;
              playing = true;
              syncPlayBtn();
            }
          });
        },
        { threshold: 0.22 }
      );
      stageObs.observe(contribStageEl);
    } else {
      isStageVisible = true;
      if (!REDUCED_MOTION) playing = true;
    }

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(resizeCanvas).observe(contribStageEl);
    }
    window.addEventListener("resize", resizeCanvas);

    onThemeChangeContributors = () => {
      // Theme changes immediately re-tint mono icons & emblem on next rAF frame
    };

    rerenderContributorsUI = (rebuild = false) => {
      if (rebuild) {
        buildChronologicalData();
      } else {
        lastFeedSig = "";
        updateHud(tNorm);
      }
      syncPlayBtn();
      syncFsBtn();
      if (activeContributorModalLogin) {
        openContributorModal(activeContributorModalLogin);
      }
    };

    logoMarkImg.onload = () => {
      buildChronologicalData();
      // Support deep-link hash #contributor=<login>
      if (window.location.hash.startsWith("#contributor=")) {
        const targetLogin = decodeURIComponent(window.location.hash.slice("#contributor=".length));
        if (targetLogin) openContributorModal(targetLogin);
      }
    };
    logoMarkImg.src = "/assets/reeve-mark-dark.png";

    resizeCanvas();
    syncPlayBtn();
    syncFsBtn();
    requestAnimationFrame(drawFrame);

    // Fetch live chronological contributors & commit timeline from Edge Worker
    if (!cachedContrib) {
      fetch("/api/contributors")
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
        .then((data) => {
          if (data && Array.isArray(data.contributors) && data.contributors.length) {
            contribPayload = data;
            writeSessionCache("reeve-live-contributors-v2", data);
            if (logoMarkImg.complete && logoMarkImg.naturalWidth) {
              buildChronologicalData();
            }
          }
        });
    }
  }

  // --------------------------------------------------------------------------
  // 7.5 Live GitHub Changelog (Download Page — MokitaStark/reeve-releases)
  // --------------------------------------------------------------------------
  const liveReleaseListEl = document.getElementById("liveReleaseList");
  const liveReleaseMoreWrap = document.getElementById("liveReleaseMoreWrap");
  const liveReleaseToggleBtn = document.getElementById("liveReleaseToggleBtn");
  if (liveReleaseListEl) {
    let changelogEntries = [];
    let showAllReleases = false;
    const DEFAULT_VISIBLE = 6;

    function renderInlineMd(str) {
      let s = escapeHtml(str);
      s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
      s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      return s;
    }

    function parseClientChangelogMd(md) {
      const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
      const entries = [];
      let cur = null;
      let grp = null;
      for (let i = 0; i < lines.length; i++) {
        const raw = lines[i];
        const trimmed = raw.trim();
        if (!trimmed) continue;
        const vm = trimmed.match(/^##\s+\[?v?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)\]?(?:\s*[-–—·(]\s*(\d{4}-\d{2}-\d{2})\)?)?/);
        if (vm) {
          cur = {
            version: vm[1],
            tag: `desktop-v${vm[1]}`,
            date: vm[2] || "",
            releaseUrl: `https://github.com/MokitaStark/reeve-releases/releases/tag/desktop-v${vm[1]}`,
            title: "",
            sections: []
          };
          entries.push(cur);
          grp = null;
          continue;
        }
        if (!cur) continue;
        const sm = trimmed.match(/^###\s+(.+)$/);
        if (sm) {
          if (!cur.title) cur.title = sm[1].trim();
          else {
            grp = { heading: sm[1].trim(), items: [] };
            cur.sections.push(grp);
          }
          continue;
        }
        const nm = raw.match(/^(?: {2,}|\t+)[-*]\s+(.+)$/);
        if (nm) {
          if (!grp) {
            grp = { heading: "", items: [] };
            cur.sections.push(grp);
          }
          grp.items.push(nm[1].trim());
          continue;
        }
        const tm = raw.match(/^[-*]\s+(.+)$/);
        if (tm) {
          const text = tm[1].trim();
          const ho = text.match(/^\*\*(.+?)\*\*[：:]\s*$/);
          if (ho) {
            grp = { heading: ho[1].trim(), items: [] };
            cur.sections.push(grp);
          } else {
            if (!grp || grp.heading) {
              grp = { heading: "", items: [] };
              cur.sections.push(grp);
            }
            grp.items.push(text);
          }
        }
      }
      return entries;
    }

    function renderChangelogList() {
      if (!changelogEntries.length) {
        liveReleaseListEl.innerHTML = `
          <div class="release-loading">
            <a href="https://github.com/MokitaStark/reeve-releases/blob/main/CHANGELOG.md" target="_blank" rel="noopener noreferrer" style="color:var(--accent);text-decoration:none;">
              ${escapeHtml(t("dl.relError", "Unable to load changelog right now. View on GitHub →"))}
            </a>
          </div>`;
        if (liveReleaseMoreWrap) liveReleaseMoreWrap.hidden = true;
        return;
      }

      const slice = showAllReleases ? changelogEntries : changelogEntries.slice(0, DEFAULT_VISIBLE);
      liveReleaseListEl.innerHTML = slice
        .map((entry, idx) => {
          const latestBadge =
            idx === 0
              ? `<span class="release-latest-pill">${escapeHtml(t("dl.relLatest", "Latest"))}</span>`
              : "";
          const dateHtml = entry.date ? `<span class="release-date-tag">${escapeHtml(entry.date)}</span>` : "";
          const titleHtml = entry.title ? `<h3>${renderInlineMd(entry.title)}</h3>` : "";
          const sectionsHtml = (entry.sections || [])
            .map((sec) => {
              const hHtml = sec.heading ? `<div class="release-group-title">${renderInlineMd(sec.heading)}</div>` : "";
              const liHtml = (sec.items || []).map((it) => `<li>${renderInlineMd(it)}</li>`).join("");
              return `${hHtml}${liHtml ? `<ul>${liHtml}</ul>` : ""}`;
            })
            .join("");

          return `
            <article class="release-entry">
              <div class="release-ver-col">
                <a class="release-ver release-ver-link" href="${escapeHtml(entry.releaseUrl || "https://github.com/MokitaStark/reeve-releases/releases")}" target="_blank" rel="noopener noreferrer">
                  <span>v${escapeHtml(entry.version)}</span>
                  <span class="nav-ext-arrow" aria-hidden="true">↗</span>
                </a>
                ${latestBadge}
                ${dateHtml}
              </div>
              <div>
                ${titleHtml}
                ${sectionsHtml}
              </div>
            </article>`;
        })
        .join("");

      if (liveReleaseMoreWrap && liveReleaseToggleBtn) {
        if (changelogEntries.length > DEFAULT_VISIBLE) {
          liveReleaseMoreWrap.hidden = false;
          liveReleaseToggleBtn.textContent = showAllReleases
            ? t("dl.relCollapse", "Show latest releases")
            : t("dl.relShowAll", "Show all {n} releases").replace(/\{n\}/g, String(changelogEntries.length));
        } else {
          liveReleaseMoreWrap.hidden = true;
        }
      }
    }

    if (liveReleaseToggleBtn) {
      liveReleaseToggleBtn.addEventListener("click", () => {
        showAllReleases = !showAllReleases;
        renderChangelogList();
      });
    }

    const cachedChangelog = readSessionCache("reeve-live-changelog-v1");
    if (cachedChangelog && Array.isArray(cachedChangelog.entries) && cachedChangelog.entries.length) {
      changelogEntries = cachedChangelog.entries;
      renderChangelogList();
    } else {
      fetch("/api/changelog")
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
        .then((data) => {
          if (data && Array.isArray(data.entries) && data.entries.length) return data;
          return fetch("https://raw.githubusercontent.com/MokitaStark/reeve-releases/main/CHANGELOG.md")
            .then((r) => (r.ok ? r.text() : ""))
            .then((md) => {
              const parsed = parseClientChangelogMd(md);
              return parsed.length ? { entries: parsed } : null;
            })
            .catch(() => null);
        })
        .then((res) => {
          if (res && Array.isArray(res.entries) && res.entries.length) {
            changelogEntries = res.entries;
            writeSessionCache("reeve-live-changelog-v1", { entries: changelogEntries });
          }
          renderChangelogList();
        });
    }
  }

  // --------------------------------------------------------------------------
  // 8. Live GitHub Sync (Version + Plugin Registry Counts & Catalog)
  // --------------------------------------------------------------------------
  function syncLiveFromGitHub() {
    // 1. Live latest Reeve Desktop version from GitHub Releases (via Edge Function)
    if (!cachedRelease) {
      fetch("/api/latest-release")
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
        .then((data) => {
          if (data && data.version) {
            writeSessionCache("reeve-live-release-v1", { version: data.version });
            if (data.version !== liveState.version) {
              liveState.version = data.version;
              applyLanguage(currentLang, true);
            }
          }
        });
    }

    // 2. Live official plugin count & catalog from MokitaStark/reeve-plugins
    if (cachedRegistry && Array.isArray(cachedRegistry.plugins) && mergeRemotePlugins) {
      mergeRemotePlugins(cachedRegistry.plugins);
    }

    if (!cachedRegistry) {
      fetch("/api/plugins-registry")
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
        .then((data) => {
          if (data && typeof data.total === "number" && data.total > 0) return data;
          return fetch("https://raw.githubusercontent.com/MokitaStark/reeve-plugins/main/registry.json")
            .then((r) => (r.ok ? r.json() : null))
            .then((raw) => {
              if (!raw || !Array.isArray(raw.plugins)) return null;
              const themes = raw.plugins.filter((p) => p && p.kind === "theme").length;
              return {
                total: raw.plugins.length,
                tools: Math.max(0, raw.plugins.length - themes),
                themes,
                plugins: raw.plugins
              };
            })
            .catch(() => null);
        })
        .then((reg) => {
          if (!reg || !reg.total) return;
          writeSessionCache("reeve-live-registry-v1", reg);
          const changed =
            reg.total !== liveState.pluginTotal ||
            reg.tools !== liveState.pluginTools ||
            reg.themes !== liveState.pluginThemes;
          liveState.pluginTotal = reg.total;
          liveState.pluginTools = reg.tools;
          liveState.pluginThemes = reg.themes;
          if (mergeRemotePlugins && Array.isArray(reg.plugins)) {
            mergeRemotePlugins(reg.plugins);
          }
          if (changed) {
            applyLanguage(currentLang, true);
          } else {
            syncVersionAndCountsUI();
          }
        });
    }
  }

  // 11-Language Liquid Glass Dropdown Switcher
  const langMenuWrap = document.getElementById("langMenuWrap");
  const langPopover = document.getElementById("langPopover");

  function setLangMenuOpen(open) {
    if (!langMenuWrap || !langPopover || !langToggle) return;
    langMenuWrap.classList.toggle("open", open);
    langPopover.hidden = !open;
    langToggle.setAttribute("aria-expanded", String(open));
  }

  if (langToggle && langPopover && langMenuWrap) {
    langToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setLangMenuOpen(langPopover.hidden);
    });
    langPopover.addEventListener("click", (e) => {
      const opt = e.target.closest("[data-switch-locale]");
      if (!opt) return;
      const nextLang = opt.getAttribute("data-switch-locale") || "en";
      setLocaleCookie(nextLang);
      localStorage.setItem("reeve-lang", nextLang);
      if (window.location.search || window.location.hash) {
        e.preventDefault();
        window.location.assign(buildLocalizedPath(nextLang));
      }
    });
    document.addEventListener("click", (e) => {
      if (!langMenuWrap.contains(e.target)) setLangMenuOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setLangMenuOpen(false);
    });
  } else if (langToggle) {
    langToggle.addEventListener("click", () => {
      const nextLang = currentLang === "zh" ? "en" : "zh";
      setLocaleCookie(nextLang);
      localStorage.setItem("reeve-lang", nextLang);
      if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        window.location.assign(buildLocalizedPath(nextLang));
      } else {
        applyLanguage(nextLang, true);
      }
    });
  }

  applyLanguage(currentLang, false);
  syncLiveFromGitHub();
})();
