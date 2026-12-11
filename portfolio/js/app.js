/**
 * ============================================================================
 * MOTOR DE RENDERIZADO MODULAR E INTERACTIVIDAD — PORTAFOLIO TIC
 * ============================================================================
 * Consume los módulos de ./data/*.js sin requerir servidor ni compilación,
 * funcionando de forma nativa tanto en local (file://) como en GitHub Pages.
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA || {};
  const config = Object.assign(
    {
      featuredTabLabel: "★ Mayor Impacto",
      defaultHighlightBadge: "Logro Destacado",
      sortByPriority: true,
      showPriorityBadge: true,
      priorityBadgePrefix: "#",
      priorityBadgeSuffix: "Prioridad",
      defaultFilter: "featured",
      statusLabels: {
        active: "Vigente · En Producción",
        completed: "Completado · Histórico"
      },
      sections: {}
    },
    DATA.config || {}
  );
  const profile = DATA.profile || {};
  const rawProjects = DATA.projects || [];
  const projects = config.sortByPriority
    ? [...rawProjects].sort((a, b) => (a.priority || 999) - (b.priority || 999))
    : rawProjects;
  const experience = DATA.experience || [];
  const milestones = DATA.milestones || [];
  const education = DATA.education || [];
  const certifications = DATA.certifications || [];
  const volunteering = DATA.volunteering || [];
  const skills = DATA.skills || [];

  // Estado de la interfaz
  const state = {
    activeFilter: config.defaultFilter || "featured",
    searchQuery: "",
    filteredProjects: [],
    currentModalIndex: -1
  };

  // Iconos SVG limpios (sin dependencias externas)
  const ICONS = {
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    server: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    network: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M5 16v-4h14v4"/><path d="M12 8v4"/></svg>`
  };

  // Utilidad segura contra inyección HTML
  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ==========================================================================
  // 1. RENDERIZADO DE PERFIL, KPIs Y PILARES
  // ==========================================================================
  function renderProfile() {
    if (profile.fullName) {
      document.title = `${profile.displayName || profile.fullName} | Portafolio TIC & Ciberseguridad`;
      document.getElementById("nav-name").textContent = profile.displayName || profile.fullName;
      document.getElementById("footer-copy").textContent =
        `© ${new Date().getFullYear()} ${profile.fullName} — Portafolio Profesional TIC.`;
    }
    if (profile.initials) {
      document.getElementById("nav-initials").textContent = profile.initials;
    }
    if (profile.availabilityBadge) {
      document.getElementById("hero-availability").textContent = profile.availabilityBadge;
    }
    if (profile.roleTitle) {
      document.getElementById("hero-role").textContent = profile.roleTitle;
    }
    if (profile.heroHeadline) {
      document.getElementById("hero-headline").textContent = profile.heroHeadline;
    }
    if (profile.heroSummary) {
      document.getElementById("hero-summary").textContent = profile.heroSummary;
    }
    const roleTagsEl = document.getElementById("hero-role-tags");
    if (roleTagsEl && Array.isArray(profile.roleTags)) {
      roleTagsEl.innerHTML = profile.roleTags
        .map((t) => `<span class="role-tag">${escapeHTML(t)}</span>`)
        .join("");
    }
    if (profile.location) {
      document.getElementById("hero-location").textContent = `📍 ${profile.location}`;
    }
    const langEl = document.getElementById("hero-languages");
    if (langEl && Array.isArray(profile.languages)) {
      langEl.textContent = `🌐 ${profile.languages.map((l) => `${l.name}: ${l.level}`).join(" · ")}`;
    }

    // KPIs
    const kpiGrid = document.getElementById("kpi-grid");
    if (kpiGrid && Array.isArray(profile.kpis)) {
      kpiGrid.innerHTML = profile.kpis
        .map(
          (kpi) => `
          <article class="kpi-card">
            <div class="kpi-value">${escapeHTML(kpi.value)}</div>
            <div class="kpi-label">${escapeHTML(kpi.label)}</div>
            <p class="kpi-detail">${escapeHTML(kpi.detail)}</p>
          </article>
        `
        )
        .join("");
    }

    // Pilares de Valor
    const pillarsGrid = document.getElementById("pillars-grid");
    if (pillarsGrid && Array.isArray(profile.pillars)) {
      pillarsGrid.innerHTML = profile.pillars
        .map(
          (pillar) => `
          <article class="pillar-card">
            <div class="pillar-icon">${ICONS[pillar.icon] || ICONS.shield}</div>
            <h3>${escapeHTML(pillar.title)}</h3>
            <p>${escapeHTML(pillar.description)}</p>
          </article>
        `
        )
        .join("");
    }

    // Botones de Contacto
    const contactActions = document.getElementById("contact-actions");
    if (contactActions && profile.contact) {
      const c = profile.contact;
      const buttons = [];

      if (c.email) {
        buttons.push(`
          <button type="button" class="btn btn-contact-light" id="copy-email-btn">
            ✉️ Copiar Correo
          </button>
        `);
      }
      if (c.linkedin) {
        buttons.push(`
          <a href="${escapeHTML(c.linkedin)}" target="_blank" rel="noopener noreferrer" class="btn btn-contact-outline">
            LinkedIn ↗
          </a>
        `);
      }
      if (c.github) {
        buttons.push(`
          <a href="${escapeHTML(c.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-contact-outline">
            GitHub ↗
          </a>
        `);
      }
      contactActions.innerHTML = buttons.join("");

      const copyBtn = document.getElementById("copy-email-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(c.email).then(() => {
              showToast(`Correo copiado: ${c.email}`);
            });
          } else {
            showToast(`Correo de contacto: ${c.email}`);
          }
        });
      }
    }
  }

  // ==========================================================================
  // 2. PROYECTOS, FILTROS DINÁMICOS Y BÚSQUEDA
  // ==========================================================================
  function renderFilters() {
    const container = document.getElementById("project-filters");
    if (!container) return;

    const featuredCount = projects.filter((p) => p.featured).length;
    const categoryCounts = {};
    projects.forEach((p) => {
      categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
    });

    const filters = [
      { key: "featured", label: config.featuredTabLabel || "★ Mayor Impacto", count: featuredCount },
      { key: "all", label: "Todos", count: projects.length }
    ];

    Object.keys(categoryCounts).forEach((cat) => {
      filters.push({ key: cat, label: cat, count: categoryCounts[cat] });
    });

    container.innerHTML = filters
      .map(
        (f) => `
        <button
          type="button"
          class="filter-pill ${state.activeFilter === f.key ? "active" : ""}"
          data-filter="${escapeHTML(f.key)}"
          role="tab"
          aria-selected="${state.activeFilter === f.key}"
        >
          <span>${escapeHTML(f.label)}</span>
          <span class="pill-count">${f.count}</span>
        </button>
      `
      )
      .join("");

    container.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFilter = btn.dataset.filter;
        renderFilters();
        renderProjects();
      });
    });
  }

  function computeFilteredProjects() {
    const query = state.searchQuery.trim().toLowerCase();

    return projects.filter((proj) => {
      // Si hay búsqueda activa, buscar en TODO el catálogo para no ocultar coincidencias al reclutador
      if (!query) {
        if (state.activeFilter === "featured" && !proj.featured) return false;
        if (state.activeFilter !== "featured" && state.activeFilter !== "all" && proj.category !== state.activeFilter) {
          return false;
        }
      } else {
        const haystack = [
          proj.title,
          proj.context,
          proj.period,
          proj.highlightBadge,
          proj.businessValue,
          proj.category,
          proj.shortSummary,
          proj.challenge,
          proj.impactMetric,
          ...(proj.approach || []),
          ...(proj.outcomes || []),
          ...(proj.stack || [])
        ]
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(query)) return false;

        // Si además eligió una categoría específica distinta de 'featured'/'all', respetarla
        if (state.activeFilter !== "featured" && state.activeFilter !== "all" && proj.category !== state.activeFilter) {
          return false;
        }
      }
      return true;
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const emptyState = document.getElementById("projects-empty");
    const countLabel = document.getElementById("projects-count");
    if (!grid) return;

    state.filteredProjects = computeFilteredProjects();
    const list = state.filteredProjects;

    if (state.searchQuery.trim()) {
      countLabel.textContent = `Mostrando ${list.length} proyecto(s) coincidente(s) con "${state.searchQuery.trim()}"`;
    } else if (state.activeFilter === "featured") {
      countLabel.textContent = `Mostrando los ${list.length} hitos principales de mayor impacto (de ${projects.length} proyectos totales)`;
    } else if (state.activeFilter === "all") {
      countLabel.textContent = `Mostrando el catálogo completo (${list.length} proyectos)`;
    } else {
      countLabel.textContent = `Mostrando ${list.length} proyecto(s) en ${state.activeFilter}`;
    }

    if (list.length === 0) {
      grid.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");

    grid.innerHTML = list
      .map((proj, idx) => {
        const stackHtml = (proj.stack || [])
          .slice(0, 5)
          .map((tech) => `<span class="tech-tag">${escapeHTML(tech)}</span>`)
          .join("");

        const extraTags =
          proj.stack && proj.stack.length > 5
            ? `<span class="tech-tag">+${proj.stack.length - 5}</span>`
            : "";

        const statusKey = proj.status === "completed" ? "completed" : "active";
        const statusText = (config.statusLabels && config.statusLabels[statusKey]) || (statusKey === "active" ? "Vigente" : "Completado");
        const statusClass = statusKey === "active" ? "badge-status-active" : "badge-status-completed";
        const highlightText = proj.highlightBadge || config.defaultHighlightBadge;

        return `
          <article class="project-card" data-project-index="${idx}" tabindex="0" role="button" aria-label="Ver detalle de ${escapeHTML(proj.title)}">
            <div class="project-card-top">
              <div class="project-badges">
                ${config.showPriorityBadge && proj.priority ? `<span class="badge badge-rank">${escapeHTML(config.priorityBadgePrefix)}${escapeHTML(proj.priority)} ${escapeHTML(config.priorityBadgeSuffix)}</span>` : ""}
                ${proj.featured && highlightText ? `<span class="badge badge-star">★ ${escapeHTML(highlightText)}</span>` : ""}
                <span class="badge ${statusClass}">${escapeHTML(statusText)}</span>
                ${proj.period ? `<span class="badge badge-period">${escapeHTML(proj.period)}</span>` : ""}
                <span class="badge badge-category">${escapeHTML(proj.category)}</span>
                ${proj.impactMetric ? `<span class="badge badge-metric">${escapeHTML(proj.impactMetric)}</span>` : ""}
              </div>

              <h3 class="project-title">${escapeHTML(proj.title)}</h3>
              ${proj.context ? `<div class="project-context">${escapeHTML(proj.context)}</div>` : ""}
              ${
                proj.businessValue
                  ? `<div class="project-impact-box"><strong>Valor e Impacto:</strong> ${escapeHTML(proj.businessValue)}</div>`
                  : ""
              }
              <p class="project-summary">${escapeHTML(proj.shortSummary)}</p>
            </div>

            <div class="project-card-bottom">
              <div class="tag-list">${stackHtml}${extraTags}</div>
              <span class="project-cta">Ver arquitectura y resultados →</span>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      const openHandler = () => {
        const idx = Number(card.dataset.projectIndex);
        openModal(idx);
      };
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  // ==========================================================================
  // 3. MODAL DE CASO DE ESTUDIO
  // ==========================================================================
  function openModal(index) {
    if (index < 0 || index >= state.filteredProjects.length) return;
    state.currentModalIndex = index;
    const proj = state.filteredProjects[index];

    document.getElementById("modal-category").textContent = proj.category;

    const statusEl = document.getElementById("modal-status");
    if (statusEl) {
      const sKey = proj.status === "completed" ? "completed" : "active";
      statusEl.textContent = (config.statusLabels && config.statusLabels[sKey]) || sKey;
      statusEl.className = `badge ${sKey === "active" ? "badge-status-active" : "badge-status-completed"}`;
    }

    const periodEl = document.getElementById("modal-period");
    if (periodEl) {
      if (proj.period) {
        periodEl.textContent = proj.period;
        periodEl.classList.remove("hidden");
      } else {
        periodEl.classList.add("hidden");
      }
    }

    const metricEl = document.getElementById("modal-metric");
    if (proj.impactMetric) {
      metricEl.textContent = proj.impactMetric;
      metricEl.classList.remove("hidden");
    } else {
      metricEl.classList.add("hidden");
    }

    document.getElementById("modal-title").textContent = proj.title;
    document.getElementById("modal-challenge").textContent = proj.challenge;

    document.getElementById("modal-approach").innerHTML = (proj.approach || [])
      .map((step) => `<li>${escapeHTML(step)}</li>`)
      .join("");

    document.getElementById("modal-outcomes").innerHTML = (proj.outcomes || [])
      .map((out) => `<li>${escapeHTML(out)}</li>`)
      .join("");

    document.getElementById("modal-stack").innerHTML = (proj.stack || [])
      .map((t) => `<span class="tech-tag">${escapeHTML(t)}</span>`)
      .join("");

    document.getElementById("modal-prev").disabled = index === 0;
    document.getElementById("modal-next").disabled = index === state.filteredProjects.length - 1;

    const modal = document.getElementById("project-modal");
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = document.getElementById("project-modal");
    modal.classList.add("hidden");
    document.body.style.overflow = "";
    state.currentModalIndex = -1;
  }

  function setupModalEvents() {
    const modal = document.getElementById("project-modal");
    document.getElementById("modal-close").addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.getElementById("modal-prev").addEventListener("click", () => {
      if (state.currentModalIndex > 0) openModal(state.currentModalIndex - 1);
    });

    document.getElementById("modal-next").addEventListener("click", () => {
      if (state.currentModalIndex < state.filteredProjects.length - 1) {
        openModal(state.currentModalIndex + 1);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (modal.classList.contains("hidden")) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft" && state.currentModalIndex > 0) {
        openModal(state.currentModalIndex - 1);
      }
      if (e.key === "ArrowRight" && state.currentModalIndex < state.filteredProjects.length - 1) {
        openModal(state.currentModalIndex + 1);
      }
    });
  }

  // ==========================================================================
  // 4. LÍNEA DE TIEMPO DE HITOS, TRAYECTORIA Y CREDENCIALES
  // ==========================================================================
  function openModalById(projectId) {
    let idx = state.filteredProjects.findIndex((p) => p.id === projectId);
    if (idx === -1) {
      state.activeFilter = "all";
      state.searchQuery = "";
      const searchInput = document.getElementById("project-search");
      if (searchInput) searchInput.value = "";
      const clearBtn = document.getElementById("clear-search");
      if (clearBtn) clearBtn.classList.add("hidden");
      renderFilters();
      renderProjects();
      idx = state.filteredProjects.findIndex((p) => p.id === projectId);
    }
    if (idx !== -1) openModal(idx);
  }

  function renderMilestones() {
    const container = document.getElementById("milestones-grid");
    if (!container) return;

    container.innerHTML = milestones
      .map((m) => {
        const linkedHtml =
          Array.isArray(m.linkedProjects) && m.linkedProjects.length > 0
            ? `<div class="milestone-projects">
                 <span class="milestone-projects-label">Proyectos clave:</span>
                 ${m.linkedProjects
                   .map(
                     (lp) =>
                       `<button type="button" class="milestone-project-chip" data-open-project="${escapeHTML(lp.id)}">
                          ${escapeHTML(lp.label)} ↗
                        </button>`
                   )
                   .join("")}
               </div>`
            : "";

        return `
        <article class="milestone-card">
          <div class="milestone-top">
            <span class="milestone-year">${escapeHTML(m.year)}</span>
            <span class="milestone-type">${escapeHTML(m.type)}</span>
          </div>
          <h3 class="milestone-title">${escapeHTML(m.title)}</h3>
          <div class="milestone-subtitle">${escapeHTML(m.subtitle)} · ${escapeHTML(m.period)}</div>
          ${m.impact ? `<div class="milestone-impact">✦ ${escapeHTML(m.impact)}</div>` : ""}
          <p class="milestone-desc">${escapeHTML(m.description)}</p>
          ${linkedHtml}
        </article>
      `;
      })
      .join("");

    container.querySelectorAll(".milestone-project-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModalById(btn.dataset.openProject);
      });
    });
  }

  function renderCredentials() {
    const eduContainer = document.getElementById("education-list");
    if (eduContainer) {
      eduContainer.innerHTML = education
        .map(
          (ed) => `
          <article class="credential-card">
            <h4>${escapeHTML(ed.degree)}</h4>
            <div class="credential-org">${escapeHTML(ed.institution)}</div>
            <div class="credential-meta">${escapeHTML(ed.period)}</div>
            <p class="credential-desc">${escapeHTML(ed.details)}</p>
            ${
              ed.thesisNotice
                ? `<div class="thesis-badge">🔬 ${escapeHTML(ed.thesisNotice)}</div>`
                : ""
            }
            ${
              ed.publication
                ? `<a class="pub-link" href="${escapeHTML(ed.publication.url)}" target="_blank" rel="noopener noreferrer">
                     📄 Paper: ${escapeHTML(ed.publication.title)} (DOI) ↗
                   </a>`
                : ""
            }
          </article>
        `
        )
        .join("");
    }

    const certContainer = document.getElementById("certifications-list");
    if (certContainer) {
      certContainer.innerHTML = certifications
        .map(
          (c) => `
          <article class="credential-card">
            <h4>${escapeHTML(c.name)}</h4>
            <div class="credential-org">${escapeHTML(c.issuer)}</div>
            <div class="credential-meta">${escapeHTML(c.period)}</div>
            <p class="credential-desc">${escapeHTML(c.credentialId)}</p>
          </article>
        `
        )
        .join("");
    }

    const volContainer = document.getElementById("volunteering-list");
    if (volContainer) {
      volContainer.innerHTML = volunteering
        .map(
          (v) => `
          <article class="credential-card">
            <h4>${escapeHTML(v.role)}</h4>
            <div class="credential-org">${escapeHTML(v.organization)}</div>
            <div class="credential-meta">${escapeHTML(v.period)}</div>
            <p class="credential-desc">${escapeHTML(v.description)}</p>
          </article>
        `
        )
        .join("");
    }
  }

  function renderExperience() {
    const container = document.getElementById("experience-timeline");
    if (!container) return;

    container.innerHTML = experience
      .map((job) => {
        const bullets = (job.highlights || [])
          .map((h) => `<li>${escapeHTML(h)}</li>`)
          .join("");
        const tags = (job.tags || [])
          .map((t) => `<span class="tech-tag">${escapeHTML(t)}</span>`)
          .join("");

        return `
          <article class="timeline-item ${job.current ? "is-current" : ""} reveal">
            <div class="timeline-head">
              <div>
                <h3 class="timeline-role">${escapeHTML(job.role)}</h3>
                <div class="timeline-org">${escapeHTML(job.organization)}${job.location ? ` · ${escapeHTML(job.location)}` : ""}</div>
              </div>
              <span class="timeline-period">${escapeHTML(job.period)}</span>
            </div>
            <p class="timeline-summary">${escapeHTML(job.summary)}</p>
            <ul class="timeline-highlights">${bullets}</ul>
            <div class="tag-list">${tags}</div>
          </article>
        `;
      })
      .join("");
  }

  // ==========================================================================
  // 5. HABILIDADES INTERACTIVAS (CON FILTRO CRUZADO A PROYECTOS)
  // ==========================================================================
  function renderSkills() {
    const container = document.getElementById("skills-grid");
    if (!container) return;

    container.innerHTML = skills
      .map((group) => {
        const pills = (group.items || [])
          .map((item) => {
            // Extraer primera palabra clave limpia para búsqueda intuitiva al hacer clic
            const searchTerm = item.split("(")[0].split("/")[0].trim();
            return `
              <button
                type="button"
                class="skill-pill"
                data-skill-search="${escapeHTML(searchTerm)}"
                title="Filtrar proyectos relacionados con ${escapeHTML(item)}"
              >
                ${escapeHTML(item)}
              </button>
            `;
          })
          .join("");

        return `
          <article class="skill-card">
            <div class="skill-card-head">
              <div class="skill-card-title">
                <span>${escapeHTML(group.category)}</span>
              </div>
              <span class="skill-level">${escapeHTML(group.level)}</span>
            </div>
            <div class="skill-pills">${pills}</div>
          </article>
        `;
      })
      .join("");

    container.querySelectorAll(".skill-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const term = pill.dataset.skillSearch;
        const searchInput = document.getElementById("project-search");
        state.activeFilter = "all";
        state.searchQuery = term;
        searchInput.value = term;
        document.getElementById("clear-search").classList.remove("hidden");
        renderFilters();
        renderProjects();
        document.getElementById("proyectos").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  // ==========================================================================
  // 6. BÚSQUEDA, TEMA CLARO/OSCURO, MENÚ MÓVIL Y ANIMACIONES
  // ==========================================================================
  function setupSearch() {
    const searchInput = document.getElementById("project-search");
    const clearBtn = document.getElementById("clear-search");
    const resetBtn = document.getElementById("reset-filters-btn");

    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      clearBtn.classList.toggle("hidden", !state.searchQuery);
      renderProjects();
    });

    const resetAll = () => {
      state.searchQuery = "";
      state.activeFilter = "featured";
      searchInput.value = "";
      clearBtn.classList.add("hidden");
      renderFilters();
      renderProjects();
    };

    clearBtn.addEventListener("click", () => {
      state.searchQuery = "";
      searchInput.value = "";
      clearBtn.classList.add("hidden");
      renderProjects();
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", resetAll);
    }
  }

  function setupTheme() {
    const html = document.documentElement;
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "dark" || saved === "light") {
      html.setAttribute("data-theme", saved);
    }

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  function setupNavigation() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");

    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    const printBtn = document.getElementById("btn-print-cv");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    // Scrollspy simple para destacar la sección activa
    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav-link");

    window.addEventListener(
      "scroll",
      () => {
        let current = "";
        sections.forEach((sec) => {
          const top = sec.offsetTop - 120;
          if (window.scrollY >= top) {
            current = sec.getAttribute("id");
          }
        });
        links.forEach((lnk) => {
          lnk.classList.toggle("active", lnk.getAttribute("href") === `#${current}`);
        });
      },
      { passive: true }
    );
  }

  function setupRevealAnimations() {
    const elements = document.querySelectorAll(".reveal");
    const revealVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 80) {
          el.classList.add("is-visible");
        }
      });
    };

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    revealVisible();
    window.addEventListener("scroll", revealVisible, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(revealVisible, 60));
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 3200);
  }

  function applySectionVisibility() {
    const secMap = {
      kpis: "kpi-grid",
      pillars: "propuesta",
      projects: "proyectos",
      milestones: "hitos",
      experience: "experiencia",
      credentials: "formacion",
      skills: "habilidades"
    };
    const cfg = config.sections || {};
    Object.keys(secMap).forEach((key) => {
      if (cfg[key] === false) {
        const el = document.getElementById(secMap[key]);
        if (el) el.classList.add("hidden");
      }
    });
  }

  // Inicialización
  document.addEventListener("DOMContentLoaded", () => {
    applySectionVisibility();
    setupTheme();
    renderProfile();
    renderFilters();
    renderProjects();
    renderMilestones();
    renderExperience();
    renderCredentials();
    renderSkills();
    setupSearch();
    setupModalEvents();
    setupNavigation();
    setupRevealAnimations();
  });
})();
