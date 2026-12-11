/**
 * ============================================================================
 * MÓDULO DE EXPERIENCIA LABORAL Y LÍNEA DE TIEMPO DE HITOS
 * ============================================================================
 * Datos verificados al 100% con el CV oficial, perfil de LinkedIn y
 * documentación técnica de implementaciones.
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
      "Gestión integral de infraestructura tecnológica, seguridad de redes, virtualización, observabilidad de endpoints, desarrollo de herramientas internas de automatización y procesos de contratación pública TIC.",
    highlights: [
      "Implementación de plataforma RMM centralizada mediante GPO de Active Directory e inventario automatizado de hardware y monitores (decodificación binaria EDID en PowerShell).",
      "Despliegue de servicios contenerizados on-premise (suite colaborativa privada con LDAPS, Uptime Kuma y repositorio Git interno) sobre infraestructura virtualizada Proxmox VE.",
      "Desarrollo de aplicativos internos: portal web de autogestión de identidad en Active Directory (LDAPS), dashboard de telemetría de impresión en tiempo real sobre Rocky Linux, sistema de accesos Wi-Fi temporales y herramienta portable de rastreo de red en C#/.NET.",
      "Optimización de firewall perimetral (Traffic Shaping/QoS, análisis forense de tráfico, túneles VPN IPsec/SSL) y segmentación segura de redes inalámbricas corporativas e invitados.",
      "Elaboración técnica de Términos de Referencia (TDR), estudios de mercado, reformas POA, administración de contratos TIC y estudios de viabilidad de Software Libre."
    ],
    tags: ["Gestión TI", "Seguridad de Redes", "Proxmox & Docker", "Active Directory / LDAPS", "Python / C# / PowerShell", "Contratación Pública"]
  },
  {
    id: "exp-softwareone",
    period: "Nov 2023 — May 2026",
    role: "Analista de Soporte TI (Gestión VIP & Altas Gerencias) / Analista de Soporte en Sitio (SES)",
    organization: "SoftwareOne (Cuenta Banco Pichincha)",
    location: "Quito, Ecuador · Presencial",
    current: false,
    summary:
      "Rol híbrido de soporte técnico crítico a ejecutivos de nivel C y Altas Gerencias (Mar 2025 – May 2026) y soporte en sitio bajo ITIL v4, liderando iniciativas de transformación digital, BI y automatización de seguridad con costo cero en licenciamiento adicional.",
    highlights: [
      "Gestión Crítica VIP: Atención directa a Altas Gerencias garantizando tiempos de resolución (SLA) inferiores a 1 hora bajo estándares ITIL v4.",
      "Logro \"Cero Papel\": Arquitectura Power Apps + SharePoint Online + Power Automate + extensión nativa de Microsoft Edge (PDF.js/pdf-lib client-side), alcanzando 3,841 páginas digitales y 7,682 impresiones evitadas (corte Abr 2026).",
      "Logro Automatización de Hardening & Staging: Scripts nativos (VBScript/Batch/certutil SHA-256) con reporte auditable HTML, reduciendo la preparación de equipos de 4.5 horas a 1 hora 50 minutos (hardening en 5 minutos).",
      "Analítica Operacional y Sostenibilidad: Dashboards en Power BI (DAX) y limpieza automatizada mediante Excel Online y Office Scripts (TypeScript).",
      "Estandarización de diagnóstico de red y conectividad para salas de videoconferencia ejecutivas (Poly Studio X50/X52 y Poly TC8/TC10)."
    ],
    tags: ["ITIL v4", "Soporte VIP (SLA <1h)", "Power Apps & Automate", "Power BI / DAX", "Office Scripts", "Hardening VBScript/Batch", "Poly Rooms"]
  },
  {
    id: "exp-wayru",
    period: "Feb 2023 — Jul 2023",
    role: "Dev / Telecom Jr. Engineer & Pasante de Telecomunicaciones",
    organization: "Wayru",
    location: "Quito, Ecuador · Presencial / Híbrido",
    current: false,
    summary:
      "Participación en operaciones de telecomunicaciones (Jun – Jul 2023 como Dev/Telecom Jr. Engineer) y prácticas de ingeniería (Feb – May 2023) enfocadas en despliegue de fibra óptica y firmware inalámbrico.",
    highlights: [
      "Desarrollo de sistema de inventario personalizado para el control de activos durante despliegues de fibra óptica.",
      "Investigación sobre firmware OpenWRT para Access Points, implementando funcionalidades orientadas a minería de datos y gestión de operaciones TI."
    ],
    tags: ["Telecomunicaciones", "OpenWRT", "Fibra Óptica", "Gestión de Activos", "Operaciones TI"]
  },
  {
    id: "exp-kriptos",
    period: "Ago 2022 — Ene 2023",
    role: "Pasante en el Departamento de Customer Operations",
    organization: "Kriptos",
    location: "Remoto",
    current: false,
    summary:
      "Apoyo operativo y automatización analítica para procesos de clasificación de información y atención al cliente en entorno de ciberseguridad.",
    highlights: [
      "Automatización de Assessments de clasificación de información mediante scripts desarrollados en Python (Google Colab).",
      "Gestión y consulta de bases de datos NoSQL (MongoDB) para la generación de reportes operativos."
    ],
    tags: ["Python", "Google Colab", "MongoDB (NoSQL)", "Automatización", "Customer Operations"]
  },
  {
    id: "exp-emelnorte",
    period: "Mar 2022 — Abr 2022",
    role: "Pasante Departamento SCADA",
    organization: "EMELNORTE",
    location: "Ibarra, Ecuador · Presencial",
    current: false,
    summary:
      "Prácticas preprofesionales en el departamento de Sistemas de Supervisión, Control y Adquisición de Datos (SCADA).",
    highlights: [
      "Apoyo técnico en operación y supervisión dentro del entorno de telemetría y control eléctrico SCADA."
    ],
    tags: ["SCADA", "Telemetría", "Trabajo en Equipo"]
  }
];

/**
 * LÍNEA DE TIEMPO DE HITOS (Combina formación, liderazgo, certificaciones e hitos laborales)
 * Se renderiza de forma visual para que los reclutadores vean la progresión completa.
 */
window.PORTFOLIO_DATA.milestones = [
  {
    year: "2026",
    period: "Jun 2026 — Actualidad",
    type: "Rol Actual · Ejecución Integral",
    title: "Analista de TIC — Infraestructura, Seguridad & Automatización",
    subtitle: "Vicepresidencia de la República del Ecuador · Sector Público",
    impact: "Observabilidad centralizada, soberanía on-premise y desarrollo de herramientas propias",
    description:
      "Despliegue de RMM corporativo con auditoría binaria EDID, suite colaborativa privada Docker+LDAPS, portal web de autogestión AD, dashboard PaperCut en Rocky Linux, ejecutable nativo C#/.NET y optimización QoS perimetral.",
    linkedProjects: [
      { id: "ecosistema-rmm-edid", label: "RMM + Auditoría EDID" },
      { id: "portal-autogestion-ad", label: "Portal Autogestión AD" },
      { id: "suite-colaborativa-onpremise", label: "Suite Docker + LDAPS" },
      { id: "herramienta-nativa-netdisco-csharp", label: "Rastreador Red C#/.NET" }
    ]
  },
  {
    year: "2025–2026",
    period: "Oct 2025 — Sep 2026",
    type: "Posgrado & Investigación",
    title: "Maestría en Computación (Mención Seguridad Informática)",
    subtitle: "Universidad Técnica del Norte (UTN)",
    impact: "Trabajo de titulación de alto alcance en proceso de publicación (reserva editorial)",
    description:
      "Formación de posgrado en evaluación y gestión de riesgos, seguridad en redes y legislación informática, desarrollando actualmente el proyecto de titulación con miras a publicación científica.",
    linkedProjects: []
  },
  {
    year: "2023–2026",
    period: "Nov 2023 — May 2026",
    type: "Mayor Impacto · Entorno Bancario",
    title: "Soporte Crítico VIP (Altas Gerencias) & Transformación Digital",
    subtitle: "SoftwareOne — Cuenta Banco Pichincha · Certificación ITIL v4 (Dic 2023)",
    impact: "SLA < 1h · 3,841 págs digitales (7,682 imp. evitadas) · Staging 4.5h → 1h50m",
    description:
      "Promovido a atención VIP de ejecutivos nivel C (Mar 2025 – May 2026). Lideré a costo cero el ecosistema Cero Papel (Power Platform + extensión Edge PDF.js/pdf-lib), suite nativa de hardening SHA-256 (5 min), analítica Power BI + Office Scripts y diagnóstico de salas Poly.",
    linkedProjects: [
      { id: "banco-ecosistema-cero-papel", label: "Ecosistema Cero Papel" },
      { id: "banco-hardening-staging-vbscript", label: "Hardening SHA-256 (5 min)" },
      { id: "banco-mapeador-firmas-edge", label: "Extensión Edge PDF" },
      { id: "banco-analitica-powerbi-office-scripts", label: "Power BI & Office Scripts" },
      { id: "banco-diagnostico-salas-vip-poly", label: "Salas VIP Poly" }
    ]
  },
  {
    year: "2022–2023",
    period: "Mar 2022 — Jul 2023",
    type: "Ingeniería Telecom & Ciberseguridad",
    title: "Wayru (Dev/Telecom Jr.) · Kriptos (Python/MongoDB) · EMELNORTE (SCADA)",
    subtitle: "Primeros despliegues en fibra óptica, OpenWRT, automatización NoSQL y SCADA",
    impact: "Base técnica práctica en redes, automatización en Python y operaciones críticas",
    description:
      "Desarrollo de inventario para despliegue de fibra e investigación OpenWRT en APs (Wayru), automatización de Assessments de clasificación con Python/Colab y MongoDB (Kriptos) y prácticas SCADA (EMELNORTE).",
    linkedProjects: [
      { id: "wayru-inventario-openwrt", label: "Fibra & OpenWRT (Wayru)" },
      { id: "kriptos-assessments-python-mongodb", label: "Python + MongoDB (Kriptos)" }
    ]
  },
  {
    year: "2022–2023",
    period: "2022 — 2023",
    type: "Liderazgo Regional IEEE",
    title: "Presidente Rama Estudiantil IEEE EPN & Co-WebMaster Consejo Andino",
    subtitle: "IEEE Consejo Andino · IEEE Student Branch EPN · IEEE SIGHT",
    impact: "Dirección estudiantil, proyección regional andina y Campamentos STEM Cotacachi",
    description:
      "Presidente de la Rama Estudiantil IEEE EPN (2022), creador y jefe de diseño de Campamentos STEM Cotacachi (2022), Coordinador IEEE SIGHT EPN, WebMaster SB IEEE EPN y Co-WebMaster de IEEE Consejo Andino (2023).",
    linkedProjects: []
  },
  {
    year: "2022",
    period: "2016 — 2023",
    type: "Titulación & Ciencia",
    title: "Ingeniero en Telecomunicaciones + Paper Científico LoRa",
    subtitle: "Escuela Politécnica Nacional (EPN) · Publicación AWCA 2022",
    impact: "Publicación científica indexada (DOI: 10.36825/RITI.10.21.003)",
    description:
      "Formación politécnica en telecomunicaciones y publicación del artículo \"Análisis de comunicaciones punto a punto con simulaciones open-source de LoRa\".",
    linkedProjects: []
  },
  {
    year: "2019–2021",
    period: "2019 — 2021",
    type: "Liderazgo Técnico & Mentoría",
    title: "Presidente Club de Robótica EPN · Presidente IEEE RAS & ComSoc",
    subtitle: "Escuela Politécnica Nacional (EPN) · Vinculación Social",
    impact: "Formación de equipos técnicos, ponencias y Robótica Fundamental Urcuquí",
    description:
      "Presidente y mentor del Club de Robótica EPN (2019), Presidente IEEE RAS (2020), Presidente IEEE ComSoc y WebMaster IEEE WiE (2021), creador y profesor de Robótica Fundamental Urcuquí (2021).",
    linkedProjects: []
  }
];
