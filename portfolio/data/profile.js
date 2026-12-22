/**
 * ============================================================================
 * MÓDULO DE PERFIL PROFESIONAL Y CONFIGURACIÓN GENERAL (PÚBLICO GITHUB PAGES)
 * ============================================================================
 * Información 100% verificable. Diferencia claramente tu rol actual (2026)
 * de tus experiencias anteriores (2022 - May 2026).
 */

window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.profile = {
  fullName: "Elvis Alexander Bonilla Cadena",
  displayName: "Elvis Bonilla",
  initials: "EB",
  avatarUrl: "./assets/avatar.jpg",
  roleTitle:
    "Ingeniero en Telecomunicaciones | Maestrante en Seguridad Informática | Administrador de Infraestructura TI & Automatización (ITIL v4)",
  availabilityBadge:
    "ITIL v4 Certified | Maestrante en Seguridad Informática | Infraestructura TI, Ciberseguridad & Automatización",
  location: "Quito, Ecuador · Presencial, Híbrido y Remoto",

  heroHeadline:
    "Analizo problemas complejos, administro infraestructuras críticas y construyo soluciones reales en producción.",
  heroSummary:
    "Ingeniero en Telecomunicaciones (EPN) y maestrante en Computación mención en Seguridad Informática (UTN), certificado ITIL v4 con formación corporativa en AWS y Azure (+80 h) en Percipio. Actualmente administro infraestructura crítica, seguridad de redes, observabilidad RMM y sistemas internos en producción en el sector público; previamente lideré soporte VIP bancario (SLA < 1 h) y automatización de procesos. Combino criterio de ingeniería con desarrollo asistido por IA para entregar soluciones auditables, seguras y sostenibles.",
  recruiterPitch:
    "Elvis Alexander Bonilla Cadena — Ingeniero en Telecomunicaciones (EPN) | Maestrante en Seguridad Informática (UTN) | ITIL v4 (PeopleCert). 4+ años en infraestructura TI crítica, ciberseguridad, observabilidad RMM/SNMP, Docker+LDAPS, soporte VIP bancario (SLA < 1 h) y automatización (Python, PowerShell, C#/.NET, Power Platform). Formación Cloud AWS & Azure (+80 h, Percipio). Quito, Ecuador (Presencial/Híbrido/Remoto).",
  targetRoles: [
    {
      id: "infra",
      label: "Infraestructura & Redes",
      summary: "Proxmox, Docker, Linux, Cisco WLC, VLANs, SNMP, RMM y continuidad operativa.",
      keywords: "proxmox|docker|linux|cisco|vlan|snmp|rmm|uptime kuma|openwrt|netdisco|poly studio"
    },
    {
      id: "sec",
      label: "Ciberseguridad & IAM",
      summary: "Hardening SHA-256, FortiGate QoS/IPS, VPN IPsec/SSL, AD/LDAPS, Keycloak SSO y PKI.",
      keywords: "hardening|sha-256|forti|qos|ips|vpn|ipsec|ldaps|keycloak|sso|pki|x.509|gpo|kriptos|aislamiento"
    },
    {
      id: "dev",
      label: "Automatización & Dev",
      summary: "Python, C#/.NET, PowerShell, VBScript, JavaScript/Edge Extensions y Power Platform.",
      keywords: "python|c#|powershell|vbscript|javascript|vue|edge|pdf.js|power apps|apps script|foxpro|api"
    },
    {
      id: "gov",
      label: "ITSM & Liderazgo TI",
      summary: "ITIL v4, soporte ejecutivo VIP (<1 h), TDRs, contratos TIC, estrategia FOSS y SLA ISP.",
      keywords: "itil|vip|sla|tdr|contrato|foss|onlyoffice|isp|fiscalizaci|cero papel|matriz"
    }
  ],

  roleTags: [
    "Analista TIC & Procesos",
    "Administrador de Infraestructura & Redes",
    "Ejecutor de Ciberseguridad & Hardening",
    "Automatización & Desarrollo Asistido por IA",
    "Líder Técnico & ITSM (ITIL v4)"
  ],

  contact: {
    email: "elvisbony5@gmail.com",
    linkedin: "https://www.linkedin.com/in/elvis-bonilla-7280b1215/",
    github: "https://github.com/EBTech98"
  },

  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B2 (Profesional)" }
  ],

  // KPIs balanceados a lo largo de toda la trayectoria profesional
  kpis: [
    {
      value: "4+ Años",
      label: "Trayectoria TIC & Seguridad",
      detail: "Infraestructura pública actual, banca VIP, telecomunicaciones y ciberseguridad"
    },
    {
      value: "4.5h → 1h50m",
      label: "Eficiencia en Staging & Hardening",
      detail: "Automatización nativa auditada con hash SHA-256 (hardening reducido a 5 min)"
    },
    {
      value: "< 1 hora",
      label: "SLA Soporte Crítico VIP",
      detail: "Gestión de incidentes de nivel ejecutivo bajo estándares ITIL v4"
    },
    {
      value: "SNMP · RMM · SSO",
      label: "Sistemas en Producción",
      detail: "Fiscalización SNMP, Tactical RMM, Docker+LDAPS, C#/.NET y Keycloak"
    }
  ],

  // Pilares de valor (Perfil 360°)
  pillars: [
    {
      icon: "briefcase",
      title: "Analista & Estratega TIC",
      description:
        "Traduzco cuellos de botella en arquitectura viable: Términos de Referencia (TDR), fiscalización de contratos y SLAs, analítica Power BI (DAX) y liderazgo de equipos (IEEE)."
    },
    {
      icon: "server",
      title: "Administrador de Infraestructura & Redes",
      description:
        "Operación integral bajo ITIL v4: virtualización Proxmox/Docker, Active Directory/LDAPS, Linux corporativo, RMM centralizado, Cisco WLC/VLANs, OpenWRT y telemetría SNMP."
    },
    {
      icon: "shield",
      title: "Ejecutor de Ciberseguridad & Hardening",
      description:
        "Endurecimiento de estaciones (VBScript/Batch/GPO, SHA-256), firewalls FortiGate (QoS/IPS), VPNs IPsec/SSL, SSO Keycloak (OIDC/PKCE) y marcos ISO 27005 / NIST."
    },
    {
      icon: "code",
      title: "Automatización & Desarrollo de Soluciones TI",
      description:
        "Diseño y despliegue ágil asistido por IA con rigor de ingeniería: Python, C#/.NET, PowerShell, JavaScript (Vue.js, PDF.js/pdf-lib), portales LDAPS y automatización Microsoft 365."
    }
  ]
};
