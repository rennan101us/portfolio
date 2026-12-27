/**
 * Portfolio UI renderer bound to PortfolioI18n (pt-PT default, pt-BR, en),
 * Warm Obsidian Dark (default) / Light theme toggle, and Flag Language Dropdown.
 */
(function () {
  const THEME_KEY = "portfolio_theme_v3";
  let activeFilter = "all";
  let identityTimer = null;
  let identityIndex = 0;

  const FLAG_SVGS = {
    "pt-PT": `<svg class="flag-svg" viewBox="0 0 24 16" aria-hidden="true"><rect width="9.5" height="16" fill="#006600"/><rect x="9.5" width="14.5" height="16" fill="#FF0000"/><circle cx="9.5" cy="8" r="3.2" fill="#FFCC00"/></svg>`,
    "pt-BR": `<svg class="flag-svg" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#009C3B"/><polygon points="12,2 22,8 12,14 2,8" fill="#FFDF00"/><circle cx="12" cy="8" r="3.3" fill="#002776"/></svg>`,
    en: `<svg class="flag-svg" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#012169"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" stroke-width="2.6"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" stroke-width="1.3"/><path d="M12,0 V16 M0,8 H24" stroke="#FFFFFF" stroke-width="4.2"/><path d="M12,0 V16 M0,8 H24" stroke="#C8102E" stroke-width="2.2"/></svg>`
  };

  const LANG_CODES = {
    "pt-PT": "PT-PT",
    "pt-BR": "PT-BR",
    en: "EN"
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {
      // Ignore storage restrictions
    }
    const hour = new Date().getHours();
    return hour >= 6 && hour < 18 ? "light" : "dark";
  }

  function applyTheme(theme, persist) {
    const resolved = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", resolved);
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, resolved);
      } catch (_) {
        // Ignore storage restrictions
      }
    }
    updateThemeIcon();
  }

  function updateThemeIcon() {
    const btn = document.getElementById("themeToggleBtn");
    const sunIcon = document.getElementById("iconSun");
    const moonIcon = document.getElementById("iconMoon");
    if (!btn) return;

    const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
    const data = window.PortfolioI18n.getLocaleData();
    const isDark = currentTheme === "dark";

    const label = isDark ? data.nav.themeLight : data.nav.themeDark;
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    if (sunIcon) sunIcon.style.display = isDark ? "inline-block" : "none";
    if (moonIcon) moonIcon.style.display = isDark ? "none" : "inline-block";
  }

  function updateLanguageDropdownUI() {
    const locale = window.PortfolioI18n.current;
    const flagSlot = document.getElementById("currentLangFlag");
    const codeSlot = document.getElementById("currentLangCode");
    if (flagSlot) flagSlot.innerHTML = FLAG_SVGS[locale] || FLAG_SVGS["pt-PT"];
    if (codeSlot) codeSlot.textContent = LANG_CODES[locale] || "PT-PT";

    document.querySelectorAll("[data-lang-option]").forEach((opt) => {
      const active = opt.getAttribute("data-lang-option") === locale;
      opt.classList.toggle("active", active);
      opt.setAttribute("aria-selected", String(active));
    });
  }

  function initLanguageDropdown() {
    const dropdown = document.getElementById("langDropdown");
    const trigger = document.getElementById("langTrigger");
    if (!dropdown || !trigger) return;

    const close = () => {
      dropdown.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    };

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !dropdown.classList.contains("open");
      dropdown.classList.toggle("open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });

    document.querySelectorAll("[data-lang-option]").forEach((opt) => {
      opt.addEventListener("click", () => {
        const chosen = opt.getAttribute("data-lang-option");
        window.PortfolioI18n.setLocale(chosen);
        close();
      });
    });

    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target)) close();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  function renderMetrics(data) {
    const el = document.getElementById("heroMetrics");
    if (!el) return;
    el.innerHTML = data.hero.metrics
      .map(
        (m) => `
        <div>
          <span class="metric-value">${escapeHtml(m.value)}</span>
          <span class="metric-label">${escapeHtml(m.label)}</span>
        </div>
      `
      )
      .join("");
  }

  function renderFilterTabs(data) {
    const el = document.getElementById("filterTabs");
    if (!el) return;
    const filters = data.sections.projects.filters;
    const keys = ["all", "games", "fullstack", "product", "ip"];

    el.innerHTML = keys
      .map(
        (key) => `
        <button
          type="button"
          class="filter-tab${activeFilter === key ? " active" : ""}"
          data-filter="${key}"
          role="tab"
          aria-selected="${activeFilter === key}"
        >${escapeHtml(filters[key])}</button>
      `
      )
      .join("");

    el.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter") || "all";
        renderFilterTabs(window.PortfolioI18n.getLocaleData());
        renderProjects(window.PortfolioI18n.getLocaleData());
      });
    });
  }

  function renderProjects(data) {
    const el = document.getElementById("projectsGrid");
    if (!el) return;

    const labels = data.sections.projects.labels;
    const items = data.projects.filter((p) => {
      if (activeFilter === "all") return true;
      return p.categories.includes(activeFilter);
    });

    el.innerHTML = items
      .map((p) => {
        let mediaClass = "project-media";
        if (p.cover) {
          if (p.cover.endsWith(".svg")) {
            mediaClass += " contain-light";
          } else if (p.cover.includes("logo") || p.cover.includes("quark-1")) {
            mediaClass += " contain-dark";
          }
        }

        const mediaHtml = p.cover
          ? `
            <div class="${mediaClass}">
              <img src="${escapeHtml(p.cover)}" alt="${escapeHtml(p.title)}" loading="lazy">
            </div>
          `
          : "";

        const linksHtml = (p.links || [])
          .map(
            (l) => `
            <a class="ext-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>
          `
          )
          .join("");

        return `
          <article class="project-card" data-project-id="${escapeHtml(p.id)}">
            ${mediaHtml}
            <div class="project-body">
              <div class="project-meta-top">
                <span class="project-highlight">${escapeHtml(p.highlight)}</span>
                <span>${escapeHtml(p.year)}</span>
              </div>
              <h3 class="project-title">${escapeHtml(p.title)}</h3>
              <p class="project-summary">${escapeHtml(p.summary)}</p>
              <div class="project-specs">
                <div class="spec-row"><strong>${escapeHtml(labels.role)}:</strong> ${escapeHtml(p.role)}</div>
                <div class="spec-row"><strong>${escapeHtml(labels.stack)}:</strong> <span class="spec-mono">${escapeHtml(p.stack.join(", "))}</span></div>
                <div class="spec-row"><strong>${escapeHtml(labels.methodology)}:</strong> <span class="spec-mono">${escapeHtml(p.methodology.join(", "))}</span></div>
              </div>
              <div class="project-actions">
                <button type="button" class="text-action" data-open-modal="${escapeHtml(p.id)}">${escapeHtml(labels.details)}</button>
                ${linksHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    el.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal(btn.getAttribute("data-open-modal"));
      });
    });
  }

  function renderSkills(data) {
    const grid = document.getElementById("skillsGrid");
    if (grid && Array.isArray(data.skillCategories)) {
      grid.innerHTML = data.skillCategories
        .map(
          (cat) => `
          <div class="skill-card">
            <h3 class="skill-card-title">${escapeHtml(cat.title)}</h3>
            <div class="skill-list">
              ${cat.skills
                .map(
                  (s) => `
                  <div>
                    <div class="skill-row-head">
                      <span class="skill-name">${escapeHtml(s.name)}</span>
                      <span class="skill-pct">${s.level}%</span>
                    </div>
                    <div class="skill-track" role="progressbar" aria-valuenow="${s.level}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(s.name)}">
                      <div class="skill-fill" style="width: ${s.level}%"></div>
                    </div>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        `
        )
        .join("");
    }
  }

  function openModal(projectId) {
    const data = window.PortfolioI18n.getLocaleData();
    const project = data.projects.find((p) => p.id === projectId);
    const backdrop = document.getElementById("projectModal");
    const body = document.getElementById("modalBody");
    if (!project || !backdrop || !body) return;

    const labels = data.sections.projects.labels;
    const galleryHtml =
      project.gallery && project.gallery.length > 0
        ? `
          <img id="modalMainImage" class="modal-gallery-main" src="${escapeHtml(project.gallery[0])}" alt="${escapeHtml(project.title)}">
          ${
            project.gallery.length > 1
              ? `<div class="modal-thumbs">${project.gallery
                  .map(
                    (src) =>
                      `<img class="modal-thumb" src="${escapeHtml(src)}" alt="${escapeHtml(project.title)}" data-thumb-src="${escapeHtml(src)}">`
                  )
                  .join("")}</div>`
              : ""
          }
        `
        : "";

    const linksHtml =
      project.links && project.links.length > 0
        ? `
          <div class="modal-section">
            <h4>${escapeHtml(labels.links)}</h4>
            <div class="contact-links">
              ${project.links
                .map(
                  (l) =>
                    `<a class="btn btn-primary" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`
                )
                .join("")}
            </div>
          </div>
        `
        : "";

    body.innerHTML = `
      <div class="modal-top">
        <div>
          <div class="hero-kicker" style="margin-bottom: 4px;">${escapeHtml(project.highlight)} · ${escapeHtml(project.year)}</div>
          <h3 class="section-title" style="margin-bottom: 4px;">${escapeHtml(project.title)}</h3>
          <div style="font-size: 0.9rem; color: var(--ink-secondary);"><strong>${escapeHtml(labels.role)}:</strong> ${escapeHtml(project.role)}</div>
        </div>
        <button type="button" class="modal-close" id="modalCloseBtn">${escapeHtml(labels.close)}</button>
      </div>
      ${galleryHtml}
      <div class="modal-section">
        <h4>${escapeHtml(labels.overview)}</h4>
        <p>${escapeHtml(project.summary)}</p>
      </div>
      <div class="modal-section">
        <h4>${escapeHtml(labels.stack)} &amp; ${escapeHtml(labels.methodology)}</h4>
        <p class="spec-mono">${escapeHtml(project.stack.join(", "))} · ${escapeHtml(project.methodology.join(", "))}</p>
      </div>
      <div class="modal-section">
        <h4>${escapeHtml(labels.deliverables)}</h4>
        <ul>
          ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </div>
      ${linksHtml}
    `;

    body.querySelectorAll("[data-thumb-src]").forEach((img) => {
      img.addEventListener("click", () => {
        const main = document.getElementById("modalMainImage");
        if (main) main.src = img.getAttribute("data-thumb-src");
      });
    });

    const closeBtn = document.getElementById("modalCloseBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const backdrop = document.getElementById("projectModal");
    if (!backdrop) return;
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("contactFeedback");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const subjectEl = document.getElementById("contactSubject");
      const emailEl = document.getElementById("contactEmail");
      const messageEl = document.getElementById("contactMessage");
      const submitBtn = form.querySelector('button[type="submit"]');

      const subject = (subjectEl?.value || "").trim();
      const email = (emailEl?.value || "").trim();
      const message = (messageEl?.value || "").trim();
      if (!subject || !email || !message) return;

      if (submitBtn) submitBtn.disabled = true;
      if (feedback) feedback.textContent = window.PortfolioI18n.t("sections.contact.sendingFeedback");

      try {
        const res = await fetch("https://formsubmit.co/ajax/rennancrpt@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            email,
            _replyto: email,
            _subject: `[Portfolio] ${subject}`,
            subject,
            message,
            _captcha: "false"
          })
        });

        if (!res.ok) throw new Error("Request failed");
        form.reset();
        if (feedback) feedback.textContent = window.PortfolioI18n.t("sections.contact.sentFeedback");
      } catch (_) {
        const body = `From: ${email}\n\n${message}`;
        const mailto = `mailto:rennancrpt@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
        if (feedback) feedback.textContent = window.PortfolioI18n.t("sections.contact.fallbackFeedback");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  function startIdentityRotator(data) {
    if (identityTimer) {
      clearInterval(identityTimer);
      identityTimer = null;
    }

    const wordEl = document.getElementById("rotatingIdentity");
    const list = (data.hero && data.hero.identities) || [];
    if (!wordEl || list.length === 0) return;

    identityIndex = 0;
    wordEl.classList.remove("exit", "enter");
    wordEl.textContent = list[0];

    if (list.length <= 1) return;

    identityTimer = setInterval(() => {
      wordEl.classList.add("exit");
      setTimeout(() => {
        identityIndex = (identityIndex + 1) % list.length;
        wordEl.classList.remove("exit");
        wordEl.classList.add("enter");
        wordEl.textContent = list[identityIndex];
        void wordEl.offsetWidth;
        wordEl.classList.remove("enter");
      }, 280);
    }, 2400);
  }

  function renderMetaCards(data) {
    const container = document.getElementById("metaCardsGrid");
    const cards = data.sections && data.sections.stack && data.sections.stack.metaCards;
    if (!container || !Array.isArray(cards)) return;

    container.innerHTML = cards
      .map(
        (card) => `
        <div class="meta-card">
          <h3 class="meta-card-title">${escapeHtml(card.title)}</h3>
          <ul class="meta-list">
            ${card.rows
              .map(
                (row) => `
                <li class="meta-list-item">
                  ${row.label ? `<span class="meta-item-label">${escapeHtml(row.label)}</span>` : ""}
                  <span class="meta-item-value">${escapeHtml(row.value)}</span>
                  ${row.sub ? `<span class="meta-item-sub">${escapeHtml(row.sub)}</span>` : ""}
                </li>
              `
              )
              .join("")}
          </ul>
        </div>
      `
      )
      .join("");
  }

  function renderAcademicAccordion(data) {
    const container = document.getElementById("academicAccordion");
    const panels = data.sections && data.sections.academic && data.sections.academic.panels;
    if (!container || !Array.isArray(panels)) return;

    container.innerHTML = panels
      .map(
        (panel) => `
        <details class="accordion-item">
          <summary class="accordion-summary">
            <span class="accordion-heading">${escapeHtml(panel.title)}</span>
            ${panel.meta ? `<span class="accordion-meta">${escapeHtml(panel.meta)}</span>` : ""}
            <svg class="accordion-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z" clip-rule="evenodd"/>
            </svg>
          </summary>
          <div class="accordion-content">
            <ul class="academic-list">
              ${panel.entries
                .map(
                  (entry) => `
                  <li class="academic-entry">
                    <div class="academic-entry-head">
                      <span class="academic-entry-title">${escapeHtml(entry.title)}</span>
                      ${entry.period ? `<span class="academic-entry-period">${escapeHtml(entry.period)}</span>` : ""}
                    </div>
                    ${entry.org ? `<div class="academic-entry-org">${escapeHtml(entry.org)}</div>` : ""}
                    <p class="academic-entry-desc">${escapeHtml(entry.desc)}</p>
                  </li>
                `
                )
                .join("")}
            </ul>
            ${
              panel.links && panel.links.length > 0
                ? `<div class="academic-links">${panel.links
                    .map(
                      (l) =>
                        `<a class="btn" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`
                    )
                    .join("")}</div>`
                : ""
            }
          </div>
        </details>
      `
      )
      .join("");
  }

  function initMobileMenu() {
    const btn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileNavDrawer");
    if (!btn || !drawer) return;

    const close = () => {
      drawer.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    };

    btn.addEventListener("click", () => {
      const willOpen = !drawer.classList.contains("open");
      drawer.classList.toggle("open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", close);
    });
  }

  function updateWhatsappFab(data) {
    const fab = document.getElementById("floatingWhatsapp");
    if (!fab || !data.nav || !data.nav.whatsappLabel) return;
    fab.setAttribute("aria-label", data.nav.whatsappLabel);
    fab.setAttribute("title", data.nav.whatsappLabel);
  }

  function openWhatsappModal() {
    const backdrop = document.getElementById("whatsappModal");
    if (!backdrop) return;
    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    const continueBtn = document.getElementById("whatsappContinueBtn");
    if (continueBtn) continueBtn.focus();
  }

  function closeWhatsappModal() {
    const backdrop = document.getElementById("whatsappModal");
    if (!backdrop) return;
    backdrop.classList.remove("open");
    const projectModal = document.getElementById("projectModal");
    if (!projectModal || !projectModal.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  function initWhatsappModal() {
    const trigger = document.getElementById("floatingWhatsapp");
    const backdrop = document.getElementById("whatsappModal");
    const cancelBtn = document.getElementById("whatsappCancelBtn");
    const continueBtn = document.getElementById("whatsappContinueBtn");
    if (!trigger || !backdrop) return;

    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      openWhatsappModal();
    });

    if (cancelBtn) {
      cancelBtn.addEventListener("click", closeWhatsappModal);
    }

    if (continueBtn) {
      continueBtn.addEventListener("click", closeWhatsappModal);
    }

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeWhatsappModal();
    });
  }

  function renderAll(data) {
    renderMetrics(data);
    renderFilterTabs(data);
    renderProjects(data);
    renderSkills(data);
    renderMetaCards(data);
    renderAcademicAccordion(data);
    startIdentityRotator(data);
    updateThemeIcon();
    updateLanguageDropdownUI();
    updateWhatsappFab(data);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const i18n = window.PortfolioI18n;
    applyTheme(getInitialTheme(), false);
    i18n.applyStaticTranslations();
    renderAll(i18n.getLocaleData());
    initLanguageDropdown();
    initMobileMenu();
    initContactForm();
    initWhatsappModal();

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        applyTheme(current === "dark" ? "light" : "dark", true);
      });
    }

    i18n.onChange((_locale, data) => {
      renderAll(data);
    });

    const backdrop = document.getElementById("projectModal");
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        closeWhatsappModal();
      }
    });
  });
})();
