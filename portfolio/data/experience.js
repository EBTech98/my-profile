/**
 * ============================================================================
 * MÓDULO DE EXPERIENCIA LABORAL Y LÍNEA DE TIEMPO DE HITOS
 * ============================================================================
 * Tiempos verbales diferenciados con precisión:
 * - Rol actual (Jun 2026 - Actualidad) en presente/producción.
 * - Roles previos (2022 - May 2026) redactados en pasado como logros cerrados.
 */

window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.experience = [
  {
    id: "exp-vpr",
    period: "Jun 2026 — Actualidad",
    role: "Analista de Tecnologías de la Información y Comunicaciones",
    organization: "Vicepresidencia de la República del Ecuador",
    location: "Quito, Ecuador · Presencial",
    current: true,
    summary:
      "Administro integralmente la operación, modernización y seguridad de la infraestructura TIC, redes corporativas, virtualización, observabilidad de endpoints, sistemas internos en producción y contratos tecnológicos.",
    highlights: [
      "Implementé y administro un Sistema Autónomo de Fiscalización de Impresión en producción sobre Rocky Linux, integrando la API de PaperCut MF y lectura directa de odómetros físicos por SNMP (UDP/161) con cierres mensuales auditables.",
      "Desplegué la plataforma corporativa Tactical RMM vía GPO, automaticé el inventario de hardware y monitores (parser binario EDID en PowerShell) y ejecuto remediación forense remota de rendimiento y memoria en endpoints.",
      "Implementé una nube colaborativa privada on-premise (Nextcloud Hub, PostgreSQL 16, Redis, Nginx en Docker) integrada vía LDAPS y desarrollé un portal web de autogestión de identidad en Active Directory.",
      "Desarrollé una herramienta portable nativa en C#/.NET conectada a Netdisco para rastreo de puertos de switch y usuario activo, y optimicé QoS (Traffic Shaping) con análisis forense en firewall NGFW.",
      "Administro técnicamente contratos TIC críticos (Conectividad Internet, Ciberseguridad Endpoint/Antivirus, Power BI y Google Workspace), elaboro TDRs, estudios de mercado y análisis de viabilidad de Software Libre."
    ],
    tags: ["Infraestructura & Redes", "SNMP / RMM / EDID", "Proxmox & Docker", "AD / LDAPS", "C# / Python / PowerShell", "Gestión Contratos TIC"]
  },
  {
    id: "exp-softwareone",
    period: "Nov 2023 — May 2026 (Finalizado)",
    role: "Analista de Soporte TI (Gestión VIP & Altas Gerencias) / Analista de Soporte en Sitio (SES)",
    organization: "SoftwareOne (Cuenta Banco Pichincha)",
    location: "Quito, Ecuador · Presencial",
    current: false,
    summary:
      "Desempeñé un rol híbrido de soporte técnico crítico a ejecutivos de nivel C y Altas Gerencias (Mar 2025 – May 2026) y soporte en sitio bajo ITIL v4, ejecutando proyectos de automatización de seguridad, BI y digitalización sin licenciamiento adicional.",
    highlights: [
      "Gestión Crítica VIP: Brindé atención directa a Altas Gerencias manteniendo tiempos de resolución (SLA) inferiores a 1 hora bajo estándares ITIL v4.",
      "Automatización de Hardening y Staging: Desarrollé scripts nativos (VBScript/Batch/certutil SHA-256) con reporte auditable HTML, reduciendo la preparación por equipo de 4.5 horas a 1 hora 50 minutos (hardening en 5 minutos).",
      "Seguridad Client-Side en Navegador: Creé una extensión nativa para Microsoft Edge (JavaScript, PDF.js y pdf-lib) para mapear coordenadas de firma digital 100% en memoria local sin exponer documentos.",
      "Digitalización \"Cero Papel\" y BI: Implementé flujos Power Apps + SharePoint + Power Automate (3,841 páginas digitales / 7,682 impresiones evitadas a abril 2026) junto a tableros Power BI (DAX) y Office Scripts (TypeScript).",
      "Salas Ejecutivas VIP: Estandaricé scripts de diagnóstico de red y conectividad para sistemas de videoconferencia Poly Studio X50/X52 y Poly TC8/TC10."
    ],
    tags: ["ITIL v4", "Soporte VIP (SLA <1h)", "Hardening VBScript/SHA-256", "Edge Extension (PDF.js)", "Power Platform & BI", "Poly Studio"]
  },
  {
    id: "exp-wayru",
    period: "Feb 2023 — Jul 2023 (Finalizado)",
    role: "Dev / Telecom Jr. Engineer & Pasante de Telecomunicaciones",
    organization: "Wayru",
    location: "Quito, Ecuador · Presencial / Híbrido",
    current: false,
    summary:
      "Ejecuté tareas de ingeniería en operaciones de telecomunicaciones (Jun – Jul 2023 como Dev/Telecom Jr. Engineer) y prácticas de ingeniería (Feb – May 2023) en despliegues de fibra óptica y firmware inalámbrico.",
    highlights: [
      "Desarrollé un sistema de inventario personalizado para el control de activos durante despliegues de fibra óptica.",
      "Investigué e implementé capacidades de minería de datos sobre firmware OpenWRT para Access Points y apoyé la gestión de operaciones TI."
    ],
    tags: ["Telecomunicaciones", "OpenWRT", "Fibra Óptica", "Gestión de Activos"]
  },
  {
    id: "exp-kriptos",
    period: "Ago 2022 — Ene 2023 (Finalizado)",
    role: "Pasante en el Departamento de Customer Operations",
    organization: "Kriptos",
    location: "Remoto",
    current: false,
    summary:
      "Participé en operaciones de soporte al cliente y automatización analítica para procesos de clasificación de información en entorno de ciberseguridad.",
    highlights: [
      "Automaticé Assessments de clasificación de información mediante scripts desarrollados en Python (Google Colab).",
      "Consulté y administré datos en bases NoSQL (MongoDB) para generar reportes operativos."
    ],
    tags: ["Python", "Google Colab", "MongoDB (NoSQL)", "Customer Operations"]
  },
  {
    id: "exp-emelnorte",
    period: "Mar 2022 — Abr 2022 (Finalizado)",
    role: "Pasante Departamento SCADA",
    organization: "EMELNORTE",
    location: "Ibarra, Ecuador · Presencial",
    current: false,
    summary:
      "Realicé prácticas preprofesionales en el departamento de Sistemas de Supervisión, Control y Adquisición de Datos (SCADA).",
    highlights: [
      "Apoyé labores operativas dentro del entorno de telemetría y supervisión eléctrica SCADA."
    ],
    tags: ["SCADA", "Telemetría"]
  }
];

/**
 * LÍNEA DE TIEMPO INTERACTIVA DE HITOS (Ordenable por `priority` o cronológico)
 */
window.PORTFOLIO_DATA.milestones = [
  {
    year: "Jun 2026 — Actualidad",
    period: "Actualidad",
    type: "Rol Actual · Producción",
    title: "Analista de TIC — Infraestructura, Ciberseguridad & Sistemas Propios",
    subtitle: "Vicepresidencia de la República del Ecuador",
    impact: "Autonomía técnica: Fiscalización SNMP, RMM/EDID, Nube Docker+LDAPS, C#/.NET y QoS",
    description:
      "Lidero la operación de sistemas en producción: fiscalización de impresión SNMP/API en Rocky Linux, RMM con auditoría binaria EDID, remediación forense de flota, suite Docker+LDAPS, portal de autogestión AD, ejecutable portable C#/.NET y administración de contratos TIC.",
    linkedProjects: [
      { id: "telemetry-impresion-snmp-linux", label: "Fiscalización SNMP + Linux" },
      { id: "ecosistema-rmm-edid-remediacion", label: "RMM + EDID + Forense" },
      { id: "suite-colaborativa-onpremise", label: "Suite Docker + LDAPS" },
      { id: "portal-autogestion-ad", label: "Portal Autogestión AD" },
      { id: "herramienta-nativa-netdisco-csharp", label: "Rastreador C#/.NET" }
    ]
  },
  {
    year: "2025 — 2026",
    period: "Fase de Titulación",
    type: "Posgrado & Investigación",
    title: "Maestría en Computación mención en Seguridad Informática",
    subtitle: "Universidad Técnica del Norte (UTN)",
    impact: "Trabajo de titulación en ciberseguridad en cierre y proceso de publicación",
    description:
      "Especialización en gestión y evaluación de riesgos, seguridad en redes y legislación informática. Actualmente culmino el proyecto de titulación de posgrado bajo reserva editorial previa a su publicación.",
    linkedProjects: []
  },
  {
    year: "Nov 2023 — May 2026",
    period: "Etapa Finalizada",
    type: "Experiencia Previa · Banca",
    title: "Soporte Crítico VIP (Altas Gerencias) & Automatización Bancaria",
    subtitle: "SoftwareOne — Cuenta Banco Pichincha · ITIL v4 (Dic 2023)",
    impact: "SLA < 1h · Hardening 4.5h → 1h50m (SHA-256) · Extensión Edge Client-Side",
    description:
      "Atendí soporte crítico a ejecutivos nivel C (Mar 2025 – May 2026). Automaticé el hardening y staging bancario bajo GPOs restrictivas, desarrollé una extensión Edge segura para firmas PDF (PDF.js/pdf-lib) e implementé soluciones Power Platform + BI a costo cero.",
    linkedProjects: [
      { id: "banco-hardening-staging-vbscript", label: "Hardening SHA-256" },
      { id: "banco-mapeador-firmas-edge", label: "Extensión Edge PDF" },
      { id: "banco-cero-papel-bi", label: "Cero Papel & Power BI" },
      { id: "banco-diagnostico-salas-vip-poly", label: "Salas Ejecutivas Poly" }
    ]
  },
  {
    year: "2022 — Jul 2023",
    period: "Etapa Finalizada",
    type: "Telecom, Datos & Liderazgo",
    title: "Wayru (OpenWRT/Fibra) · Kriptos (Python/MongoDB) · IEEE Consejo Andino",
    subtitle: "Roles Jr. en Ingeniería, Pasante SCADA (EMELNORTE) y Dirección IEEE",
    impact: "Transición de liderazgo académico/regional a ingeniería aplicada en campo y nube",
    description:
      "Desarrollé inventario de fibra e investigué minería de datos en OpenWRT (Wayru), automaticé Assessments en Python/MongoDB (Kriptos), apoyé en SCADA (EMELNORTE) y ejercí como Presidente de la Rama IEEE EPN (2022) y Co-WebMaster de IEEE Consejo Andino (2023).",
    linkedProjects: [
      { id: "wayru-inventario-openwrt", label: "Fibra & OpenWRT (Wayru)" },
      { id: "kriptos-assessments-python-mongodb", label: "Python + MongoDB (Kriptos)" }
    ]
  },
  {
    year: "2016 — 2023",
    period: "Completado",
    type: "Grado & Ciencia",
    title: "Ingeniería en Telecomunicaciones + Publicación Científica LoRa",
    subtitle: "Escuela Politécnica Nacional (EPN) · AWCA 2022",
    impact: "Publicación indexada DOI: 10.36825/RITI.10.21.003",
    description:
      "Titulación politécnica en Ingeniería en Telecomunicaciones y publicación del artículo científico sobre comunicaciones punto a punto con simulaciones open-source de LoRa.",
    linkedProjects: []
  },
  {
    year: "2019 — 2021",
    period: "Completado",
    type: "Liderazgo Técnico Inicial",
    title: "Presidente Club de Robótica EPN · Presidente IEEE RAS & ComSoc",
    subtitle: "Escuela Politécnica Nacional (EPN) · Vinculación Social",
    impact: "Liderazgo de equipos, ponencias técnicas y proyecto Urcuquí 2021",
    description:
      "Presidí y mentoricé el Club de Robótica EPN (2019), lideré IEEE RAS (2020), IEEE ComSoc y WebMaster IEEE WiE (2021), creando proyectos de vinculación tecnológica como Robótica Fundamental Urcuquí.",
    linkedProjects: []
  }
];
