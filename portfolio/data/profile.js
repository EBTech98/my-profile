/**
 * ============================================================================
 * MÓDULO DE PERFIL PROFESIONAL Y CONFIGURACIÓN GENERAL (PÚBLICO GITHUB PAGES)
 * ============================================================================
 * Información 100% verificable basada en CV oficial, LinkedIn y documentación
 * técnica real. No contiene teléfonos privados ni enlaces a documentos privados.
 */

window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.profile = {
  fullName: "Elvis Alexander Bonilla Cadena",
  displayName: "Elvis Bonilla",
  initials: "EB",
  roleTitle:
    "Ing. en Telecomunicaciones | Maestrante en Ciberseguridad | Especialista en Automatización, Infraestructura TI & ITIL v4",
  availabilityBadge:
    "ITIL v4 Certified · Maestría en Ciberseguridad · Disponible para Liderazgo TI, Infraestructura, NOC/SOC y Automatización",
  location: "Quito / Ibarra, Ecuador · Presencial, Híbrido y Remoto",

  heroHeadline:
    "Automatizo procesos complejos y aseguro infraestructuras críticas con enfoque medible en eficiencia y SLA.",
  heroSummary:
    "Ingeniero en Telecomunicaciones (EPN) y Maestrante en Seguridad Informática (UTN) con certificación ITIL v4 y formación intensiva en AWS y Azure (+80 h). Experiencia comprobada desde soporte crítico a Altas Gerencias en entorno bancario (SLA < 1 hora) hasta administración integral de redes, servidores, ciberseguridad perimetral, desarrollo de soluciones Low-Code/Web y gestión tecnológica.",

  contact: {
    email: "elvisbony5@gmail.com",
    linkedin: "https://www.linkedin.com/in/elvis-bonilla-7280b1215/",
    github: "https://github.com/tu-usuario" // Actualiza con tu usuario real de GitHub antes de publicar
  },

  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B2 (Profesional)" }
  ],

  // Métricas 100% reales y comprobables de implementaciones documentadas
  kpis: [
    {
      value: "4.5h → 1h50m",
      label: "Reducción en Staging de Equipos",
      detail: "Hardening y validación automatizados (fase de hardening reducida a 5 min)"
    },
    {
      value: "3,841",
      label: "Páginas Digitales \"Cero Papel\"",
      detail: "7,682 impresiones evitadas con Power Platform + extensión Edge client-side"
    },
    {
      value: "< 1 hora",
      label: "SLA Soporte Crítico VIP",
      detail: "Atención a ejecutivos nivel C y Altas Gerencias bajo marco ITIL v4"
    },
    {
      value: "ITIL v4",
      label: "Gestión & Ciberseguridad",
      detail: "Certificación PeopleCert vigente + Maestrante en Seguridad Informática"
    }
  ],

  // Pilares de valor comprobados
  pillars: [
    {
      icon: "shield",
      title: "Ciberseguridad & Hardening",
      description:
        "Endurecimiento de estaciones (VBScript/Batch/GPO, verificación SHA-256), firewalls NGFW, VPNs IPsec/SSL, LDAPS, SSO (Keycloak OIDC) y fundamentos ISO 27005 / NIST."
    },
    {
      icon: "server",
      title: "Infraestructura, Redes & ITSM",
      description:
        "Gestión de servicios bajo ITIL v4, virtualización Proxmox/Docker, integración Windows/Linux en Active Directory, RMM empresarial, Wi-Fi corporativo (Cisco/OpenWRT) y monitoreo."
    },
    {
      icon: "code",
      title: "Automatización, Low-Code & Dev",
      description:
        "Ecosistemas Power Apps + Power Automate + Office Scripts, Power BI (DAX), Apps Script, Python, C#/.NET, JavaScript (Vue.js, PDF.js/pdf-lib) y consultas API/LDAP."
    },
    {
      icon: "briefcase",
      title: "Liderazgo & Gestión Tecnológica",
      description:
        "Liderazgo comprobado de equipos multidisciplinarios (IEEE Consejo Andino, Rama Estudiantil EPN, RAS & ComSoc), atención ejecutiva VIP, elaboración de Términos de Referencia (TDR) y control de SLAs."
    }
  ]
};
