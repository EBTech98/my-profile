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
    type: "Impacto Estratégico Actual",
    title: "Transformación Operativa y Soberanía TIC (Sector Público)",
    subtitle: "Analista de TIC · Infraestructura, Ciberseguridad & Automatización",
    impact: "Autonomía técnica, observabilidad de flota y blindaje perimetral",
    description:
      "Centralización de endpoints vía RMM + inventario EDID, despliegue de suite colaborativa privada Docker+LDAPS, portal de autogestión AD, herramienta portable C#/.NET y optimización QoS."
  },
  {
    year: "2025–2026",
    period: "Mar 2025 — May 2026",
    type: "Mayor Impacto Bancario",
    title: "Gestión Crítica VIP & Programa \"Cero Papel\" (Banco Pichincha)",
    subtitle: "Analista de Soporte TI VIP · SoftwareOne",
    impact: "SLA < 1h · 3,841 págs digitales · Staging 4.5h → 1h50m",
    description:
      "Soporte a ejecutivos nivel C con SLA < 1h; liderazgo técnico de Power Platform + extensión Edge (7,682 impresiones evitadas a costo cero) y hardening nativo SHA-256 (5 min)."
  },
  {
    year: "2025–2026",
    period: "Oct 2025 — Sep 2026",
    type: "Especialización Posgrado",
    title: "Maestría en Computación (Mención Seguridad Informática)",
    subtitle: "Universidad Técnica del Norte (UTN)",
    impact: "Especialización formal en Riesgos, Redes y Legislación",
    description:
      "Profundización en gestión y evaluación de riesgos cibernéticos, seguridad en redes empresariales y normativa de seguridad de la información."
  },
  {
    year: "2023",
    period: "Dic 2023",
    type: "Certificación ITSM",
    title: "Certificación Internacional ITIL 4 Foundation + Entorno Bancario",
    subtitle: "PeopleCert (ID: GR671598369EB) · SoftwareOne",
    impact: "Estandarización de procesos bajo marco global ITSM",
    description:
      "Acreditación oficial ITIL v4 aplicada directamente a la operación crítica de soporte en sitio en el sector financiero."
  },
  {
    year: "2022–2023",
    period: "2022 — Jul 2023",
    type: "Liderazgo Regional & Telecom",
    title: "IEEE Consejo Andino · Rama EPN · Wayru / Kriptos / EMELNORTE",
    subtitle: "Co-WebMaster Regional, Presidente Rama IEEE EPN & Primeros Roles TI",
    impact: "Liderazgo nacional/regional + Automatización Python/NoSQL & OpenWRT",
    description:
      "Presidente de la Rama Estudiantil IEEE EPN (2022), Campamentos STEM Cotacachi, Co-WebMaster IEEE Consejo Andino & SIGHT (2023), SCADA (EMELNORTE), Python/MongoDB (Kriptos) y OpenWRT (Wayru)."
  },
  {
    year: "2022",
    period: "2016 — 2023",
    type: "Grado & Investigación",
    title: "Ingeniero en Telecomunicaciones + Publicación Científica LoRa",
    subtitle: "Escuela Politécnica Nacional (EPN) · AWCA 2022",
    impact: "Publicación indexada DOI: 10.36825/RITI.10.21.003",
    description:
      "Titulación en Ingeniería en Telecomunicaciones y publicación de investigación en comunicaciones punto a punto con simulaciones open-source de LoRa."
  },
  {
    year: "2019–2021",
    period: "2019 — 2021",
    type: "Liderazgo & Vinculación",
    title: "Presidente Club de Robótica EPN · Presidente IEEE RAS & ComSoc",
    subtitle: "Escuela Politécnica Nacional (EPN)",
    impact: "Formación de equipos, ponencias y vinculación social (Urcuquí)",
    description:
      "Presidente y mentor del Club de Robótica EPN (2019), Presidente IEEE RAS (2020), Presidente IEEE ComSoc y WebMaster IEEE WiE (2021), y creador de Robótica Fundamental Urcuquí."
  }
];
