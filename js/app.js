/* ==========================================================================
   Daniswara Portfolio Controller (Adika Ananda style)
   - Dark / Light theme toggle (persisted)
   - Bilingual ID / EN switcher (persisted)
   - Scroll-progress bar + active navbar pill tracking
   - Featured KPR 4-screen spotlight + Modal + Lightbox
   - Filterable Skills, Projects, and Year-grouped Certifications
   - WhatsApp quick message form
   ========================================================================== */

(function initApp() {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    lang: localStorage.getItem("daniswara_lang") === "en" ? "en" : "id",
    theme: localStorage.getItem("daniswara_theme") === "light" ? "light" : "dark",
    skillFilter: "all",
    projectFilter: "all",
    certFilter: "all",
    spotlightIdx: 0,
    modalProjectId: null,
    modalImgIdx: 0,
    lastFocused: null,
  };

  const progressBar = document.getElementById("scroll-progress");
  const navLinks = document.querySelectorAll(".nav-link");
  const langButtons = document.querySelectorAll(".lang-btn");
  const themeBtn = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-menu");

  const aboutMeta = document.getElementById("about-meta");
  const impactList = document.getElementById("impact-list");
  const skillFilters = document.getElementById("skill-filters");
  const skillsGrid = document.getElementById("skills-grid");
  const spotlightCard = document.getElementById("spotlight-card");
  const projectFilters = document.getElementById("project-filters");
  const projectsGrid = document.getElementById("projects-grid");
  const sideProjectsGrid = document.getElementById("side-projects-grid");
  const certFilters = document.getElementById("cert-filters");
  const certsBody = document.getElementById("certs-body");
  const galleryGrid = document.getElementById("gallery-grid");
  const timelineList = document.getElementById("timeline-list");
  const eduCard = document.getElementById("edu-card");
  const journeySkills = document.getElementById("journey-skills");

  const modal = document.getElementById("project-modal");
  const modalPanel = modal.querySelector(".modal-panel");
  const modalCat = document.getElementById("modal-cat");
  const modalTitle = document.getElementById("modal-title");
  const modalGallery = document.getElementById("modal-gallery");
  const modalCase = document.getElementById("modal-case");
  const modalWa = document.getElementById("modal-wa");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-cap");

  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");
  const fabStack = document.getElementById("fab-stack");
  const fabAi = document.getElementById("fab-ai");
  const aiPanel = document.getElementById("ai-chat-panel");
  const aiClose = document.getElementById("ai-chat-close");
  const aiMessages = document.getElementById("ai-chat-messages");
  const aiChips = document.getElementById("ai-chat-chips");
  const aiForm = document.getElementById("ai-chat-form");
  const aiInput = document.getElementById("ai-chat-input");
  const aiSend = document.getElementById("ai-chat-send");

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function lbl(key) {
    return DATA.ui[state.lang].labels[key] || key;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
  }

  function applyStaticText() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      const v = DATA.ui[state.lang][k];
      if (typeof v === "string") el.textContent = v;
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function renderAbout() {
    aboutMeta.innerHTML = DATA.aboutMeta
      .map(
        (m) => `
        <div class="meta-item">
          <dt>${esc(m.k[state.lang])}</dt>
          <dd>${esc(m.v[state.lang])}</dd>
        </div>
      `
      )
      .join("");

    impactList.innerHTML = DATA.impact
      .map(
        (i) => `
        <div class="impact-row">
          <dt>${esc(i.val)}</dt>
          <dd>${esc(i.lbl[state.lang])}</dd>
        </div>
      `
      )
      .join("");
  }

  function renderSkills() {
    if (!skillFilters || !skillsGrid) return;
    skillFilters.innerHTML = DATA.skillCategories
      .map((c) => {
        const active = c.id === state.skillFilter;
        return `<button type="button" role="tab" class="filter-pill ${
          active ? "is-active" : ""
        }" aria-selected="${active}" data-skill-filter="${c.id}">${esc(
          c.label[state.lang]
        )}</button>`;
      })
      .join("");

    const items = DATA.skills.filter(
      (s) => state.skillFilter === "all" || s.cat === state.skillFilter
    );

    skillsGrid.innerHTML = items
      .map(
        (s) => `
        <article class="skill-card">
          <span class="skill-badge" aria-hidden="true">${esc(s.code)}</span>
          <h3 class="skill-name">${esc(s.name)}</h3>
          <p class="skill-sub">${esc(s.sub)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderSpotlight() {
    if (!spotlightCard) return;
    const feat = DATA.projects.find((p) => p.featured);
    if (!feat || !feat.images.length) return;
    const img = feat.images[state.spotlightIdx] || feat.images[0];

    spotlightCard.innerHTML = `
      <div class="spotlight-media">
        <img src="${esc(img.src)}" alt="${esc(img.caption[state.lang])}" width="1280" height="800" />
      </div>
      <div class="spotlight-body">
        <span class="proj-cat">${esc(feat.categoryLabel[state.lang])}</span>
        <h3 class="proj-title">${esc(feat.title[state.lang])}</h3>
        <p class="proj-desc">${esc(feat.desc[state.lang])}</p>
        <div class="spotlight-tabs" role="tablist" aria-label="Pilih layar mockup KPR">
          ${feat.images
            .map(
              (im, idx) => `
            <button type="button" role="tab" class="spot-tab ${
              idx === state.spotlightIdx ? "is-active" : ""
            }" aria-selected="${idx === state.spotlightIdx}" data-spot-idx="${idx}">${esc(
                im.tab
              )}</button>
          `
            )
            .join("")}
        </div>
        <div class="proj-foot">
          <span class="proj-stack">${esc(img.caption[state.lang])}</span>
          <button type="button" class="text-action" data-open-project="${feat.id}">${esc(
      lbl("openCase")
    )}</button>
        </div>
      </div>
    `;
  }

  function renderProjects() {
    projectFilters.innerHTML = DATA.projectCategories
      .map((c) => {
        const active = c.id === state.projectFilter;
        return `<button type="button" role="tab" class="filter-pill ${
          active ? "is-active" : ""
        }" aria-selected="${active}" data-project-filter="${c.id}">${esc(
          c.label[state.lang]
        )}</button>`;
      })
      .join("");

    const list = DATA.projects.filter(
      (p) => state.projectFilter === "all" || p.categories.includes(state.projectFilter)
    );

    projectsGrid.innerHTML = list
      .map((p) => {
        const cover = p.images && p.images.length ? p.images[0] : null;
        const media = cover
          ? `<img src="${esc(cover.src)}" alt="${esc(p.title[state.lang])}" width="1280" height="800" loading="lazy" />`
          : `
            <div class="inprogress-slot">
              <div class="ip-head">
                <span class="ip-pill">${esc(lbl("slot"))}</span>
                <span class="ip-ratio">16:10</span>
              </div>
              <div class="ip-center">
                <p class="ip-title">${esc(p.categoryLabel[state.lang])}</p>
                <p class="ip-sub">${esc(lbl("slotSub"))}</p>
              </div>
              <div class="ip-path">${esc(p.assetFolder)}</div>
            </div>
          `;

        return `
          <article class="proj-card ${p.featured ? "is-unggulan" : ""}">
            <div class="proj-media">${media}</div>
            <div class="proj-body">
              <div class="proj-meta-bar">
                <span class="proj-cat">${esc(p.categoryLabel[state.lang])}</span>
                ${
                  p.featured
                    ? `<span class="unggulan-badge">${esc(lbl("featuredBadge"))}</span>`
                    : ""
                }
              </div>
              <h3 class="project-title proj-title">${esc(p.title[state.lang])}</h3>
              <p class="proj-desc">${esc(p.desc[state.lang])}</p>
              <div class="proj-foot">
                <span class="proj-stack">${esc(p.tools)}</span>
                <button type="button" class="text-action" data-open-project="${p.id}">${esc(
          lbl("openCase")
        )}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function findProjectById(id) {
    return (
      DATA.projects.find((x) => x.id === id) ||
      (DATA.sideProjects || []).find((x) => x.id === id) ||
      null
    );
  }

  function renderSideProjects() {
    if (!sideProjectsGrid || !DATA.sideProjects) return;

    sideProjectsGrid.innerHTML = DATA.sideProjects
      .map((p) => {
        const cover = p.images && p.images.length ? p.images[0] : null;
        const badgeCls =
          p.statusType === "live"
            ? "side-badge is-live"
            : p.statusType === "soon"
            ? "side-badge is-soon"
            : "side-badge";
        const slotPill = p.slotLabel ? p.slotLabel[state.lang] : lbl("slot");
        const slotMeta = p.slotMeta || p.assetFolder;
        const media = cover
          ? `<img src="${esc(cover.src)}" alt="${esc(p.title[state.lang])}" width="1024" height="1024" loading="lazy" />`
          : `
            <div class="inprogress-slot">
              <div class="ip-head">
                <span class="ip-pill">${esc(slotPill)}</span>
                <span class="ip-ratio">R&amp;D</span>
              </div>
              <div class="ip-center">
                <p class="ip-title">${esc(p.title[state.lang])}</p>
                <p class="ip-sub">${esc(slotMeta)}</p>
              </div>
              <div class="ip-path">${esc(p.categoryLabel[state.lang])}</div>
            </div>
          `;

        return `
          <article class="proj-card side-card">
            <div class="proj-media">${media}</div>
            <div class="proj-body">
              <div class="proj-meta-bar">
                <span class="proj-cat">${esc(p.categoryLabel[state.lang])}</span>
                ${
                  p.statusBadge
                    ? `<span class="${badgeCls}">${esc(p.statusBadge[state.lang])}</span>`
                    : ""
                }
              </div>
              <h3 class="project-title proj-title">${esc(p.title[state.lang])}</h3>
              <p class="proj-desc">${esc(p.desc[state.lang])}</p>
              <div class="proj-foot">
                ${
                  p.externalUrl
                    ? `<a class="proj-ext-link" href="${esc(p.externalUrl)}" target="_blank" rel="noopener noreferrer">${esc(
                        p.externalLabel[state.lang]
                      )}</a>`
                    : `<span class="proj-stack">${esc(p.tools)}</span>`
                }
                <button type="button" class="text-action" data-open-project="${p.id}">${esc(
          lbl("openCase")
        )}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderCerts() {
    certFilters.innerHTML = DATA.certCategories
      .map((c) => {
        const active = c.id === state.certFilter;
        return `<button type="button" role="tab" class="sheet-filter-btn ${
          active ? "is-active" : ""
        }" aria-selected="${active}" data-cert-filter="${c.id}">${esc(
          c.label[state.lang]
        )}</button>`;
      })
      .join("");

    const filtered = DATA.certifications.filter(
      (c) => state.certFilter === "all" || c.cat === state.certFilter
    );

    const buildCard = (r, isClone = false) => `
      <article class="cert-slide">
        ${
          r.img
            ? `<button type="button" class="cert-thumb-btn" data-open-img="${esc(
                r.img
              )}" data-open-cap="${esc(r.name[state.lang])}" ${
                isClone ? 'tabindex="-1"' : ""
              } aria-label="${esc(r.name[state.lang])}">
                <img src="${esc(r.img)}" alt="${
                isClone ? "" : esc(r.name[state.lang])
              }" width="480" height="330" decoding="async" />
              </button>`
            : `<div class="cert-thumb-placeholder">
                <strong>${esc(r.tag)}</strong>
                <span>${esc(r.year)}</span>
              </div>`
        }
        <div class="cert-slide-body">
          <div class="cert-slide-top">
            <span class="cert-tag">${esc(r.tag)}</span>
            <span class="cert-year-badge">${esc(r.year)}</span>
          </div>
          <h4 class="cert-title">${esc(r.name[state.lang])}</h4>
          <p class="cert-meta">${esc(r.meta)}</p>
          ${
            r.img
              ? `<div class="cert-slide-foot">
                  <button type="button" class="cert-view-btn" data-open-img="${esc(
                    r.img
                  )}" data-open-cap="${esc(r.name[state.lang])}" ${
                  isClone ? 'tabindex="-1"' : ""
                }>${esc(lbl("viewCert"))}</button>
                </div>`
              : ""
          }
        </div>
      </article>
    `;

    const isAuto = state.certFilter === "all";
    certsBody.classList.toggle("is-auto", isAuto);
    certsBody.scrollLeft = 0;
    const navWrap = document.querySelector(".carousel-nav");
    if (navWrap) navWrap.hidden = isAuto;

    if (isAuto) {
      const groupHtml = filtered.map((r) => buildCard(r, false)).join("");
      const cloneHtml = filtered.map((r) => buildCard(r, true)).join("");
      certsBody.innerHTML = groupHtml + cloneHtml;
      startCertMarquee();
    } else {
      stopCertMarquee();
      certsBody.innerHTML = filtered.map((r) => buildCard(r, false)).join("");
      certsBody.scrollLeft = 0;
    }
  }

  let certMarqueeRaf = null;
  let certMarqueePaused = false;
  let certMarqueeLastTs = 0;

  function stopCertMarquee() {
    if (certMarqueeRaf) {
      cancelAnimationFrame(certMarqueeRaf);
      certMarqueeRaf = null;
    }
  }

  function startCertMarquee() {
    stopCertMarquee();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    certMarqueeLastTs = 0;
    certsBody.scrollLeft = 0;

    function tick(ts) {
      if (!certsBody.classList.contains("is-auto")) {
        certMarqueeRaf = null;
        return;
      }
      if (!certMarqueeLastTs) certMarqueeLastTs = ts;
      const dt = Math.min((ts - certMarqueeLastTs) / 1000, 0.05);
      certMarqueeLastTs = ts;

      if (!certMarqueePaused) {
        const halfW = certsBody.scrollWidth / 2;
        if (halfW > 0) {
          let next = certsBody.scrollLeft + 44 * dt;
          if (next >= halfW) next -= halfW;
          certsBody.scrollLeft = next;
        }
      }
      certMarqueeRaf = requestAnimationFrame(tick);
    }

    certMarqueeRaf = requestAnimationFrame(tick);
  }

  if (certsBody) {
    certsBody.addEventListener("pointerenter", () => {
      certMarqueePaused = true;
    });
    certsBody.addEventListener("pointerleave", () => {
      certMarqueePaused = false;
    });
    certsBody.addEventListener(
      "touchstart",
      () => {
        certMarqueePaused = true;
      },
      { passive: true }
    );
    certsBody.addEventListener(
      "touchend",
      () => {
        certMarqueePaused = false;
      },
      { passive: true }
    );
  }

  function renderGallery() {
    if (!galleryGrid || !DATA.gallery) return;
    galleryGrid.innerHTML = DATA.gallery
      .map(
        (g) => `
        <button type="button" class="gallery-tile" data-open-img="${esc(g.src)}" data-open-cap="${esc(
          g.cap[state.lang]
        )}" aria-label="${esc(g.cap[state.lang])}">
          <img src="${esc(g.src)}" alt="${esc(g.cap[state.lang])}" style="object-position:${esc(
          g.pos || "center center"
        )}" width="640" height="480" loading="lazy" />
          <span class="gallery-tile-cap">${esc(g.cap[state.lang])}</span>
        </button>
      `
      )
      .join("");
  }

  function renderExperience() {
    eduCard.innerHTML = `
      <h3>${esc(DATA.education.title[state.lang])}</h3>
      <p>${esc(DATA.education.sub[state.lang])}</p>
    `;

    if (journeySkills && DATA.journeySkills) {
      journeySkills.innerHTML = `
        <h3 class="jsk-title">${esc(DATA.journeySkills.heading[state.lang])}</h3>
        ${DATA.journeySkills.groups
          .map(
            (g) => `
          <div class="jsk-group">
            <span class="jsk-group-label">${esc(g.label[state.lang])}</span>
            <div class="jsk-pills">
              ${g.items.map((it) => `<span class="jsk-pill">${esc(it)}</span>`).join("")}
            </div>
          </div>
        `
          )
          .join("")}
      `;
    }

    timelineList.innerHTML = DATA.experience
      .map(
        (e) => `
        <li class="tl-item">
          <div class="tl-period">${esc(e.period[state.lang])}</div>
          <h3 class="tl-role">${esc(e.role)}</h3>
          <p class="tl-company">${esc(e.company)}</p>
          <p class="tl-impact">${esc(e.impact[state.lang])}</p>
        </li>
      `
      )
      .join("");
  }

  function renderModal() {
    const p = findProjectById(state.modalProjectId);
    if (!p) return;

    modalCat.textContent = p.categoryLabel[state.lang];
    modalTitle.textContent = p.title[state.lang];

    if (p.images && p.images.length) {
      const idx = Math.min(state.modalImgIdx, p.images.length - 1);
      const cur = p.images[idx];
      modalGallery.innerHTML = `
        <div class="modal-stage">
          <img src="${esc(cur.src)}" alt="${esc(cur.caption[state.lang])}" width="1280" height="720" />
          <button type="button" class="zoom-btn" data-open-lightbox>${esc(lbl("zoom"))}</button>
        </div>
        ${
          p.images.length > 1
            ? `<div class="modal-thumbs">${p.images
                .map(
                  (im, i) => `
                <button type="button" class="m-thumb ${
                  i === idx ? "is-active" : ""
                }" data-m-thumb="${i}" aria-label="${esc(im.caption[state.lang])}">
                  <img src="${esc(im.src)}" alt="${esc(im.caption[state.lang])}" width="320" height="180" />
                </button>
              `
                )
                .join("")}</div>`
            : ""
        }
      `;
    } else {
      const slotPill = p.slotLabel ? p.slotLabel[state.lang] : lbl("slot");
      const slotSub = p.slotMeta || lbl("slotSub");
      modalGallery.innerHTML = `
        <div class="modal-stage">
          <div class="inprogress-slot">
            <div class="ip-head">
              <span class="ip-pill">${esc(slotPill)}</span>
              <span class="ip-ratio">16:10</span>
            </div>
            <div class="ip-center">
              <p class="ip-title">${esc(p.title[state.lang])}</p>
              <p class="ip-sub">${esc(slotSub)}</p>
            </div>
            <div class="ip-path">${esc(p.assetFolder)}</div>
          </div>
        </div>
      `;
    }

    const formatRich = (str) =>
      esc(str).replace(/\*\*(.+?)\*\*/g, '<strong style="color:var(--text);font-weight:700">$1</strong>');

    modalCase.innerHTML = `
      <div class="case-box"><h3>${esc(lbl("problem"))}</h3><p>${formatRich(p.problem[state.lang])}</p></div>
      <div class="case-box"><h3>${esc(lbl("solution"))}</h3><p>${formatRich(p.solution[state.lang])}</p></div>
      <div class="case-box"><h3>${esc(lbl("tools"))}</h3><p>${esc(p.tools)}</p></div>
      <div class="case-box"><h3>${esc(lbl("impact"))}</h3><p>${formatRich(p.impact[state.lang])}</p></div>
    `;

    if (p.externalUrl) {
      modalWa.href = p.externalUrl;
      modalWa.textContent = p.externalLabel[state.lang];
    } else {
      const msg =
        state.lang === "en"
          ? `Hi Daniswara, I saw your "${p.title.en}" case study and would like to discuss a similar system.`
          : `Halo Daniswara, saya melihat studi kasus "${p.title.id}" dan tertarik mendiskusikan sistem serupa.`;
      modalWa.href = `https://wa.me/6283865643727?text=${encodeURIComponent(msg)}`;
      modalWa.textContent = DATA.ui[state.lang]["modal.cta"];
    }
  }

  function openModal(id) {
    state.lastFocused = document.activeElement;
    state.modalProjectId = id;
    state.modalImgIdx = 0;
    renderModal();
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    modalPanel.focus();
  }

  function closeModal() {
    modal.hidden = true;
    state.modalProjectId = null;
    if (lightbox.hidden && mobileDrawer.hidden) document.body.classList.remove("no-scroll");
    if (state.lastFocused && typeof state.lastFocused.focus === "function") state.lastFocused.focus();
  }

  function openLightbox() {
    const p = findProjectById(state.modalProjectId);
    if (!p || !p.images.length) return;
    const cur = p.images[state.modalImgIdx];
    lightboxImg.src = cur.src;
    lightboxImg.alt = cur.caption[state.lang];
    lightboxCap.textContent = cur.caption[state.lang];
    lightbox.hidden = false;
    document.getElementById("lightbox-close").focus();
  }

  function openDirectLightbox(src, cap) {
    state.lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = cap;
    lightboxCap.textContent = cap;
    lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    document.getElementById("lightbox-close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    if (!modal.hidden) {
      modalPanel.focus();
    } else {
      if (mobileDrawer.hidden) document.body.classList.remove("no-scroll");
      if (state.lastFocused && typeof state.lastFocused.focus === "function") state.lastFocused.focus();
    }
  }

  function openDrawer() {
    mobileDrawer.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
  }

  function closeDrawer() {
    mobileDrawer.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    if (modal.hidden && lightbox.hidden) document.body.classList.remove("no-scroll");
  }

  function renderAll() {
    applyTheme();
    applyStaticText();
    renderAbout();
    renderSkills();
    renderSpotlight();
    renderProjects();
    renderSideProjects();
    renderCerts();
    renderGallery();
    renderExperience();
    if (state.modalProjectId) renderModal();
  }

  // Scroll progress bar & active nav pill
  const sectionIds = ["home", "about", "projects", "certifications", "gallery", "experience"];
  function onScroll() {
    const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const pct = Math.min(Math.max((window.scrollY / max) * 100, 0), 100);
    if (progressBar) progressBar.style.width = `${pct}%`;

    let active = "home";
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 160) active = id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("data-nav") === active);
    });

    if (fabStack) {
      fabStack.classList.toggle("is-visible", window.scrollY > 360);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  // Theme & Language toggles
  themeBtn.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("daniswara_theme", state.theme);
    applyTheme();
  });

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

  menuToggle.addEventListener("click", () => {
    if (mobileDrawer.hidden) openDrawer();
    else closeDrawer();
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("msg-name").value.trim();
    const business = document.getElementById("msg-business").value.trim();
    const topic = document.getElementById("msg-topic").value.trim();
    const body = document.getElementById("msg-body").value.trim();
    const text = `Halo Daniswara, saya ${name}.\nBidang Bisnis: ${business}\nKebutuhan: ${topic}\n\n${body}`;
    formFeedback.textContent = lbl("sentOk");
    window.open(
      `https://wa.me/6283865643727?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  });

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;

    const sf = t.closest("[data-skill-filter]");
    if (sf) {
      state.skillFilter = sf.getAttribute("data-skill-filter");
      renderSkills();
      return;
    }

    const st = t.closest("[data-spot-idx]");
    if (st) {
      state.spotlightIdx = Number(st.getAttribute("data-spot-idx")) || 0;
      renderSpotlight();
      return;
    }

    const pf = t.closest("[data-project-filter]");
    if (pf) {
      state.projectFilter = pf.getAttribute("data-project-filter");
      renderProjects();
      return;
    }

    const cf = t.closest("[data-cert-filter]");
    if (cf) {
      state.certFilter = cf.getAttribute("data-cert-filter");
      renderCerts();
      return;
    }

    const op = t.closest("[data-open-project]");
    if (op) {
      openModal(op.getAttribute("data-open-project"));
      return;
    }

    const mt = t.closest("[data-m-thumb]");
    if (mt) {
      state.modalImgIdx = Number(mt.getAttribute("data-m-thumb")) || 0;
      renderModal();
      return;
    }

    if (t.closest("[data-open-lightbox]")) {
      openLightbox();
      return;
    }
    const directImg = t.closest("[data-open-img]");
    if (directImg) {
      openDirectLightbox(
        directImg.getAttribute("data-open-img"),
        directImg.getAttribute("data-open-cap") || ""
      );
      return;
    }
    if (t.closest("[data-close-lightbox]")) {
      closeLightbox();
      return;
    }
    if (t.closest("[data-close-modal]")) {
      closeModal();
      return;
    }
    if (t.closest("[data-close-drawer]")) {
      closeDrawer();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lightbox.hidden) closeLightbox();
      else if (!modal.hidden) closeModal();
      else if (!mobileDrawer.hidden) closeDrawer();
    }
  });

  const yr = document.getElementById("footer-year");
  if (yr) yr.textContent = String(new Date().getFullYear());

  // Smooth 60 FPS 3D Scroll Choreography & Mouse Parallax (zero WebGL lag)
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const heroStage = document.getElementById("hero-3d-stage");
  const heroSection = document.getElementById("home");
  const heroWatermark = document.querySelector(".hero-watermark");
  const heroOrbitals = document.querySelector(".orbital-arcs");
  const tiltLeftCard = document.querySelector(".tilt-left");
  const tiltRightCard = document.querySelector(".tilt-right");
  const showcaseBand = document.querySelector(".showcase-band");
  const showcaseWall = document.querySelector(".showcase-wall");
  const wallColA = document.querySelector(".wall-col.col-a");
  const wallColB = document.querySelector(".wall-col.col-b");
  const wallColC = document.querySelector(".wall-col.col-c");

  if (!prefersReduced) {
    const motion = { mx: 0, my: 0, tmx: 0, tmy: 0, sy: 0, tsy: window.scrollY };

    if (heroSection) {
      heroSection.addEventListener(
        "pointermove",
        (e) => {
          const rect = heroSection.getBoundingClientRect();
          motion.tmx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
          motion.tmy = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;

          // Cursor light: spotlight on the hero + a brightened copy of the portrait revealed around the pointer
          heroSection.classList.add("is-lit");
          heroSection.style.setProperty("--sx", `${(e.clientX - rect.left).toFixed(0)}px`);
          heroSection.style.setProperty("--sy", `${(e.clientY - rect.top).toFixed(0)}px`);
          if (heroStage) {
            const sr = heroStage.getBoundingClientRect();
            heroStage.style.setProperty("--px", `${(e.clientX - sr.left).toFixed(0)}px`);
            heroStage.style.setProperty("--py", `${(e.clientY - sr.top).toFixed(0)}px`);
          }
        },
        { passive: true }
      );
      heroSection.addEventListener("pointerleave", () => {
        motion.tmx = 0;
        motion.tmy = 0;
        heroSection.classList.remove("is-lit");
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        motion.tsy = window.scrollY;
      },
      { passive: true }
    );

    function tick3D() {
      motion.mx += (motion.tmx - motion.mx) * 0.08;
      motion.my += (motion.tmy - motion.my) * 0.08;
      motion.sy += (motion.tsy - motion.sy) * 0.12;

      const heroH = heroSection ? heroSection.offsetHeight : 800;
      const heroProg = Math.min(Math.max(motion.sy / Math.max(heroH, 1), 0), 1.2);

      // 1. Hero 3D layered depth on scroll + pointer tilt
      if (heroStage) {
        const rotY = motion.mx * 16 + heroProg * 14;
        const rotX = -motion.my * 10 - heroProg * 8;
        const ty = heroProg * -52;
        const sc = 1 + heroProg * 0.07;
        heroStage.style.transform = `perspective(1000px) translate3d(0, ${ty.toFixed(1)}px, 0) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      }

      if (heroWatermark) {
        heroWatermark.style.transform = `translate3d(calc(-50% + ${(motion.mx * -26).toFixed(1)}px), ${(heroProg * 78).toFixed(1)}px, 0) scale(${(1 + heroProg * 0.06).toFixed(3)})`;
      }

      if (heroOrbitals) {
        heroOrbitals.style.transform = `translate(-50%, -48%) rotate(${(heroProg * 36 + motion.mx * 8).toFixed(2)}deg) scale(${(1 + heroProg * 0.12).toFixed(3)})`;
      }

      if (tiltLeftCard && window.innerWidth > 680) {
        tiltLeftCard.style.transform = `translate3d(0, ${(heroProg * -34).toFixed(1)}px, 0) rotate(${(-2.4 - heroProg * 3).toFixed(2)}deg)`;
      }
      if (tiltRightCard && window.innerWidth > 680) {
        tiltRightCard.style.transform = `translate3d(0, ${(heroProg * -54).toFixed(1)}px, 0) rotate(${(2 + heroProg * 3.5).toFixed(2)}deg)`;
      }

      // 2. Scroll-driven 3D tilted UI wall collage (3 opposing depth columns)
      if (showcaseBand && showcaseWall && window.innerWidth > 980) {
        const rect = showcaseBand.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const prog = Math.min(Math.max((vh - rect.top) / (vh + rect.height), 0), 1);
        const shift = (prog - 0.5) * 90;
        const rotY = -16 + prog * 12;
        const rotX = 6 - prog * 10;
        showcaseWall.style.transform = `perspective(1100px) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) rotateZ(-4deg) scale(1.06)`;
        if (wallColA) wallColA.style.transform = `translate3d(0, ${(-shift * 0.85).toFixed(1)}px, 0)`;
        if (wallColB) wallColB.style.transform = `translate3d(0, ${(shift * 0.95 - 18).toFixed(1)}px, 0)`;
        if (wallColC) wallColC.style.transform = `translate3d(0, ${(-shift * 0.75 + 16).toFixed(1)}px, 0)`;
      }

      requestAnimationFrame(tick3D);
    }

    requestAnimationFrame(tick3D);

    // 3. Interactive 3D tilt on project cards on pointer hover
    document.addEventListener(
      "pointermove",
      (e) => {
        const card = e.target instanceof Element ? e.target.closest(".proj-card, .spotlight-card") : null;
        if (!card || window.innerWidth <= 980) return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
        const py = (e.clientY - r.top) / Math.max(r.height, 1) - 0.5;
        card.style.transform = `perspective(900px) rotateY(${(px * 6).toFixed(2)}deg) rotateX(${(-py * 5).toFixed(2)}deg) translateY(-3px)`;
      },
      { passive: true }
    );

    document.addEventListener(
      "pointerout",
      (e) => {
        const card = e.target instanceof Element ? e.target.closest(".proj-card, .spotlight-card") : null;
        if (card && !card.contains(e.relatedTarget)) {
          card.style.transform = "";
        }
      },
      { passive: true }
    );
  }

  // Smooth scroll-reveal observer (fast trigger, zero blank-section flash)
  const sections = document.querySelectorAll(".section, .showcase-band");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    sections.forEach((sec) => sec.classList.add("reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 140px 0px" }
    );
    sections.forEach((sec) => io.observe(sec));
  }

  const certPrev = document.getElementById("cert-prev");
  const certNext = document.getElementById("cert-next");
  if (certPrev && certNext && certsBody) {
    certPrev.addEventListener("click", () => {
      certsBody.scrollBy({ left: -340, behavior: "smooth" });
    });
    certNext.addEventListener("click", () => {
      certsBody.scrollBy({ left: 340, behavior: "smooth" });
    });
  }

  // ==========================================================================
  // TANYA AI WIDGET (Secure Google Apps Script -> Gemini API Proxy + Fallback)
  // ==========================================================================
  const aiState = {
    history: [],
    turnCount: 0,
    maxTurns: 10,
    busy: false,
    initialized: false,
  };

  function getAiStrings() {
    if (state.lang === "en") {
      return {
        greeting:
          "Hi! I'm **Daniswara's AI Assistant**. Ask me about his Oil & Gas systems (PHR, BidEye), business apps (Clinic, KPR, Building Material Store), or **Mudah Catat** on Lynk.id.",
        placeholder: "Type your question...",
        thinking: "Thinking...",
        limitMsg:
          "You've reached the 10-question session limit. Feel free to continue directly via **Chat WA**!",
        chips: [
          "What system fits my business?",
          "Tell me about PHR & O&G work",
          "Clinic & Store POS features",
          "Info about Mudah Catat (Lynk.id)",
        ],
      };
    }
    return {
      greeting:
        "Halo! Saya **Asisten AI Daniswara**. Silakan tanya soal sistem Migas (PHR, BidEye), sistem bisnis (Klinik, KPR, Toko Bangunan), atau **Mudah Catat** di Lynk.id.",
      placeholder: "Tulis pertanyaan Anda...",
      thinking: "Sedang mengetik...",
      limitMsg:
        "Batas 10 pertanyaan per sesi sudah tercapai. Silakan lanjut diskusi langsung lewat tombol **Chat WA** ya!",
      chips: [
        "Sistem apa untuk bisnis saya?",
        "Pengalaman Migas & PHR",
        "Fitur Klinik & Toko Bangunan",
        "Cara order Mudah Catat",
      ],
    };
  }

  function formatAiText(text) {
    let html = esc(text);
    // Markdown links [label](https://...)
    html = html.replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
    );
    // Bare URLs not already inside href="..."
    html = html.replace(
      /(^|[\s>(])(https?:\/\/[^\s<)]+)/g,
      '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>'
    );
    // Bold & clean bullet dots
    html = html
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|\n)\*\s+/g, "$1&bull; ")
      .replace(/\n/g, "<br>");
    return html;
  }

  function appendAiBubble(role, text, isThinking = false) {
    if (!aiMessages) return null;
    const div = document.createElement("div");
    div.className = `ai-msg ${role === "user" ? "is-user" : "is-bot"}${
      isThinking ? " is-thinking" : ""
    }`;
    div.innerHTML = isThinking ? esc(text) : formatAiText(text);
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
    return div;
  }

  function renderAiChips() {
    if (!aiChips) return;
    const s = getAiStrings();
    if (aiInput) aiInput.placeholder = s.placeholder;
    aiChips.innerHTML = s.chips
      .map((c) => `<button type="button" class="ai-chip" data-ai-chip="${esc(c)}">${esc(c)}</button>`)
      .join("");
  }

  function localAiFallback(q) {
    const low = q.toLowerCase();
    const isEn = state.lang === "en";
    if (low.includes("mudah") || low.includes("lynk") || low.includes("pengeluaran") || low.includes("bot")) {
      return isEn
        ? "**Mudah Catat** is an AI Telegram expense tracker (text, voice notes, receipt/QRIS scan) synced straight into Google Sheets with 3 charts & Couple mode. Live now at https://lynk.id/mudahcatat."
        : "**Mudah Catat** adalah Bot Telegram AI pencatat pengeluaran otomatis (chat, voice note, foto struk/QRIS) langsung masuk Google Sheets + 3 grafik & paket Couple. Bisa langsung dicoba/order di https://lynk.id/mudahcatat.";
    }
    if (low.includes("phr") || low.includes("migas") || low.includes("oil") || low.includes("tender") || low.includes("bideye")) {
      return isEn
        ? "Daniswara is a Planning & Evaluation Engineer at **Pertamina Hulu Rokan (PHR)**. He built the in-house **PHR Contract Monitoring** platform (~IDR 1.3B/yr vendor software savings) and **BidEye** (9-module PTK-007 O&G Tender Management with 0% admin errors)."
        : "Daniswara saat ini bekerja sebagai Planning & Evaluation Engineer di **PT Pertamina Hulu Rokan (PHR)**. Ia membangun **PHR Mitigation & Contract Monitoring** (hemat ~Rp 1,3 M/thn) dan **BidEye O&G Tender Management** (9 modul PTK-007, 0% gagal administrasi).";
    }
    if (low.includes("klinik") || low.includes("clinic") || low.includes("toko") || low.includes("store") || low.includes("pos") || low.includes("stok")) {
      return isEn
        ? "For business operations, Daniswara built **Dr. Rodhy Clinic** (POS, BOM auto-deduct, WA promos, therapist commissions) and **Building Material Store System** (850-SKU multi-UOM POS, blind cash count with zero variance, and Telegram Owner anti-fraud alerts)."
        : "Untuk operasional bisnis, Daniswara membangun **Dr. Rodhy Clinic** (Kasir POS, auto-potong stok BOM, komisi terapis) dan **Sistem Toko Bangunan** (POS multi-satuan 850 SKU, tutup kasir blind cash count selisih Rp 0, & Bot Telegram Anti-Fraud Owner).";
    }
    if (low.includes("kpr") || low.includes("properti") || low.includes("property")) {
      return isEn
        ? "**Property Financial System (Subsidized KPR)** covers 6 modules for 120-unit FLPP developers: S-Curve, RAB approvals, HPP simulation, KYG & >90-day bank retention tracking, giving 5-second executive cash visibility."
        : "**Property Financial System (Subsidi KPR)** terdiri dari 6 modul untuk developer rumah subsidi (Kurva S, approval RAB, simulasi HPP, KYG & retensi bank >90 hari) agar kondisi kas terbaca dalam 5 detik.";
    }
    if (low.includes("lulus") || low.includes("kuliah") || low.includes("upn") || low.includes("pendidikan") || low.includes("campus") || low.includes("degree") || low.includes("university")) {
      return isEn
        ? "Daniswara Al Ghaniy Rodhy, S.T. graduated in **Petroleum Engineering from UPN \"Veteran\" Yogyakarta** (2019-2023) and currently works as a Planning & Evaluation Engineer at **PT Pertamina Hulu Rokan (PHR)**."
        : "Daniswara Al Ghaniy Rodhy, S.T. adalah lulusan **Teknik Perminyakan, UPN \"Veteran\" Yogyakarta** (2019-2023), dan saat ini bekerja sebagai Planning & Evaluation Engineer di **PT Pertamina Hulu Rokan (PHR)**.";
    }
    if (low.includes("harga") || low.includes("biaya") || low.includes("price") || low.includes("cost") || low.includes("order") || low.includes("buat")) {
      return isEn
        ? "Custom system pricing & timelines depend on your workflow complexity. Click **Chat WA** (https://wa.me/6283865643727) or fill out the contact form below to discuss your needs directly with Daniswara."
        : "Estimasi biaya & waktu pembuatan sistem custom menyesuaikan alur bisnis Anda. Silakan klik tombol **Chat WA** (https://wa.me/6283865643727) atau isi form di bagian **Hubungi Saya** untuk diskusi langsung dengan Daniswara.";
    }
    return isEn
      ? "Daniswara builds operational dashboards, POS/stock control, financial monitoring, and AI automation (PHR, Clinic, KPR, O&G Tender, Building Material Store, Mudah Catat). Tell me your business type or click **Chat WA** (https://wa.me/6283865643727) for a quick consultation!"
      : "Daniswara membantu memetakan alur kerja dan membangun sistem operasional (dashboard keuangan, kasir POS, kontrol stok anti-fraud, monitoring kontrak, hingga bot AI). Ceritakan bidang bisnis Anda atau klik **Chat WA** (https://wa.me/6283865643727) untuk konsultasi langsung!";
  }

  async function sendAiQuestion(question) {
    const q = String(question || "").trim();
    if (!q || aiState.busy) return;

    const s = getAiStrings();
    if (aiState.turnCount >= aiState.maxTurns) {
      appendAiBubble("bot", s.limitMsg);
      return;
    }

    aiState.busy = true;
    if (aiSend) aiSend.disabled = true;
    if (aiChips) aiChips.hidden = true;
    appendAiBubble("user", q);
    if (aiInput) aiInput.value = "";
    const thinkingEl = appendAiBubble("bot", s.thinking, true);

    let reply = "";
    const proxyUrl = (DATA.aiProxyUrl || "").trim();

    if (proxyUrl) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 12000);
      try {
        const res = await fetch(proxyUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          signal: controller.signal,
          body: JSON.stringify({
            message: q,
            history: aiState.history.slice(-4),
            lang: state.lang,
          }),
        });
        const json = await res.json();
        if (json && json.reply && !String(json.reply).includes("(HTTP ")) {
          reply = String(json.reply).trim();
        }
      } catch (_) {
        // Fallback smoothly if proxy times out (>12s) or unreachable
      } finally {
        clearTimeout(timer);
      }
    }

    if (!reply) {
      reply = localAiFallback(q);
    }

    if (thinkingEl) {
      thinkingEl.classList.remove("is-thinking");
      thinkingEl.innerHTML = formatAiText(reply);
    }

    aiState.history.push({ role: "user", text: q }, { role: "model", text: reply });
    aiState.turnCount += 1;
    aiState.busy = false;
    if (aiSend) aiSend.disabled = false;
    if (aiMessages) aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  function openAiPanel() {
    if (!aiPanel) return;
    if (!aiState.initialized) {
      appendAiBubble("bot", getAiStrings().greeting);
      renderAiChips();
      aiState.initialized = true;
    }
    aiPanel.hidden = false;
    if (fabAi) fabAi.setAttribute("aria-expanded", "true");
    if (aiInput) aiInput.focus();
  }

  function closeAiPanel() {
    if (!aiPanel) return;
    aiPanel.hidden = true;
    if (fabAi) fabAi.setAttribute("aria-expanded", "false");
  }

  if (fabAi) {
    fabAi.addEventListener("click", () => {
      if (aiPanel && aiPanel.hidden) openAiPanel();
      else closeAiPanel();
    });
  }
  if (aiClose) aiClose.addEventListener("click", closeAiPanel);
  if (aiForm) {
    aiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      sendAiQuestion(aiInput ? aiInput.value : "");
    });
  }
  if (aiChips) {
    aiChips.addEventListener("click", (e) => {
      const btn = e.target instanceof Element ? e.target.closest("[data-ai-chip]") : null;
      if (btn) sendAiQuestion(btn.getAttribute("data-ai-chip"));
    });
  }

  renderAll();
  onScroll();
})();
