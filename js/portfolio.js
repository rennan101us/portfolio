/**
 * Portfolio UI renderer bound to PortfolioI18n (pt-BR, pt-PT, en).
 */
(function () {
  let activeFilter = "all";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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
    const keys = ["all", "fullstack", "games", "product", "ip"];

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
          } else if (p.cover.includes("logo") || p.cover.includes("nxn-launcher") || p.cover.includes("quark-1")) {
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

  function renderExperience(data) {
    const workEl = document.getElementById("experienceList");
    const eduEl = document.getElementById("educationList");

    if (workEl) {
      workEl.innerHTML = data.experience
        .map(
          (e) => `
          <article class="entry-item">
            <div class="entry-head">
              <h4 class="entry-title">${escapeHtml(e.role)}</h4>
              <span class="entry-period">${escapeHtml(e.period)}</span>
            </div>
            <p class="entry-org">${escapeHtml(e.org)}</p>
            <ul class="entry-bullets">
              ${e.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </article>
        `
        )
        .join("");
    }

    if (eduEl) {
      eduEl.innerHTML = data.education
        .map(
          (ed) => `
          <article class="entry-item">
            <div class="entry-head">
              <h4 class="entry-title">${escapeHtml(ed.degree)}</h4>
              <span class="entry-period">${escapeHtml(ed.period)}</span>
            </div>
            <p class="entry-org">${escapeHtml(ed.institution)}</p>
            <p class="entry-detail">${escapeHtml(ed.detail)}</p>
          </article>
        `
        )
        .join("");
    }
  }

  function renderStack(data) {
    const el = document.getElementById("stackTable");
    if (!el) return;
    el.innerHTML = data.stackGroups
      .map(
        (g) => `
        <div class="stack-row">
          <div class="stack-category">${escapeHtml(g.category)}</div>
          <div class="stack-items">${escapeHtml(g.items)}</div>
        </div>
      `
      )
      .join("");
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
        <h4>${escapeHtml(labels.stack)} & ${escapeHtml(labels.methodology)}</h4>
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

  function renderAll(data) {
    renderMetrics(data);
    renderFilterTabs(data);
    renderProjects(data);
    renderExperience(data);
    renderStack(data);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const i18n = window.PortfolioI18n;
    i18n.applyStaticTranslations();
    renderAll(i18n.getLocaleData());

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        i18n.setLocale(btn.getAttribute("data-lang-btn"));
      });
    });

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
      if (e.key === "Escape") closeModal();
    });
  });
})();
