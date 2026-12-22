/**
 * ============================================================================
 * MOTOR DE RENDERIZADO MODULAR E INTERACTIVIDAD — PORTAFOLIO TIC (ES / EN)
 * ============================================================================
 * Soporta detección automática según el idioma del navegador y cambio manual
 * en tiempo real (ES / EN) sin requerir servidor ni compilación.
 */

(function () {
  "use strict";

  const BASE_DATA = window.PORTFOLIO_DATA || {};
  const EN_DATA = window.PORTFOLIO_DATA_EN || {};

  // Textos estáticos base en español
  const UI_ES = {
    pageTitleSuffix: "Portafolio TIC, Ciberseguridad & Automatización",
    navSubtitle: "Telecom · Ciberseguridad · ITIL v4",
    nav: {
      inicio: "Inicio",
      proyectos: "Proyectos",
      hitos: "Hitos",
      experiencia: "Experiencia",
      formacion: "Formación",
      habilidades: "Stack",
      contacto: "Contacto"
    },
    navCta: "Contactar",
    heroBtnProjects: "Explorar Top 5 Proyectos",
    heroBtnMilestones: "Ver Línea de Hitos",
    heroBtnExperience: "Ver Experiencia",
    privacyNote: "ITIL v4 · Ingeniería · Sistemas en Producción",
    pillarsEyebrow: "Propuesta de Valor",
    pillarsTitle: "Qué aporto a tu organización",
    pillarsSubtitle:
      "Perfil híbrido que conecta la operación crítica y atención VIP con automatización de procesos, endurecimiento de seguridad e ingeniería de redes.",
    projectsEyebrow: "Casos de Éxito Verificables",
    projectsTitle: "Proyectos e Implementaciones Realizadas",
    projectsSubtitle:
      "Selecciona una categoría o busca por herramienta (SNMP, PowerShell, VBScript, Python, FortiGate, Docker, C#). Haz clic en cualquier tarjeta para ver el desafío, la arquitectura y los resultados comprobados.",
    searchPlaceholder: "Buscar tecnología (ej. Python, SNMP, PowerShell, Docker, C#)...",
    resetFilters: "Restablecer filtros",
    emptyProjects: "No se encontraron proyectos que coincidan con tu búsqueda.",
    countSearch: (n, q) => `Mostrando ${n} proyecto(s) coincidente(s) con "${q}"`,
    countFeatured: (n, total) => `Mostrando los ${n} hitos principales de mayor impacto (de ${total} proyectos totales)`,
    countAll: (n) => `Mostrando el catálogo completo (${n} proyectos)`,
    countCategory: (n, cat) => `Mostrando ${n} proyecto(s) en ${cat}`,
    cardValueLabel: "Valor e Impacto:",
    cardCta: "Ver arquitectura y resultados →",
    milestonesEyebrow: "Evolución Profesional & Proyectos",
    milestonesTitle: "Línea de Tiempo de Carrera e Hitos Clave",
    milestonesSubtitle:
      "Recorrido cronológico verificable conectando cada etapa laboral, liderazgo IEEE y formación de posgrado con sus proyectos reales. Haz clic en cualquier proyecto enlazado para ver su arquitectura y resultados.",
    milestoneProjectsLabel: "Proyectos clave:",
    expEyebrow: "Historial Comprobado",
    expTitle: "Experiencia Profesional",
    expSubtitle: "Roles desempeñados, responsabilidades operativas y logros cuantificables en cada organización.",
    credEyebrow: "Credenciales & Liderazgo",
    credTitle: "Formación Académica, Certificaciones y Voluntariado",
    credSubtitle:
      "Respaldo académico en Ingeniería en Telecomunicaciones y Seguridad Informática, certificación oficial ITIL v4 y liderazgo comprobado en IEEE.",
    credEduHeading: "🎓 Educación & Publicación",
    credCertHeading: "🏅 Certificaciones & Formación Cloud",
    credVolHeading: "🤝 Liderazgo & Voluntariado IEEE",
    skillsEyebrow: "Capacidades Técnicas",
    skillsTitle: "Ecosistema Tecnológico y Competencias",
    skillsSubtitle: "Haz clic en cualquier etiqueta técnica para filtrar al instante los proyectos donde fue aplicada.",
    contactEyebrow: "Contacto Directo",
    contactTitle: "¿Conversamos sobre cómo aportar valor a tu equipo?",
    contactText:
      "Disponible para posiciones en Infraestructura TI, Ciberseguridad, Automatización de Procesos, Gestión de Servicios (ITIL v4) o Liderazgo Técnico NOC/SOC.",
    copyEmailBtn: "✉️ Copiar Correo",
    toastCopied: (email) => `Correo copiado: ${email}`,
    footerNote: "Portafolio modular GitHub Pages · Editable desde portfolio/data/*.js.",
    modalStep1: "El Desafío (Cómo se abordó)",
    modalStep2: "Arquitectura e Implementación (Cómo se realizó)",
    modalStep3: "Pros y Resultados Obtenidos",
    modalDiagramHeading: "Arquitectura de Referencia (Sin datos sensibles)",
    modalStackHeading: "Tecnologías y Estándares Aplicados",
    modalPrivacy: "Caso de Estudio · Arquitectura y Resultados",
    modalPrev: "← Anterior",
    modalNext: "Siguiente →",
    pubLabel: "📄 Paper:",
    thesisPrefix: "🔬 "
  };

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "en" || urlLang === "es") return urlLang;

    const saved = localStorage.getItem("portfolio-lang");
    if (saved === "en" || saved === "es") return saved;

    const browserLang = (navigator.language || navigator.userLanguage || "es").toLowerCase();
    return browserLang.startsWith("en") ? "en" : "es";
  }

  const baseConfig = BASE_DATA.config || {};
  const state = {
    lang: detectInitialLang(),
    activeFilter: baseConfig.defaultFilter || "featured",
    searchQuery: "",
    filteredProjects: [],
    currentModalIndex: -1
  };

  const ICONS = {
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    server: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    network: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M5 16v-4h14v4"/><path d="M12 8v4"/></svg>`
  };

  function buildDiagramSvg(nodes, flowLabel) {
    const stepW = 148;
    const gap = 36;
    const totalW = nodes.length * stepW + (nodes.length - 1) * gap + 24;
    const boxes = nodes
      .map((n, i) => {
        const x = 12 + i * (stepW + gap);
        const arrow =
          i < nodes.length - 1
            ? `<line x1="${x + stepW}" y1="49" x2="${x + stepW + gap - 6}" y2="49" stroke="var(--brand-primary)" stroke-width="2"/>
               <polygon points="${x + stepW + gap - 6},44 ${x + stepW + gap},49 ${x + stepW + gap - 6},54" fill="var(--brand-primary)"/>`
            : "";
        return `
          <rect x="${x}" y="16" width="${stepW}" height="66" rx="10" fill="var(--bg-surface)" stroke="${n.accent ? "var(--accent-teal)" : "var(--brand-border)"}" stroke-width="1.6"/>
          <text x="${x + stepW / 2}" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">${escapeHTML(n.title)}</text>
          <text x="${x + stepW / 2}" y="61" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">${escapeHTML(n.sub)}</text>
          ${arrow}`;
      })
      .join("");
    return `<svg viewBox="0 0 ${totalW} 102" class="arch-svg" role="img" aria-label="${escapeHTML(flowLabel)}">${boxes}<text x="${totalW / 2}" y="96" text-anchor="middle" font-size="9" fill="var(--text-muted)">${escapeHTML(flowLabel)}</text></svg>`;
  }

  const ARCHITECTURE_DIAGRAMS = {
    "telemetry-impresion-snmp-linux": (en) =>
      buildDiagramSvg(
        [
          { title: en ? "MFP Printers" : "Impresoras MFP", sub: "SNMP UDP/161" },
          { title: "Rocky Linux", sub: en ? "SNMP + API Collector" : "Colector SNMP + API", accent: true },
          { title: "PaperCut MF", sub: en ? "Find-Me / IPP" : "Find-Me / IPP" },
          { title: en ? "Audit Portal" : "Portal Auditoría", sub: en ? "Monthly 1:1 Lock" : "Cierre Mensual 1:1", accent: true }
        ],
        en ? "Autonomous read-only telemetry without vendor dependency" : "Telemetría autónoma de solo lectura sin dependencia de terceros"
      ),
    "ecosistema-rmm-edid-remediacion": (en) =>
      buildDiagramSvg(
        [
          { title: "Active Directory", sub: en ? "GPO Rollout" : "Despliegue GPO" },
          { title: "Tactical RMM", sub: "2FA/TOTP + RBAC", accent: true },
          { title: "PowerShell", sub: "WMI/CIM + EDID" },
          { title: en ? "CSV Reports" : "Reportes CSV", sub: en ? "RAM & Asset Audit" : "Auditoría RAM/Activos", accent: true }
        ],
        en ? "Centralized endpoint observability and binary EDID parsing" : "Observabilidad centralizada de flota y lectura binaria EDID"
      ),
    "suite-colaborativa-onpremise": (en) =>
      buildDiagramSvg(
        [
          { title: "Nginx Proxy", sub: "HTTPS / TLS", accent: true },
          { title: "Nextcloud Hub", sub: "Docker Compose" },
          { title: "PostgreSQL + Redis", sub: en ? "Data & Cache" : "Datos y Caché" },
          { title: "AD / LDAPS", sub: en ? "Port 636 Auth" : "Autenticación 636", accent: true }
        ],
        en ? "Proxmox VE segmented stack with 100% on-premise data sovereignty" : "Stack segmentado en Proxmox VE con 100% soberanía de datos"
      ),
    "banco-hardening-staging-vbscript": (en) =>
      buildDiagramSvg(
        [
          { title: en ? "Fresh Endpoint" : "Equipo Nuevo", sub: en ? "Restricted GPO" : "GPO Restrictiva" },
          { title: "VBScript / Batch", sub: en ? "Native WSH" : "Nativo WSH", accent: true },
          { title: "certutil", sub: "SHA-256 Check" },
          { title: en ? "HTML Report" : "Reporte HTML", sub: "CUMPLE / FAIL", accent: true }
        ],
        en ? "Zero-dependency hardening reducing staging from 4.5h to 1h 50m" : "Hardening sin dependencias: de 4.5 h a 1 h 50 m por equipo"
      ),
    "optimizacion-qos-forense-firewall": (en) =>
      buildDiagramSvg(
        [
          { title: en ? "LAN / VLANs" : "LAN / VLANs", sub: en ? "Endpoints & VoIP" : "Equipos y Voz" },
          { title: "NGFW FortiGate", sub: "IPS + App Control", accent: true },
          { title: "Traffic Shaping", sub: en ? "Per-IP / Session QoS" : "QoS por IP/Sesión" },
          { title: en ? "WAN Links" : "Enlaces WAN", sub: en ? "VIPs Hardened" : "VIPs Depuradas", accent: true }
        ],
        en ? "CLI packet sniffing, VIP hardening and balanced WAN throughput" : "Análisis CLI, depuración de VIPs y balance de ancho de banda WAN"
      )
  };

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Resuelve los datos activos según idioma (ES base o mezcla con EN_DATA)
  function getActiveBundle() {
    const isEn = state.lang === "en" && Boolean(EN_DATA.ui);
    const ui = isEn ? Object.assign({}, UI_ES, EN_DATA.ui) : UI_ES;
    const cfgBase = Object.assign(
      {
        featuredTabLabel: "★ Top 5 Impacto",
        defaultHighlightBadge: "Logro Destacado",
        sortByPriority: true,
        showPriorityBadge: true,
        priorityBadgePrefix: "#",
        priorityBadgeSuffix: "Prioridad",
        defaultFilter: "featured",
        statusLabels: { active: "Vigente · En Producción", completed: "Completado · Histórico" },
        sections: {}
      },
      BASE_DATA.config || {}
    );
    const config = isEn && EN_DATA.config ? Object.assign({}, cfgBase, EN_DATA.config) : cfgBase;
    const profile = isEn && EN_DATA.profile ? Object.assign({}, BASE_DATA.profile, EN_DATA.profile) : (BASE_DATA.profile || {});

    const rawProjects = (BASE_DATA.projects || []).map((p) => {
      const catMap = (isEn && EN_DATA.categories) || {};
      const translatedCat = catMap[p.category] || p.category;
      const tr = isEn && EN_DATA.projects ? EN_DATA.projects[p.id] : null;
      return Object.assign({}, p, tr || {}, {
        rawCategory: p.category,
        category: translatedCat
      });
    });

    const projects = config.sortByPriority
      ? [...rawProjects].sort((a, b) => (a.priority || 999) - (b.priority || 999))
      : rawProjects;

    const experience = (BASE_DATA.experience || []).map((job) => {
      const tr = isEn && EN_DATA.experience ? EN_DATA.experience[job.id] : null;
      return Object.assign({}, job, tr || {});
    });

    const milestones = (BASE_DATA.milestones || []).map((m, idx) => {
      const tr = isEn && EN_DATA.milestones && EN_DATA.milestones[idx] ? EN_DATA.milestones[idx] : null;
      if (!tr) return m;
      const linkedProjects = (m.linkedProjects || []).map((lp) => ({
        id: lp.id,
        label: (tr.linkedProjectLabels && tr.linkedProjectLabels[lp.id]) || lp.label
      }));
      return Object.assign({}, m, tr, { linkedProjects });
    });

    const education = isEn && EN_DATA.education ? EN_DATA.education : (BASE_DATA.education || []);
    const certifications = isEn && EN_DATA.certifications ? EN_DATA.certifications : (BASE_DATA.certifications || []);
    const volunteering = isEn && EN_DATA.volunteering ? EN_DATA.volunteering : (BASE_DATA.volunteering || []);
    const skills = isEn && EN_DATA.skills ? EN_DATA.skills : (BASE_DATA.skills || []);

    return { ui, config, profile, projects, experience, milestones, education, certifications, volunteering, skills };
  }

  function applyStaticUI(bundle) {
    const { ui, profile } = bundle;
    document.documentElement.setAttribute("lang", state.lang);
    document.title = `${profile.displayName || profile.fullName} | ${ui.pageTitleSuffix}`;

    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el && txt !== undefined) el.textContent = txt;
    };

    setText("nav-subtitle", ui.navSubtitle);
    setText("nav-cta", ui.navCta);
    document.querySelectorAll(".nav-link[data-nav]").forEach((lnk) => {
      const key = lnk.dataset.nav;
      if (ui.nav && ui.nav[key]) lnk.textContent = ui.nav[key];
    });

    const btnProj = document.getElementById("hero-btn-projects");
    if (btnProj) btnProj.innerHTML = `${escapeHTML(ui.heroBtnProjects)} <span aria-hidden="true">→</span>`;
    setText("hero-btn-milestones", ui.heroBtnMilestones);
    setText("hero-btn-exp", ui.heroBtnExperience);
    setText("hero-privacy-note", ui.privacyNote);

    setText("sec-pillars-eyebrow", ui.pillarsEyebrow);
    setText("sec-pillars-title", ui.pillarsTitle);
    setText("sec-pillars-sub", ui.pillarsSubtitle);

    setText("sec-proj-eyebrow", ui.projectsEyebrow);
    setText("sec-proj-title", ui.projectsTitle);
    setText("sec-proj-sub", ui.projectsSubtitle);

    const searchInput = document.getElementById("project-search");
    if (searchInput) searchInput.placeholder = ui.searchPlaceholder;
    setText("empty-projects-msg", ui.emptyProjects);
    setText("reset-filters-btn", ui.resetFilters);

    setText("sec-hitos-eyebrow", ui.milestonesEyebrow);
    setText("sec-hitos-title", ui.milestonesTitle);
    setText("sec-hitos-sub", ui.milestonesSubtitle);

    setText("sec-exp-eyebrow", ui.expEyebrow);
    setText("sec-exp-title", ui.expTitle);
    setText("sec-exp-sub", ui.expSubtitle);

    setText("sec-form-eyebrow", ui.credEyebrow);
    setText("sec-form-title", ui.credTitle);
    setText("sec-form-sub", ui.credSubtitle);
    setText("edu-heading", ui.credEduHeading);
    setText("cert-heading", ui.credCertHeading);
    setText("vol-heading", ui.credVolHeading);

    setText("sec-skills-eyebrow", ui.skillsEyebrow);
    setText("sec-skills-title", ui.skillsTitle);
    setText("sec-skills-sub", ui.skillsSubtitle);

    setText("contact-eyebrow", ui.contactEyebrow);
    setText("contact-title", ui.contactTitle);
    setText("contact-text", ui.contactText);
    setText("footer-note", ui.footerNote);

    setText("modal-step1", ui.modalStep1);
    setText("modal-step2", ui.modalStep2);
    setText("modal-step3", ui.modalStep3);
    setText("modal-diagram-heading", ui.modalDiagramHeading);
    setText("modal-stack-heading", ui.modalStackHeading);
    setText("modal-privacy", ui.modalPrivacy);
    setText("modal-prev", ui.modalPrev);
    setText("modal-next", ui.modalNext);

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });
  }

  function renderProfile(bundle) {
    const { profile, ui } = bundle;
    if (profile.fullName) {
      document.getElementById("nav-name").textContent = profile.displayName || profile.fullName;
      document.getElementById("footer-copy").textContent =
        `© ${new Date().getFullYear()} ${profile.fullName}`;
    }
    if (profile.initials) document.getElementById("nav-initials").textContent = profile.initials;
    if (profile.availabilityBadge) document.getElementById("hero-availability").textContent = profile.availabilityBadge;
    if (profile.roleTitle) document.getElementById("hero-role").textContent = profile.roleTitle;
    if (profile.heroHeadline) document.getElementById("hero-headline").textContent = profile.heroHeadline;
    if (profile.heroSummary) document.getElementById("hero-summary").textContent = profile.heroSummary;

    const roleTagsEl = document.getElementById("hero-role-tags");
    if (roleTagsEl && Array.isArray(profile.roleTags)) {
      roleTagsEl.innerHTML = profile.roleTags.map((t) => `<span class="role-tag">${escapeHTML(t)}</span>`).join("");
    }
    if (profile.location) document.getElementById("hero-location").textContent = `📍 ${profile.location}`;

    const langEl = document.getElementById("hero-languages");
    if (langEl && Array.isArray(profile.languages)) {
      langEl.textContent = `🌐 ${profile.languages.map((l) => `${l.name}: ${l.level}`).join(" · ")}`;
    }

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

    const contactActions = document.getElementById("contact-actions");
    if (contactActions && profile.contact) {
      const c = profile.contact;
      const buttons = [];
      if (c.email) {
        buttons.push(`<button type="button" class="btn btn-contact-light" id="copy-email-btn">${escapeHTML(ui.copyEmailBtn)}</button>`);
      }
      if (c.linkedin) {
        buttons.push(`<a href="${escapeHTML(c.linkedin)}" target="_blank" rel="noopener noreferrer" class="btn btn-contact-outline">LinkedIn ↗</a>`);
      }
      if (c.github) {
        buttons.push(`<a href="${escapeHTML(c.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-contact-outline">GitHub ↗</a>`);
      }
      contactActions.innerHTML = buttons.join("");

      const copyBtn = document.getElementById("copy-email-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(c.email).then(() => showToast(ui.toastCopied(c.email)));
          } else {
            showToast(ui.toastCopied(c.email));
          }
        });
      }
    }
  }

  function renderFilters(bundle) {
    const { projects, config } = bundle;
    const container = document.getElementById("project-filters");
    if (!container) return;

    const featuredCount = projects.filter((p) => p.featured).length;
    const categoryCounts = {};
    projects.forEach((p) => {
      categoryCounts[p.rawCategory] = (categoryCounts[p.rawCategory] || 0) + 1;
    });

    const catLabels = {};
    projects.forEach((p) => {
      catLabels[p.rawCategory] = p.category;
    });

    const filters = [
      { key: "featured", label: config.featuredTabLabel || "★ Mayor Impacto", count: featuredCount },
      { key: "all", label: state.lang === "en" ? "All" : "Todos", count: projects.length }
    ];

    Object.keys(categoryCounts).forEach((rawCat) => {
      filters.push({ key: rawCat, label: catLabels[rawCat], count: categoryCounts[rawCat] });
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
        const b = getActiveBundle();
        renderFilters(b);
        renderProjects(b);
      });
    });
  }

  function computeFilteredProjects(bundle) {
    const { projects } = bundle;
    const query = state.searchQuery.trim().toLowerCase();

    return projects.filter((proj) => {
      if (!query) {
        if (state.activeFilter === "featured" && !proj.featured) return false;
        if (state.activeFilter !== "featured" && state.activeFilter !== "all" && proj.rawCategory !== state.activeFilter) {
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
        if (state.activeFilter !== "featured" && state.activeFilter !== "all" && proj.rawCategory !== state.activeFilter) {
          return false;
        }
      }
      return true;
    });
  }

  function renderProjects(bundle) {
    const { projects, config, ui } = bundle;
    const grid = document.getElementById("projects-grid");
    const emptyState = document.getElementById("projects-empty");
    const countLabel = document.getElementById("projects-count");
    if (!grid) return;

    state.filteredProjects = computeFilteredProjects(bundle);
    const list = state.filteredProjects;

    if (state.searchQuery.trim()) {
      countLabel.textContent = ui.countSearch(list.length, state.searchQuery.trim());
    } else if (state.activeFilter === "featured") {
      countLabel.textContent = ui.countFeatured(list.length, projects.length);
    } else if (state.activeFilter === "all") {
      countLabel.textContent = ui.countAll(list.length);
    } else {
      const catLabel = (list[0] && list[0].category) || state.activeFilter;
      countLabel.textContent = ui.countCategory(list.length, catLabel);
    }

    if (list.length === 0) {
      grid.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");

    grid.innerHTML = list
      .map((proj, idx) => {
        const stackHtml = (proj.stack || []).slice(0, 5).map((t) => `<span class="tech-tag">${escapeHTML(t)}</span>`).join("");
        const extraTags = proj.stack && proj.stack.length > 5 ? `<span class="tech-tag">+${proj.stack.length - 5}</span>` : "";

        const statusKey = proj.status === "completed" ? "completed" : "active";
        const statusText = (config.statusLabels && config.statusLabels[statusKey]) || statusKey;
        const statusClass = statusKey === "active" ? "badge-status-active" : "badge-status-completed";
        const highlightText = proj.highlightBadge || config.defaultHighlightBadge;

        return `
          <article class="project-card" data-project-index="${idx}" tabindex="0" role="button" aria-label="${escapeHTML(proj.title)}">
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
                  ? `<div class="project-impact-box"><strong>${escapeHTML(ui.cardValueLabel)}</strong> ${escapeHTML(proj.businessValue)}</div>`
                  : ""
              }
              <p class="project-summary">${escapeHTML(proj.shortSummary)}</p>
            </div>

            <div class="project-card-bottom">
              <div class="tag-list">${stackHtml}${extraTags}</div>
              <span class="project-cta">${escapeHTML(ui.cardCta)}</span>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      const openHandler = () => openModal(Number(card.dataset.projectIndex));
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  function openModal(index) {
    if (index < 0 || index >= state.filteredProjects.length) return;
    state.currentModalIndex = index;
    const bundle = getActiveBundle();
    const { config } = bundle;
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
    document.getElementById("modal-approach").innerHTML = (proj.approach || []).map((s) => `<li>${escapeHTML(s)}</li>`).join("");
    document.getElementById("modal-outcomes").innerHTML = (proj.outcomes || []).map((o) => `<li>${escapeHTML(o)}</li>`).join("");
    const diagBlock = document.getElementById("modal-diagram-block");
    const diagContainer = document.getElementById("modal-diagram");
    if (diagBlock && diagContainer) {
      const builder = ARCHITECTURE_DIAGRAMS[proj.id];
      if (builder) {
        diagContainer.innerHTML = builder(state.lang === "en");
        diagBlock.classList.remove("hidden");
      } else {
        diagContainer.innerHTML = "";
        diagBlock.classList.add("hidden");
      }
    }
    document.getElementById("modal-stack").innerHTML = (proj.stack || []).map((t) => `<span class="tech-tag">${escapeHTML(t)}</span>`).join("");

    document.getElementById("modal-prev").disabled = index === 0;
    document.getElementById("modal-next").disabled = index === state.filteredProjects.length - 1;

    document.getElementById("project-modal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function openModalById(projectId) {
    let idx = state.filteredProjects.findIndex((p) => p.id === projectId);
    if (idx === -1) {
      state.activeFilter = "all";
      state.searchQuery = "";
      const searchInput = document.getElementById("project-search");
      if (searchInput) searchInput.value = "";
      const clearBtn = document.getElementById("clear-search");
      if (clearBtn) clearBtn.classList.add("hidden");
      const b = getActiveBundle();
      renderFilters(b);
      renderProjects(b);
      idx = state.filteredProjects.findIndex((p) => p.id === projectId);
    }
    if (idx !== -1) openModal(idx);
  }

  function closeModal() {
    document.getElementById("project-modal").classList.add("hidden");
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
      if (state.currentModalIndex < state.filteredProjects.length - 1) openModal(state.currentModalIndex + 1);
    });
    document.addEventListener("keydown", (e) => {
      if (modal.classList.contains("hidden")) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft" && state.currentModalIndex > 0) openModal(state.currentModalIndex - 1);
      if (e.key === "ArrowRight" && state.currentModalIndex < state.filteredProjects.length - 1) openModal(state.currentModalIndex + 1);
    });
  }

  function renderMilestones(bundle) {
    const { milestones, ui } = bundle;
    const container = document.getElementById("milestones-grid");
    if (!container) return;

    container.innerHTML = milestones
      .map((m) => {
        const linkedHtml =
          Array.isArray(m.linkedProjects) && m.linkedProjects.length > 0
            ? `<div class="milestone-projects">
                 <span class="milestone-projects-label">${escapeHTML(ui.milestoneProjectsLabel)}</span>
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
      btn.addEventListener("click", () => openModalById(btn.dataset.openProject));
    });
  }

  function renderExperience(bundle) {
    const { experience } = bundle;
    const container = document.getElementById("experience-timeline");
    if (!container) return;

    container.innerHTML = experience
      .map((job) => {
        const bullets = (job.highlights || []).map((h) => `<li>${escapeHTML(h)}</li>`).join("");
        const tags = (job.tags || []).map((t) => `<span class="tech-tag">${escapeHTML(t)}</span>`).join("");

        return `
          <article class="timeline-item ${job.current ? "is-current" : ""} reveal is-visible">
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

  function renderCredentials(bundle) {
    const { education, certifications, volunteering, ui } = bundle;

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
            ${ed.thesisNotice ? `<div class="thesis-badge">${escapeHTML(ui.thesisPrefix)}${escapeHTML(ed.thesisNotice)}</div>` : ""}
            ${
              ed.publication
                ? `<a class="pub-link" href="${escapeHTML(ed.publication.url)}" target="_blank" rel="noopener noreferrer">
                     ${escapeHTML(ui.pubLabel)} ${escapeHTML(ed.publication.title)} (DOI) ↗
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
            ${
              Array.isArray(v.bullets) && v.bullets.length > 0
                ? `<ul class="credential-bullets">${v.bullets.map((b) => `<li>${escapeHTML(b)}</li>`).join("")}</ul>`
                : `<p class="credential-desc">${escapeHTML(v.description)}</p>`
            }
          </article>
        `
        )
        .join("");
    }
  }

  function mapSkillSearchTerm(item) {
    const low = String(item || "").toLowerCase();
    if (low.includes("poly studio")) return "Poly Studio";
    if (low.includes("asistido por ia") || low.includes("ai-assisted")) return state.lang === "en" ? "Automation" : "Automatización";
    if (low.includes("tdr") || low.includes("rfp")) return state.lang === "en" ? "RFP" : "TDR";
    if (low.includes("aws")) return "AWS";
    if (low.includes("itil")) return "ITIL";
    if (low.includes("html5")) return "HTML5";
    if (low.includes("postgresql")) return "PostgreSQL";
    if (low.includes("power platform")) return "Power Apps";
    return item.split("(")[0].split("/")[0].trim();
  }

  function renderSkills(bundle) {
    const { skills } = bundle;
    const container = document.getElementById("skills-grid");
    if (!container) return;

    container.innerHTML = skills
      .map((group) => {
        const pills = (group.items || [])
          .map((item) => {
            const searchTerm = mapSkillSearchTerm(item);
            return `
              <button type="button" class="skill-pill" data-skill-search="${escapeHTML(searchTerm)}" title="${escapeHTML(item)}">
                ${escapeHTML(item)}
              </button>
            `;
          })
          .join("");

        return `
          <article class="skill-card">
            <div class="skill-card-head">
              <div class="skill-card-title"><span>${escapeHTML(group.category)}</span></div>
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
        const b = getActiveBundle();
        renderFilters(b);
        renderProjects(b);
        document.getElementById("proyectos").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderAll() {
    const bundle = getActiveBundle();
    applyStaticUI(bundle);
    renderProfile(bundle);
    renderFilters(bundle);
    renderProjects(bundle);
    renderMilestones(bundle);
    renderExperience(bundle);
    renderCredentials(bundle);
    renderSkills(bundle);
  }

  function setupLanguageSwitch() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang !== "es" && nextLang !== "en") return;
        state.lang = nextLang;
        localStorage.setItem("portfolio-lang", nextLang);
        renderAll();
      });
    });
  }

  function setupSearch() {
    const searchInput = document.getElementById("project-search");
    const clearBtn = document.getElementById("clear-search");
    const resetBtn = document.getElementById("reset-filters-btn");

    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      clearBtn.classList.toggle("hidden", !state.searchQuery);
      renderProjects(getActiveBundle());
    });

    clearBtn.addEventListener("click", () => {
      state.searchQuery = "";
      searchInput.value = "";
      clearBtn.classList.add("hidden");
      renderProjects(getActiveBundle());
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.searchQuery = "";
        state.activeFilter = baseConfig.defaultFilter || "featured";
        searchInput.value = "";
        clearBtn.classList.add("hidden");
        const b = getActiveBundle();
        renderFilters(b);
        renderProjects(b);
      });
    }
  }

  function setupTheme() {
    const html = document.documentElement;
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "dark" || saved === "light") html.setAttribute("data-theme", saved);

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

    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav-link");

    window.addEventListener(
      "scroll",
      () => {
        let current = "";
        sections.forEach((sec) => {
          if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute("id");
        });
        links.forEach((lnk) => lnk.classList.toggle("active", lnk.getAttribute("href") === `#${current}`));
      },
      { passive: true }
    );
  }

  function setupRevealAnimations() {
    const elements = document.querySelectorAll(".reveal");
    const revealVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      elements.forEach((el) => {
        if (el.getBoundingClientRect().top <= vh + 80) el.classList.add("is-visible");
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
    const cfg = baseConfig.sections || {};
    Object.keys(secMap).forEach((key) => {
      if (cfg[key] === false) {
        const el = document.getElementById(secMap[key]);
        if (el) el.classList.add("hidden");
      }
    });
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 3200);
  }

  document.addEventListener("DOMContentLoaded", () => {
    applySectionVisibility();
    setupTheme();
    renderAll();
    setupLanguageSwitch();
    setupSearch();
    setupModalEvents();
    setupNavigation();
    setupRevealAnimations();
  });
})();
