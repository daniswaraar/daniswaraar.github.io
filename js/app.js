/* ==========================================================================
   Portfolio Application Controller (v2 — Visual-First & 3D World Synced)
   ========================================================================== */

(function initPortfolioApp() {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    lang: localStorage.getItem("daniswara_lang") === "en" ? "en" : "id",
    projectFilter: "all",
    certFilter: "all",
    activeProjectId: null,
    activeImageIndex: 0,
    lastFocusedEl: null,
  };

  const header = document.getElementById("site-header");
  const langButtons = document.querySelectorAll(".lang-btn");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const impactGrid = document.getElementById("impact-grid");
  const projectFilters = document.getElementById("project-filters");
  const projectsContainer = document.getElementById("projects-container");
  const servicesList = document.getElementById("services-list");
  const experienceTimeline = document.getElementById("experience-timeline");
  const educationBand = document.getElementById("education-band");
  const certFilters = document.getElementById("cert-filters");
  const certsList = document.getElementById("certs-list");

  const modal = document.getElementById("project-modal");
  const modalPanel = modal.querySelector(".modal-panel");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalGallery = document.getElementById("modal-gallery");
  const modalCaseGrid = document.getElementById("modal-case-grid");
  const modalWaCta = document.getElementById("modal-wa-cta");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  function lbl(key) {
    return DATA.ui[state.lang].labels[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = DATA.ui[state.lang][key];
      if (typeof val === "string") el.textContent = val;
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.dispatchEvent(new CustomEvent("portfolio:langchange", { detail: state.lang }));
  }

  function renderImpact() {
    impactGrid.innerHTML = DATA.impactMetrics
      .map(
        (item) => `
        <div class="metric-item">
          <dt class="metric-val">${escapeHtml(item.value)}</dt>
          <dd class="metric-lbl">${escapeHtml(item.label[state.lang])}</dd>
        </div>
      `
      )
      .join("");
  }

  function renderProjectFilters() {
    projectFilters.innerHTML = DATA.projectCategories
      .map((cat) => {
        const active = cat.id === state.projectFilter;
        return `
          <button
            type="button"
            role="tab"
            class="filter-tab ${active ? "is-active" : ""}"
            aria-selected="${active}"
            data-project-filter="${cat.id}"
          >${escapeHtml(cat.label[state.lang])}</button>
        `;
      })
      .join("");
  }

  function renderProjects() {
    const filtered = DATA.projects.filter(
      (p) => state.projectFilter === "all" || p.categories.includes(state.projectFilter)
    );

    projectsContainer.innerHTML = filtered
      .map((project, idx) => {
        const isFeatured = project.featured && state.projectFilter === "all" && idx === 0;
        const coverImg = project.images && project.images.length > 0 ? project.images[0] : null;

        const mediaHtml = coverImg
          ? `<img src="${escapeHtml(coverImg.src)}" alt="${escapeHtml(
              project.title[state.lang]
            )}" width="1280" height="800" loading="lazy" />`
          : `
            <div class="mockup-placeholder">
              <div class="mockup-top">
                <span>${escapeHtml(project.categoryLabel[state.lang])}</span>
                <span>16:10</span>
              </div>
              <div class="mockup-mid">${escapeHtml(lbl("mockupSlot"))}</div>
              <div class="mockup-path">${escapeHtml(project.assetFolder)}</div>
            </div>
          `;

        return `
          <article class="project-card ${isFeatured ? "is-featured" : ""}">
            <div class="project-media">${mediaHtml}</div>
            <div class="project-body">
              <span class="project-cat">${escapeHtml(project.categoryLabel[state.lang])}</span>
              <h3 class="project-title">${escapeHtml(project.title[state.lang])}</h3>
              <p class="project-oneline">${escapeHtml(project.oneline[state.lang])}</p>
              <div class="project-foot">
                <span class="project-badge">${escapeHtml(project.status[state.lang])}</span>
                <button type="button" class="card-btn" data-open-project="${project.id}">
                  ${escapeHtml(lbl("viewCase"))}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderExperience() {
    experienceTimeline.innerHTML = DATA.experience
      .map(
        (exp) => `
        <article class="career-row ${exp.current ? "is-current" : ""}">
          <div class="career-period">${escapeHtml(exp.period[state.lang])}</div>
          <div>
            <h3 class="career-role">${escapeHtml(exp.role)}</h3>
            <p class="career-company">${escapeHtml(exp.company)}</p>
          </div>
          <p class="career-impact">${escapeHtml(exp.impact[state.lang])}</p>
        </article>
      `
      )
      .join("");

    educationBand.innerHTML = `
      <h3 class="edu-title">${escapeHtml(DATA.education.degree[state.lang])}</h3>
      <span class="edu-meta">${escapeHtml(DATA.education.meta)}</span>
    `;
  }

  function renderCertFilters() {
    certFilters.innerHTML = DATA.certCategories
      .map((cat) => {
        const active = cat.id === state.certFilter;
        return `
          <button
            type="button"
            role="tab"
            class="filter-tab ${active ? "is-active" : ""}"
            aria-selected="${active}"
            data-cert-filter="${cat.id}"
          >${escapeHtml(cat.label[state.lang])}</button>
        `;
      })
      .join("");
  }

  function renderCerts() {
    const filtered = DATA.certifications.filter(
      (c) => state.certFilter === "all" || c.category === state.certFilter
    );

    certsList.innerHTML = filtered
      .map(
        (cert) => `
        <article class="cert-card">
          <div class="cert-meta">
            <span class="cert-cat">${escapeHtml(cert.categoryLabel)}</span>
            <span>${escapeHtml(cert.date)}</span>
          </div>
          <h3 class="cert-name">${escapeHtml(cert.name[state.lang])}</h3>
          <p class="cert-id">${escapeHtml(cert.issuerId)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderServices() {
    servicesList.innerHTML = DATA.services
      .map(
        (srv) => `
        <li class="service-pill">
          <span class="service-pill-num">${escapeHtml(srv.num)}</span>
          <span>${escapeHtml(srv.text[state.lang])}</span>
        </li>
      `
      )
      .join("");
  }

  function renderModalContent() {
    const project = DATA.projects.find((p) => p.id === state.activeProjectId);
    if (!project) return;

    modalCategory.textContent = `${project.categoryLabel[state.lang]} · ${project.status[state.lang]}`;
    modalTitle.textContent = project.title[state.lang];

    const hasImages = project.images && project.images.length > 0;
    if (hasImages) {
      const idx = Math.min(state.activeImageIndex, project.images.length - 1);
      const current = project.images[idx];
      const thumbsHtml =
        project.images.length > 1
          ? `<div class="gallery-thumbs">
              ${project.images
                .map(
                  (img, i) => `
                  <button type="button" class="thumb-btn ${
                    i === idx ? "is-active" : ""
                  }" data-thumb-idx="${i}" aria-label="${escapeHtml(img.caption[state.lang])}">
                    <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption[state.lang])}" width="320" height="180" />
                  </button>
                `
                )
                .join("")}
            </div>`
          : "";

      modalGallery.innerHTML = `
        <div class="gallery-stage">
          <img src="${escapeHtml(current.src)}" alt="${escapeHtml(
        current.caption[state.lang]
      )}" width="1280" height="720" />
          <button type="button" class="gallery-zoom-btn" data-open-lightbox>${escapeHtml(
            lbl("zoom")
          )}</button>
        </div>
        <p class="gallery-caption">${escapeHtml(current.caption[state.lang])}</p>
        ${thumbsHtml}
      `;
    } else {
      modalGallery.innerHTML = `
        <div class="gallery-stage">
          <div class="mockup-placeholder">
            <div class="mockup-top">
              <span>${escapeHtml(project.categoryLabel[state.lang])}</span>
              <span>16:10</span>
            </div>
            <div class="mockup-mid">${escapeHtml(lbl("mockupSlot"))}</div>
            <div class="mockup-path">${escapeHtml(project.assetFolder)}</div>
          </div>
        </div>
      `;
    }

    modalCaseGrid.innerHTML = `
      <div class="case-block">
        <h3 class="case-block-label">${escapeHtml(lbl("problem"))}</h3>
        <p class="case-block-text">${escapeHtml(project.problem[state.lang])}</p>
      </div>
      <div class="case-block">
        <h3 class="case-block-label">${escapeHtml(lbl("solution"))}</h3>
        <p class="case-block-text">${escapeHtml(project.solution[state.lang])}</p>
      </div>
      <div class="case-block">
        <h3 class="case-block-label">${escapeHtml(lbl("tools"))}</h3>
        <p class="case-block-text">${escapeHtml(project.tools)}</p>
      </div>
      <div class="case-block">
        <h3 class="case-block-label">${escapeHtml(lbl("impact"))}</h3>
        <p class="case-block-text">${escapeHtml(project.impact[state.lang])}</p>
      </div>
    `;

    const waText =
      state.lang === "en"
        ? `Hi Daniswara, I saw your "${project.title.en}" case study and would like to discuss a similar system.`
        : `Halo Daniswara, saya melihat studi kasus "${project.title.id}" dan tertarik mendiskusikan sistem serupa.`;
    modalWaCta.href = `https://wa.me/6283865643727?text=${encodeURIComponent(waText)}`;
  }

  function openProjectModal(projectId) {
    state.lastFocusedEl = document.activeElement;
    state.activeProjectId = projectId;
    state.activeImageIndex = 0;
    renderModalContent();
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    modalPanel.focus();
  }

  function closeProjectModal() {
    modal.hidden = true;
    state.activeProjectId = null;
    if (lightbox.hidden && mobileDrawer.hidden) {
      document.body.classList.remove("no-scroll");
    }
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  function openLightbox() {
    const project = DATA.projects.find((p) => p.id === state.activeProjectId);
    if (!project || !project.images || !project.images.length) return;
    const current = project.images[state.activeImageIndex];
    lightboxImg.src = current.src;
    lightboxImg.alt = current.caption[state.lang];
    lightboxCaption.textContent = current.caption[state.lang];
    lightbox.hidden = false;
    document.getElementById("lightbox-close-btn").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    if (!modal.hidden) modalPanel.focus();
  }

  function openDrawer() {
    mobileDrawer.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
  }

  function closeDrawer() {
    mobileDrawer.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    if (modal.hidden && lightbox.hidden) {
      document.body.classList.remove("no-scroll");
    }
  }

  function renderAll() {
    applyStaticTranslations();
    renderImpact();
    renderProjectFilters();
    renderProjects();
    renderExperience();
    renderCertFilters();
    renderCerts();
    renderServices();
    if (state.activeProjectId) renderModalContent();
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-lang");
      if (next && next !== state.lang) {
        state.lang = next;
        localStorage.setItem("daniswara_lang", next);
        renderAll();
      }
    });
  });

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      if (mobileDrawer.hidden) openDrawer();
      else closeDrawer();
    });
  }

  document.addEventListener("click", (evt) => {
    const target = evt.target;
    if (!(target instanceof Element)) return;

    const projFilterBtn = target.closest("[data-project-filter]");
    if (projFilterBtn) {
      state.projectFilter = projFilterBtn.getAttribute("data-project-filter");
      renderProjectFilters();
      renderProjects();
      return;
    }

    const certFilterBtn = target.closest("[data-cert-filter]");
    if (certFilterBtn) {
      state.certFilter = certFilterBtn.getAttribute("data-cert-filter");
      renderCertFilters();
      renderCerts();
      return;
    }

    const openProjBtn = target.closest("[data-open-project]");
    if (openProjBtn) {
      openProjectModal(openProjBtn.getAttribute("data-open-project"));
      return;
    }

    const thumbBtn = target.closest("[data-thumb-idx]");
    if (thumbBtn) {
      state.activeImageIndex = Number(thumbBtn.getAttribute("data-thumb-idx")) || 0;
      renderModalContent();
      return;
    }

    if (target.closest("[data-open-lightbox]")) {
      openLightbox();
      return;
    }

    if (target.closest("[data-close-lightbox]")) {
      closeLightbox();
      return;
    }

    if (target.closest("[data-close-modal]")) {
      closeProjectModal();
      return;
    }

    if (target.closest("[data-close-drawer]")) {
      closeDrawer();
    }
  });

  document.addEventListener("keydown", (evt) => {
    if (evt.key === "Escape") {
      if (!lightbox.hidden) closeLightbox();
      else if (!modal.hidden) closeProjectModal();
      else if (!mobileDrawer.hidden) closeDrawer();
    }
  });

  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  if (DATA.assets && DATA.assets.heroBg) {
    const heroBgImg = document.getElementById("hero-flora-bg");
    if (heroBgImg) {
      heroBgImg.src = DATA.assets.heroBg;
      heroBgImg.hidden = false;
    }
  }
  if (DATA.assets && DATA.assets.portrait) {
    const portraitImg = document.getElementById("portrait-img");
    const portraitPlaceholder = document.getElementById("portrait-placeholder");
    if (portraitImg) {
      portraitImg.src = DATA.assets.portrait;
      portraitImg.hidden = false;
    }
    if (portraitPlaceholder) portraitPlaceholder.hidden = true;
  }

  renderAll();
})();
