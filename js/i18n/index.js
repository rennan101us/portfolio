/**
 * Lightweight, zero-dependency i18n controller supporting pt-BR, pt-PT, and en.
 * Resolves initial locale from URL (?lang=), localStorage, or browser language.
 */
(function () {
  const SUPPORTED = ["pt-BR", "pt-PT", "en"];
  const STORAGE_KEY = "portfolio_locale";

  function normalizeLocale(raw) {
    if (!raw) return null;
    const lower = String(raw).toLowerCase();
    if (lower === "pt-pt" || lower === "pt_pt") return "pt-PT";
    if (lower === "pt-br" || lower === "pt_br" || lower === "pt") return "pt-BR";
    if (lower.startsWith("en")) return "en";
    return null;
  }

  function detectInitialLocale() {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = normalizeLocale(params.get("lang"));
    if (fromUrl) return fromUrl;

    try {
      const fromStorage = normalizeLocale(localStorage.getItem(STORAGE_KEY));
      if (fromStorage) return fromStorage;
    } catch (_) {
      // Ignore storage restrictions
    }

    const fromBrowser = normalizeLocale(navigator.language || navigator.userLanguage);
    return fromBrowser || "en";
  }

  function getByPath(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
  }

  const I18n = {
    current: detectInitialLocale(),
    listeners: [],

    getLocaleData() {
      const locales = window.PORTFOLIO_LOCALES || {};
      return locales[this.current] || locales["en"] || locales["pt-BR"];
    },

    t(path) {
      const val = getByPath(this.getLocaleData(), path);
      return val !== null ? val : path;
    },

    setLocale(locale) {
      const normalized = normalizeLocale(locale);
      if (!normalized || !SUPPORTED.includes(normalized)) return;
      this.current = normalized;

      try {
        localStorage.setItem(STORAGE_KEY, normalized);
      } catch (_) {
        // Ignore storage restrictions
      }

      const url = new URL(window.location.href);
      url.searchParams.set("lang", normalized);
      window.history.replaceState({}, "", url.toString());

      this.applyStaticTranslations();
      this.listeners.forEach((fn) => fn(this.current, this.getLocaleData()));
    },

    applyStaticTranslations() {
      const data = this.getLocaleData();
      if (!data) return;

      document.documentElement.lang = data.meta.langAttr;
      document.title = data.meta.title;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", data.meta.description);

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        const translated = getByPath(data, key);
        if (typeof translated === "string") {
          el.textContent = translated;
        }
      });

      const cvBtn = document.getElementById("heroCvLink");
      if (cvBtn && data.hero.cvHref) {
        cvBtn.setAttribute("href", data.hero.cvHref);
      }

      document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
        const isActive = btn.getAttribute("data-lang-btn") === this.current;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
    },

    onChange(fn) {
      this.listeners.push(fn);
    }
  };

  window.PortfolioI18n = I18n;
})();
