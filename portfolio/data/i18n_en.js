/**
 * ============================================================================
 * MÓDULO DE TRADUCCIÓN AL INGLÉS (i18n_en.js)
 * ============================================================================
 * Proporciona la versión completa en inglés para detección automática según
 * idioma del navegador y cambio manual directo (ES / EN) en portafolio y CV.
 */

window.PORTFOLIO_DATA_EN = {
  ui: {
    pageTitleSuffix: "IT Portfolio, Cybersecurity & Automation",
    navSubtitle: "Telecom · InfoSec · ITIL v4",
    nav: {
      inicio: "Home",
      proyectos: "Projects",
      hitos: "Milestones",
      experiencia: "Experience",
      formacion: "Education",
      habilidades: "Stack",
      contacto: "Contact"
    },
    navCta: "Contact",
    heroBtnProjects: "Explore Top 5 Projects",
    heroBtnMilestones: "View Milestone Timeline",
    heroBtnExperience: "View Experience",
    privacyNote: "ITIL v4 · Engineering · Production Systems",
    pillarsEyebrow: "Value Proposition",
    pillarsTitle: "What I Bring to Your Organization",
    pillarsSubtitle:
      "A hybrid profile connecting mission-critical operations and VIP support with process automation, security hardening, and network engineering.",
    projectsEyebrow: "Verifiable Case Studies",
    projectsTitle: "Projects & Implementations",
    projectsSubtitle:
      "Filter by domain or search by technology (SNMP, PowerShell, VBScript, Python, FortiGate, Docker, C#). Click any card to inspect the challenge, architecture, and proven outcomes.",
    searchPlaceholder: "Search technology (e.g., Python, SNMP, PowerShell, Docker, C#)...",
    resetFilters: "Reset filters",
    emptyProjects: "No projects matched your search criteria.",
    countSearch: (n, q) => `Showing ${n} project(s) matching "${q}"`,
    countFeatured: (n, total) => `Showing top ${n} high-impact featured milestones (out of ${total} total projects)`,
    countAll: (n) => `Showing full catalog (${n} projects)`,
    countCategory: (n, cat) => `Showing ${n} project(s) in ${cat}`,
    cardValueLabel: "Value & Impact:",
    cardCta: "View architecture & results →",
    milestonesEyebrow: "Career Progression & Projects",
    milestonesTitle: "Career & Milestone Timeline",
    milestonesSubtitle:
      "Verifiable chronological journey linking each career stage, IEEE leadership role, and graduate research with delivered production systems. Click any linked project chip to inspect its architecture.",
    milestoneProjectsLabel: "Key projects:",
    expEyebrow: "Proven Track Record",
    expTitle: "Professional Experience",
    expSubtitle: "Roles held, operational responsibilities, and measurable impact across organizations.",
    credEyebrow: "Credentials & Leadership",
    credTitle: "Education, Certifications & Volunteering",
    credSubtitle:
      "Academic foundation in Telecommunications Engineering & Information Security, official ITIL v4 certification, and proven IEEE leadership.",
    credEduHeading: "🎓 Education & Publication",
    credCertHeading: "🏅 Certifications & Cloud Training",
    credVolHeading: "🤝 Leadership & IEEE Volunteering",
    skillsEyebrow: "Technical Capabilities",
    skillsTitle: "Technology Stack & Competencies",
    skillsSubtitle: "Click any skill tag to filter the projects where it was applied.",
    contactEyebrow: "Direct Contact",
    contactTitle: "Ready to discuss how I can add value to your team?",
    contactText:
      "Open to opportunities in IT Infrastructure, Cybersecurity, Process Automation, IT Service Management (ITIL v4), or NOC/SOC Technical Leadership.",
    copyEmailBtn: "✉️ Copy Email",
    toastCopied: (email) => `Email copied: ${email}`,
    footerNote: "Executive Portfolio · Verifiable production systems with strict data privacy.",
    recruiterCardTitle: "Quick Profile for Recruiters",
    recruiterCopyPitch: "Copy HR Summary",
    pitchCopied: "Executive summary copied for email/LinkedIn/ATS.",
    requestCvBtn: "Request Full CV",
    scheduleBtn: "Schedule Interview",
    recruiterStats: [
      { label: "Location", value: "Quito, Ecuador (On-site / Hybrid / Remote)" },
      { label: "Certification", value: "ITIL 4 Foundation · PeopleCert" },
      { label: "Graduate Degree", value: "M.Sc. in InfoSec (UTN · Thesis Phase)" },
      { label: "Languages", value: "Spanish (Native) · English (B2)" }
    ],
    roleLensTitle: "Filter by Role Fit:",
    roleLensAll: "All Profiles",
    statusFilterAll: "All",
    statusFilterActive: "In Production",
    statusFilterCompleted: "Past Roles",
    ndaBadgeTitle: "Privacy & Verifiability (OpSec / NDA):",
    ndaBadgeText:
      "All cases present architecture, methodology, and measurable outcomes with sanitized diagrams. No IPs, credentials, source code, or confidential data from Banco Pichincha or public institutions are exposed.",
    copyProjectLink: "🔗 Copy Case Link",
    linkCopied: "Direct link to this case study copied.",
    backToTop: "Back to top",
    credentialJumpToast: "This competency is backed by Education, Certifications & Leadership.",
    modalStep1: "The Challenge (How It Was Approached)",
    modalStep2: "Architecture & Implementation (How It Was Built)",
    modalStep3: "Benefits & Proven Outcomes",
    modalDiagramHeading: "Reference Architecture (Sanitized)",
    modalStackHeading: "Technologies & Standards Applied",
    modalPrivacy: "Case Study · Architecture & Measurable Outcomes",
    modalPrev: "← Previous",
    modalNext: "Next →",
    pubLabel: "📄 Paper:",
    thesisPrefix: "🔬 ",
    // CV printable UI labels
    cvToolbarTitle: "Printable Resume / CV (PDF)",
    cvToolbarHint: "Synced from ../portfolio/data/*.js",
    cvIncludePhoto: "Include Photo",
    cvIncludeRefs: "Include References",
    cvModeAts: "ATS Mode (100% Parser-Safe)",
    cvModeExec: "Executive Layout",
    cvPrintBtn: "🖨️ Print / Save PDF",
    cvDownloadDocx: "📄 Download Word (.docx)",
    cvSideSkills: "Core Competencies",
    cvSideCerts: "Certifications & Training",
    cvSideLangs: "Languages",
    cvSideRefs: "References",
    cvMainProfile: "Professional Summary",
    cvMainExp: "Professional Experience",
    cvMainEdu: "Education & Publication",
    cvMainVol: "Leadership & Volunteering",
    cvResearchLabel: "Research:",
    cvPubLabel: "Publication:"
  },

  config: {
    featuredTabLabel: "★ Top 5 Impact",
    defaultHighlightBadge: "Featured Achievement",
    priorityBadgeSuffix: "Priority",
    statusLabels: {
      active: "Active · In Production",
      completed: "Completed · Past Role"
    }
  },

  profile: {
    roleTitle:
      "Telecommunications Engineer | M.Sc. Candidate in Information Security | IT Infrastructure & Automation Administrator (ITIL v4)",
    availabilityBadge:
      "ITIL v4 Certified | M.Sc. Candidate in Information Security | IT Infrastructure, Cybersecurity & Automation",
    location: "Quito, Ecuador · On-Site, Hybrid & Remote",
    heroHeadline:
      "I analyze complex problems, administer critical infrastructure, and build production systems.",
    heroSummary:
      "Telecommunications Engineer (EPN) and Master's candidate in Computing, Major in Information Security (UTN), ITIL v4 certified with +80 hours of AWS and Azure corporate training on Skillsoft Percipio. I currently administer critical IT infrastructure, network security, RMM observability, and internal production systems in the public sector; previously I led VIP banking support (SLA < 1h) and process automation. I pair engineering rigor with AI-assisted development to deliver auditable, secure, sustainable solutions.",
    recruiterPitch:
      "Elvis Alexander Bonilla Cadena — Telecommunications Engineer (EPN) | M.Sc. Candidate in Information Security (UTN) | ITIL v4 (PeopleCert). 4+ years in critical IT infrastructure, cybersecurity, RMM/SNMP observability, Docker+LDAPS, C-level VIP banking support (SLA < 1h), and automation (Python, PowerShell, C#/.NET, Power Platform). AWS & Azure training (+80h, Percipio). Quito, Ecuador (On-site/Hybrid/Remote).",
    targetRoles: [
      {
        id: "infra",
        label: "Infrastructure & Networks",
        summary: "Proxmox, Docker, Linux, Cisco WLC, VLANs, SNMP, RMM, and operational continuity.",
        keywords: "proxmox|docker|linux|cisco|vlan|snmp|rmm|uptime kuma|openwrt|netdisco|poly studio"
      },
      {
        id: "sec",
        label: "Cybersecurity & IAM",
        summary: "SHA-256 hardening, FortiGate QoS/IPS, IPsec/SSL VPNs, AD/LDAPS, Keycloak SSO & PKI.",
        keywords: "hardening|sha-256|forti|qos|ips|vpn|ipsec|ldaps|keycloak|sso|pki|x.509|gpo|kriptos|isolation"
      },
      {
        id: "dev",
        label: "Automation & Dev",
        summary: "Python, C#/.NET, PowerShell, VBScript, JavaScript/Edge Extensions & Power Platform.",
        keywords: "python|c#|powershell|vbscript|javascript|vue|edge|pdf.js|power apps|apps script|foxpro|api"
      },
      {
        id: "gov",
        label: "ITSM & IT Leadership",
        summary: "ITIL v4, executive VIP support (<1h), technical RFPs, ICT contracts, FOSS & ISP SLAs.",
        keywords: "itil|vip|sla|rfp|contract|foss|onlyoffice|isp|audit|paperless|matrix"
      }
    ],
    roleTags: [
      "ICT & Process Analyst",
      "Infrastructure & Network Admin",
      "Cybersecurity & Hardening Executor",
      "Automation & AI-Assisted Development",
      "Technical Lead & ITSM (ITIL v4)"
    ],
    languages: [
      { name: "Spanish", level: "Native" },
      { name: "English", level: "B2 (Professional)" }
    ],
    kpis: [
      {
        value: "4+ Years",
        label: "ICT & Security Track Record",
        detail: "Public sector infrastructure, VIP banking IT, telecom & cybersecurity"
      },
      {
        value: "4.5h → 1h50m",
        label: "Staging & Hardening Efficiency",
        detail: "Native automation with SHA-256 verification (hardening reduced to 5 min)"
      },
      {
        value: "< 1 Hour",
        label: "VIP Critical Support SLA",
        detail: "Executive-level incident management under ITIL v4 standards"
      },
      {
        value: "SNMP · RMM · SSO",
        label: "Systems in Production",
        detail: "SNMP auditing, Tactical RMM, Docker+LDAPS, C#/.NET & Keycloak"
      }
    ],
    pillars: [
      {
        icon: "briefcase",
        title: "ICT Analyst & Strategist",
        description:
          "Translating operational bottlenecks into viable architecture: technical RFPs, vendor SLA auditing, Power BI (DAX) analytics, and team leadership (IEEE)."
      },
      {
        icon: "server",
        title: "Infrastructure & Network Admin",
        description:
          "ITIL v4 operations: Proxmox/Docker virtualization, Active Directory/LDAPS, corporate Linux, centralized RMM, Cisco WLC/VLANs, OpenWRT, and SNMP telemetry."
      },
      {
        icon: "shield",
        title: "Cybersecurity & Hardening Executor",
        description:
          "Workstation hardening (VBScript/Batch/GPO, SHA-256), FortiGate NGFWs (QoS/IPS), IPsec/SSL VPNs, Keycloak SSO (OIDC/PKCE), and ISO 27005 / NIST alignment."
      },
      {
        icon: "code",
        title: "Automation & IT Solutions Development",
        description:
          "Rapid, architecture-sound AI-assisted delivery with engineering rigor: Python, C#/.NET, PowerShell, JavaScript (Vue.js, PDF.js/pdf-lib), LDAPS portals, and Microsoft 365 automation."
      }
    ]
  },

  categories: {
    "Observabilidad & RMM": "Observability & RMM",
    "Infraestructura & Cloud": "Infrastructure & Cloud",
    "Ciberseguridad & IAM": "Cybersecurity & IAM",
    "Desarrollo & Integraciones": "Development & Integrations",
    "Redes & QoS": "Networking & QoS",
    "Estrategia & Gestión TIC": "IT Strategy & Governance"
  },

  projects: {
    "telemetry-impresion-snmp-linux": {
      highlightBadge: "Top #1 · Production",
      period: "2026 · In Production",
      context: "Linux Infrastructure & Networking",
      title: "Autonomous Print Auditing & Telemetry System (SNMP + API + Linux)",
      impactMetric: "Direct SNMP Polling · 1:1 Billing Match",
      businessValue:
        "Eliminated reliance on third-party vendor spreadsheets to audit print billing by polling physical printer odometers directly over the network and freezing monthly snapshots.",
      shortSummary:
        "Production web platform on Rocky Linux combining print-server APIs (PaperCut MF) with direct hardware odometer polling via SNMP (UDP/161).",
      challenge:
        "Monthly print billing verification depended on delayed vendor reports and lacked an autonomous real-time record of physical prints, scans, and copier clicks.",
      approach: [
        "Integrated directly with corporate print-server APIs for real-time usage telemetry.",
        "Built an autonomous SNMP (UDP/161) polling module reading physical multifunction printer odometers and locking monthly official snapshots.",
        "Deployed in production on Rocky Linux alongside Find-Me Printing privacy queues and mobile IPP support."
      ],
      outcomes: [
        "Full institutional autonomy to reconcile vendor invoices 1:1.",
        "Real-time visibility per user/department and confidential print release."
      ]
    },
    "ecosistema-rmm-edid-remediacion": {
      highlightBadge: "Top #2 · Governance",
      period: "2026 · In Production",
      context: "Centralized Endpoint Management",
      title: "Enterprise RMM, Binary EDID Auditing & Forensic Fleet Remediation",
      impactMetric: "Centralized Control · EDID & RAM Audit",
      businessValue:
        "Centralized unattended endpoint support, replaced manual asset counts with exact hardware/monitor extraction, and resolved critical memory exhaustion across workstations.",
      shortSummary:
        "GPO-deployed Tactical RMM, PowerShell binary EDID monitor parser, and remote forensic remediation of virtual memory, Kernel Pool, and OEM bloatware.",
      challenge:
        "Lack of centralized fleet visibility, slow manual hardware/monitor inventories, and severe endpoint slowdowns caused by memory exhaustion and background OEM telemetry.",
      approach: [
        "Deployed Tactical RMM secured with 2FA/TOTP and RBAC, pushed unattended via Active Directory GPO.",
        "Created PowerShell WMI/CIM scripts decoding binary EDID blocks to extract exact manufacturer, model, and serial numbers of dual monitors and components.",
        "Executed remote forensic audits of pagefiles, Kernel Non-Paged Pool, and OEM telemetry removal while preserving remote support agents."
      ],
      outcomes: [
        "Accurate, automated hardware and monitor inventory replacing manual spreadsheets.",
        "Verified recovery of free RAM and system stability across critical workstations via CSV audit."
      ]
    },
    "suite-colaborativa-onpremise": {
      highlightBadge: "Top #3 · Private Cloud",
      period: "2026 · In Production",
      context: "Containers & Virtualization",
      title: "On-Premise Private Collaboration Suite on Docker + LDAPS",
      impactMetric: "100% Data Sovereignty · Multi-Tier Stack",
      businessValue:
        "Delivered modern collaboration tools (calendars, Kanban boards, tasks) on internal servers without external cloud subscriptions or duplicate user credentials.",
      shortSummary:
        "Modular Docker Compose stack (Nextcloud Hub, PostgreSQL 16, Redis, Nginx) running on Proxmox VE and integrated via LDAPS with Active Directory.",
      challenge:
        "Providing modern team collaboration under strict internal data custody while maintaining single corporate directory authentication and fast response.",
      approach: [
        "Provisioned optimized KVM/Proxmox virtual machines with QEMU guest agent and segmented networking.",
        "Orchestrated multi-layer Docker Compose stack: collaboration app, PostgreSQL 16, Redis memory cache, and Nginx reverse proxy.",
        "Connected native LDAPS authentication against Active Directory and configured SMTP notifications."
      ],
      outcomes: [
        "Complete data sovereignty using existing corporate directory credentials.",
        "Phase-documented, reproducible architecture with automated backups."
      ]
    },
    "banco-hardening-staging-vbscript": {
      highlightBadge: "Top #4 · Cybersecurity",
      period: "Nov 2023 — May 2026",
      context: "Past Role · Banking (SoftwareOne)",
      title: "Native Hardening Suite, SHA-256 Integrity & HTML Audit Reports",
      impactMetric: "4.5h → 1h 50m per Device · 5-min Hardening",
      businessValue:
        "Cut corporate workstation preparation time by more than half under strict banking GPOs, generating auditable compliance evidence without third-party tools.",
      shortSummary:
        "Built a zero-dependency VBScript/Batch automation suite that enforced banking security baselines, verified SHA-256 hashes (certutil), and compiled HTML audit reports.",
      challenge:
        "Banking GPOs strictly blocked PowerShell (.ps1) and unsigned executables on end-user machines, while manual workstation staging took 4.5 hours per unit.",
      approach: [
        "Developed modular scripts on native Windows engines (VBScript/WSH and Batch/CMD) with zero external dependencies.",
        "Automated security registry keys, inactivity lock, USB restrictions, local Administrators group auditing, and EDR/VPN/BitLocker checks.",
        "Integrated certutil SHA-256 hash validation and automated generation of self-contained HTML reports (PASS/FAIL indicators)."
      ],
      outcomes: [
        "Reduced total workstation staging time from 4.5 hours to 1 hour 50 minutes (hardening phase in 5 minutes).",
        "Delivered standardized, auditable compliance evidence for every deployed endpoint."
      ]
    },
    "portal-autogestion-ad": {
      highlightBadge: "Secure Self-Service",
      period: "2026 · In Production",
      context: "Corporate Identity",
      title: "Corporate Identity Self-Service Web Portal (AD / LDAPS)",
      impactMetric: "Direct Encrypted LDAPS (636)",
      businessValue:
        "Relieved L1 service desk bottlenecks by empowering staff to securely update passwords, phone extensions, and profile photos directly against Active Directory.",
      shortSummary:
        "Internal web application connected via encrypted LDAPS to the corporate directory for secure credential and profile self-management.",
      challenge:
        "Help desk queues accumulated repetitive requests for password resets, phone extension updates, and corporate directory profile pictures.",
      approach: [
        "Developed a lightweight intranet web portal designed for frictionless employee self-service.",
        "Integrated directly over encrypted LDAPS (port 636) with the corporate domain controller.",
        "Enforced authenticated user validation and domain password complexity rules."
      ],
      outcomes: [
        "Reduced routine L1 support workload without exposing administrative tools.",
        "Kept corporate directory contact profiles continuously up to date."
      ]
    },
    "optimizacion-qos-forense-firewall": {
      highlightBadge: "Top #5 · Perimeter",
      period: "2026 · In Production",
      context: "Networking & NGFW Firewall",
      title: "NGFW Traffic Shaping (QoS) & Forensic Traffic Mitigation",
      impactMetric: "WAN Stability & VIP Hardening",
      businessValue:
        "Eliminated peak-hour WAN saturation by removing anomalous public VIP traffic and enforcing strict per-IP/session bandwidth limits.",
      shortSummary:
        "Deep CLI diagnostics (packet sniffing, FortiView, NAT/VIPs), IPS hardening, and per-session Traffic Shaping re-engineering on perimeter NGFW.",
      challenge:
        "Recurring WAN saturation caused by anomalous hits on published Virtual IPs (VIPs) and single endpoints bypassing bandwidth caps via multiple concurrent sessions.",
      approach: [
        "Performed CLI forensic inspection of active session tables, NAT flows, and selective packet captures.",
        "Audited VIP objects, closed unnecessary exposed ports, and tightened IPS and Application Control profiles.",
        "Re-engineered Traffic Shaping profiles per IP and policy to enforce fair bandwidth allocation."
      ],
      outcomes: [
        "Stabilized critical services and video conferencing during peak hours.",
        "Delivered executive technical documentation supporting perimeter controls."
      ]
    },
    "herramienta-nativa-netdisco-csharp": {
      highlightBadge: "Native C# Tooling",
      period: "2026 · In Production",
      context: "Network Diagnostics",
      title: "Portable Native Network Tracer Tool in C# / .NET + Netdisco",
      impactMetric: "Single Binary · Zero Dependencies",
      businessValue:
        "Accelerated on-site network troubleshooting by unifying scattered scripts into a portable binary that locates switch ports and active logged-on users in seconds.",
      shortSummary:
        "Re-engineered heterogeneous scripts (.bat, .ps1, .py) into a compiled native C#/.NET executable integrated with Netdisco L2/L3 topology.",
      challenge:
        "Support engineers relied on separate scripts that were cumbersome to run across endpoints when tracing which switch port and user corresponded to an IP.",
      approach: [
        "Consolidated all legacy script logic into a single compiled C# / .NET native application.",
        "Integrated Netdisco API lookups resolving IP → MAC → Switch → Physical Port.",
        "Added remote discovery of the currently logged-on Windows domain user."
      ],
      outcomes: [
        "Self-contained portable folder running natively on Windows without Python or external runtimes.",
        "Faster physical and logical port diagnostics for the entire IT support team."
      ]
    },
    "banco-mapeador-firmas-edge": {
      highlightBadge: "Client-Side Security",
      period: "2024 — May 2026",
      context: "Past Role · Banking (SoftwareOne)",
      title: "Native Microsoft Edge Extension: Client-Side PDF Signature Mapper",
      impactMetric: "100% Local Memory · Zero Data Exposure",
      businessValue:
        "Prevented confidential banking templates from being uploaded to external web tools by computing exact signature coordinates (X, Y) locally inside the browser.",
      shortSummary:
        "Built a Chromium Manifest V3 extension for Microsoft Edge in ES6+ JavaScript integrating PDF.js and pdf-lib with 100% client-side execution.",
      challenge:
        "Determining exact coordinates for automated digital signatures on official banking PDF forms without risking document exposure on third-party web utilities.",
      approach: [
        "Developed a native Microsoft Edge extension (Manifest V3) using ES6+ JavaScript, HTML5, and CSS3.",
        "Bundled PDF.js (interactive canvas rendering) and pdf-lib (layer manipulation) locally.",
        "Ensured 100% in-memory browser processing with zero telemetry or external network calls."
      ],
      outcomes: [
        "Eliminated document leakage risks toward external web services.",
        "Provided pinpoint coordinate accuracy for automated PDF generation pipelines."
      ]
    },
    "sso-keycloak-vuejs": {
      highlightBadge: "IAM / SSO Architecture",
      period: "2026 · Implemented",
      context: "Digital Identity",
      title: "Centralized Single Sign-On (SSO) Architecture with Keycloak & Vue.js",
      impactMetric: "OIDC / OAuth 2.0 + PKCE",
      businessValue:
        "Standardized secure Single Sign-On across web applications under modern protocols, decoupling identity and RBAC from application business logic.",
      shortSummary:
        "Deployed Keycloak as a centralized Identity Provider (IdP) integrated with reactive Vue.js frontends using Authorization Code Flow + PKCE.",
      challenge:
        "Replacing fragmented, standalone login mechanisms in internal apps with federated, standards-compliant identity management.",
      approach: [
        "Configured containerized Keycloak realms, OIDC clients, role mappings, and JWT token lifetimes.",
        "Integrated Vue.js frontends using OIDC Authorization Code Flow with PKCE and secure token refresh."
      ],
      outcomes: [
        "Unified Single Sign-On experience with granular role-based access control.",
        "Clean architectural separation between authentication security and app features."
      ]
    },
    "banco-cero-papel-bi": {
      highlightBadge: "Digital Transformation",
      period: "Nov 2023 — May 2026",
      context: "Past Role · Banking (SoftwareOne)",
      title: "\"Paperless\" Digitization & Power BI / Office Scripts Analytics",
      impactMetric: "3,841 Digital Pages · Zero Extra Licensing",
      businessValue:
        "Replaced paper asset forms with auditable digital workflows using existing Microsoft 365 licenses and delivered executive visibility over VIP SLAs and sustainability.",
      shortSummary:
        "Built a Microsoft 365 Canvas Power Apps + indexed SharePoint + Power Automate solution paired with Power BI (DAX) dashboards and TypeScript Office Scripts.",
      challenge:
        "Hardware handover forms relied on printed paper without real-time tracking, while cross-referencing large historical ticket exports caused reporting bottlenecks.",
      approach: [
        "Built a Canvas Power App with Pen Input backed by indexed SharePoint lists (>2,000 items without Dataverse or Premium connectors).",
        "Orchestrated Power Automate flows converting HTML/Word templates to locked PDFs with Scope Try-Catch error handling.",
        "Created Power BI semantic models (DAX: YTD, DATEADD, RANKX) and TypeScript Office Scripts automating Excel Online data cleansing."
      ],
      outcomes: [
        "Generated 3,841 digital pages and avoided 7,682 printouts (as of Apr 2026) at zero additional licensing cost.",
        "Automated VIP SLA (< 1h) tracking and CO₂ environmental impact reporting."
      ]
    },
    "gestion-logistica-conductores-cocina": {
      highlightBadge: "Operations Digitization",
      period: "2026 · In Production",
      context: "Internal Process Automation",
      title: "Logistics, Vehicle Fleet & Internal Service Request Platform",
      impactMetric: "State Machine + Automated Email Alerts",
      businessValue:
        "Digitized fleet dispatch (drivers) and internal catering/service requests, eliminating paper memos, scheduling overlaps, and lack of historical traceability.",
      shortSummary:
        "Modular Google Apps Script web apps featuring role-based views, an auditable status workflow, and automated email notifications.",
      challenge:
        "Transport and internal service requests were coordinated via phone calls and paper forms, causing scheduling clashes and zero historical traceability.",
      approach: [
        "Built responsive web interfaces tailored to requesters, coordinators, and field staff (drivers/kitchen operations).",
        "Implemented an auditable state workflow (Requested → Approved → Assigned → In Progress → Completed) replicated cleanly for internal request queues.",
        "Automated email confirmations with route, schedule, and assignment details."
      ],
      outcomes: [
        "Full historical traceability per dispatched request and elimination of paper workflows.",
        "Transparent, timely allocation of vehicles and operational resources."
      ]
    },
    "accesos-wifi-temporales-aislamiento": {
      highlightBadge: "Wi-Fi & L2/L3 Security",
      period: "2026 · In Production",
      context: "Corporate Wireless Networks",
      title: "Temporary Wi-Fi Access Portal & Guest Isolation (Cisco WLC)",
      impactMetric: "VLAN/ACL Isolation · Self-Service",
      businessValue:
        "Eliminated corporate LAN exposure from the guest captive portal and automated time-bound visitor credential issuance.",
      shortSummary:
        "Apps Script web portal for expiring guest accounts backed by 802.1Q VLAN segmentation, ACLs, and RF tuning on Cisco WLC.",
      challenge:
        "Manual temporary Wi-Fi account creation delayed events and left stale accounts active, while visitor Wi-Fi required strict isolation from internal servers.",
      approach: [
        "Audited Cisco WLC wireless controller, tuned 2.4/5 GHz RF channels/power, and enforced strict VLAN/ACL guest isolation.",
        "Built a responsive web portal generating temporary credentials with automatic expiration and audit logs."
      ],
      outcomes: [
        "100% network isolation preventing guest traffic from reaching internal resources.",
        "Fast self-service provisioning with automatic credential expiry."
      ]
    },
    "sensores-wifi-auditoria-isp": {
      highlightBadge: "Telemetry & SLA",
      period: "2026 · In Production",
      context: "Active Monitoring & ISP Audit",
      title: "Distributed Linux Wi-Fi Sensors & Forensic ISP SLA Auditing",
      impactMetric: "24/7 Chronological Evidence",
      businessValue:
        "Detected per-floor wireless degradation before user complaints and delivered objective timestamped outage logs to enforce ISP service-level penalties.",
      shortSummary:
        "Lightweight Linux client sensors running synthetic RF/iPerf3 checks per floor plus continuous multi-target ISP outage probing with HTML reports.",
      challenge:
        "Hard-to-reproduce intermittent wireless drops and lack of objective outage evidence when ISPs blamed internal LANs.",
      approach: [
        "Deployed Linux sensor nodes measuring RSSI/SNR, latency, DNS, and iPerf3 throughput plus critical AP availability checks.",
        "Built concurrent ICMP/DNS probing scripts generating timestamped HTML/CSV executive availability reports."
      ],
      outcomes: [
        "Objective historical visibility of wireless performance and WAN failover.",
        "Verifiable technical evidence for ISP SLA governance and penalties."
      ]
    },
    "virtualizacion-proxmox-uptime-gitea": {
      highlightBadge: "Infra & DevOps",
      period: "2026 · In Production",
      context: "Virtualization & Observability",
      title: "Proxmox VE Virtualization, Uptime Kuma Monitoring & Internal Gitea",
      impactMetric: "Live Alerts · Code Custody",
      businessValue:
        "Guaranteed service continuity through planned hypervisor upgrades, early outage/SSL alerts, and private in-house custody of institutional source code.",
      shortSummary:
        "Controlled Proxmox VE major version upgrade, 24/7 Docker monitoring (Uptime Kuma), and AD-integrated self-hosted Gitea server.",
      challenge:
        "Upgrading virtualization hosts without downtime, receiving instant alerts for internal outages or expiring SSL certs, and centralizing scattered source code.",
      approach: [
        "Planned and executed staged Proxmox VE major upgrades (KVM/LXC) with verified backups and rollback plans.",
        "Deployed Dockerized Uptime Kuma monitoring HTTP/HTTPS, DNS, ports, and SSL expiration.",
        "Configured self-hosted Gitea integrated with Active Directory authentication."
      ],
      outcomes: [
        "Immediate alerting for internal service interruptions and SSL renewals.",
        "Version traceability and internal sovereignty over apps, scripts, and technical docs."
      ]
    },
    "matriz-eventos-presentacion-pdf": {
      highlightBadge: "Automated Reporting",
      period: "2026 · In Production",
      context: "Apps Script & Presentations",
      title: "Event Matrix System & Executive Paginated PDF Exporter",
      impactMetric: "One-Click Executive Slides",
      businessValue:
        "Automated planning matrix consolidation and instant conversion into paginated executive presentation slides ready for PDF export.",
      shortSummary:
        "Code audit, bug-fixing, and UI enhancement of a Google Apps Script platform adding paginated slide view and direct Ctrl+P / PDF export.",
      challenge:
        "Operational event matrices required repetitive manual formatting every time leadership needed an executive slide deck.",
      approach: [
        "Audited .gs, .html, and .json modules to fix logic bugs and optimize data queries.",
        "Built a paginated presentation layout with automatic page breaks, Export PDF button, and native Ctrl+P print support."
      ],
      outcomes: [
        "Instant conversion of operational records into presentation-ready executive PDFs.",
        "Eliminated manual formatting errors and improved app reliability."
      ]
    },
    "vpn-ipsec-teletrabajo-prelogon": {
      highlightBadge: "Encrypted Connectivity",
      period: "2026 · In Production",
      context: "Network Security & Remote Access",
      title: "IPsec IKEv2 Site-to-Site VPNs & Pre-Logon Remote Access",
      impactMetric: "AES-256 Encryption · Remote AD",
      businessValue:
        "Enabled encrypted inter-institutional data exchange and allowed remote laptops to validate Windows domain credentials and GPOs prior to OS login.",
      shortSummary:
        "Designed IKEv2 IPsec tunnels with 1:1 NAT mappings and packaged SSL VPN clients with Pre-Logon service authenticated via LDAPS.",
      challenge:
        "Connecting shared external services without public port exposure and solving domain credential sync for off-site teleworkers.",
      approach: [
        "Negotiated AES-256 IKEv2 IPsec tunnels (DH Group 14/19, SHA-256) with strict Phase-2 selectors and least-privilege policies.",
        "Configured FortiClient Pre-Logon tunnels, secure Split-Tunneling, and LDAPS authentication against Active Directory."
      ],
      outcomes: [
        "Secure inter-institutional interoperability with zero public exposure.",
        "Seamless remote domain sign-on keeping GPOs and passwords synchronized."
      ]
    },
    "linux-ad-higiene-ldaps": {
      highlightBadge: "Cross-Platform & AD",
      period: "2026 · In Production",
      context: "Endpoint Standardization",
      title: "Linux Domain Join to Active Directory & Automated LDAPS Hygiene",
      impactMetric: "Hardware Reuse + AD Auditing",
      businessValue:
        "Extended legacy PC lifespan using corporate Linux joined to Active Directory and enforced automated quarantine of disabled user accounts.",
      shortSummary:
        "Light distro benchmarking, Linux Mint AD integration (SSSD/Kerberos/Realmd), and safe LDAPS read-check script moving disabled accounts.",
      challenge:
        "Low-spec PCs struggled under heavy OS loads, Linux machines ran isolated with local accounts, and disabled AD users lingered in active OUs.",
      approach: [
        "Joined Linux Mint workstations to AD via SSSD, Kerberos, Realmd, mkhomedir, and AD-group sudoers delegation.",
        "Developed safe LDAPS audit scripts (read-only verification mode) transferring disabled accounts to quarantine OUs."
      ],
      outcomes: [
        "Unified corporate login credentials across both Windows and Linux endpoints.",
        "Clean, audit-ready Active Directory structure."
      ]
    },
    "gpo-hardening-comunicacion-cache": {
      highlightBadge: "Hardening & GPO",
      period: "2026 · In Production",
      context: "Group Policy & SYSVOL",
      title: "GPO Inactivity Hardening & Local-Cache Dynamic Visual Deployment",
      impactMetric: "Physical Control + Zero Network Load",
      businessValue:
        "Closed unattended-workstation exposure via 2-minute auto-lock GPOs and delivered corporate visual campaigns via local cache without saturating file shares.",
      shortSummary:
        "Auto-lock Group Policies plus a SYSVOL PowerShell engine using verified local caching and resolution-aware visual centering.",
      challenge:
        "Unattended unlocked PCs posed data exposure risks, and fleet-wide visual asset distribution risked saturating central file shares.",
      approach: [
        "Enforced GPO screen lock after 120 seconds of inactivity and USB storage restrictions.",
        "Built a SYSVOL PowerShell script downloading assets to a verified local cache, adjusting layout per screen resolution, and tracking state."
      ],
      outcomes: [
        "Physical workstation security compliance across the organization.",
        "Consistent visual deployment across endpoints with zero redundant network traffic."
      ]
    },
    "pki-interna-certificados-digitales": {
      highlightBadge: "Cryptography & TLS",
      period: "2026 · Implemented",
      context: "Public Key Infrastructure",
      title: "Internal Certificate Authority (PKI) & Local SSL/TLS Encryption",
      impactMetric: "Warning-Free Internal HTTPS",
      businessValue:
        "Eliminated browser security warnings across internal web portals and standardized multi-domain SAN certificates and digital signature support.",
      shortSummary:
        "Internal Root CA setup with OpenSSL, X.509 SAN certificate issuance, and trusted root deployment across corporate browsers and endpoints.",
      challenge:
        "Internal intranet web apps triggered untrusted connection warnings and needed valid TLS certificates for HTTPS operation.",
      approach: [
        "Created an internal Root CA, private keys, and CSRs issuing Subject Alternative Name (SAN) certificates.",
        "Distributed the root certificate to corporate trust stores and supported PKCS#12 (.p12) signing containers."
      ],
      outcomes: [
        "Fully encrypted internal HTTPS traffic without browser trust errors.",
        "Reliable technical support for electronic signature workflows."
      ]
    },
    "reingenieria-sistemas-legados-foxpro": {
      highlightBadge: "Reverse Engineering",
      period: "2026 · Documented",
      context: "Software Modernization",
      title: "Legacy System Reverse Engineering & Modernization (Visual FoxPro)",
      impactMetric: "Business Logic & SQL Schema Recovery",
      businessValue:
        "Rescued undocumented business rules and data schemas from obsolete Visual FoxPro modules, establishing a safe roadmap for web/SQL migration.",
      shortSummary:
        "Forensic analysis of legacy Visual FoxPro source code (.DBF/.PRG/.SCX), relation mapping, and modern SQL relational architecture specification.",
      challenge:
        "Critical legacy modules lacked technical documentation and faced rising risks of data corruption and platform obsolescence.",
      approach: [
        "Inspected legacy source code, forms, and relational table structures (.DBF/.CDX).",
        "Documented implicit business rules and designed the target SQL entity-relationship model and web migration specs."
      ],
      outcomes: [
        "Full preservation of institutional business logic without disrupting live operations.",
        "Clear engineering blueprint for building the modernized replacement."
      ]
    },
    "estrategia-foss-contratacion-tic": {
      highlightBadge: "IT Governance & Contracts",
      period: "2026 · Ongoing Management",
      context: "Planning & Public Procurement",
      title: "Open-Source Strategy (FOSS), Technical RFPs & ICT Contract Governance",
      impactMetric: "SLA Control · 4 Critical Contracts",
      businessValue:
        "Structured the phased open-source transition (ONLYOFFICE/RustDesk) and technically administered procurement, SLAs, and delivery acceptance across critical IT contracts.",
      shortSummary:
        "FOSS technical/economic feasibility studies, technical RFPs, market research, budget amendments, and ICT purchase-order administration.",
      challenge:
        "Optimizing budgets against rising proprietary licensing costs while ensuring legally sound technical specs and vendor SLA compliance.",
      approach: [
        "Evaluated open-source suites (ONLYOFFICE, self-hosted RustDesk, FOSS tools), peripheral compatibility, and user adoption manuals.",
        "Authored technical RFPs, market studies, BI cloud-risk assessments (On-Premises Gateway), and administered Internet, Antivirus, Power BI, and Workspace contracts."
      ],
      outcomes: [
        "Actionable roadmap to reduce recurring commercial licensing expenses.",
        "Rigorous SLA verification, training validation, and technical acceptance."
      ]
    },
    "homelab-hibrido-multisede": {
      highlightBadge: "R&D & Lab",
      period: "2026 · Ongoing",
      context: "Hybrid Architecture & InfoSec",
      title: "Multi-Site Hybrid Lab (Homelab) with WireGuard, Proxmox & Docker",
      impactMetric: "Zero-Risk Pre-Prod Validation",
      businessValue:
        "Enabled safe pre-production testing of hypervisor major upgrades, container stacks, and defensive cybersecurity scenarios prior to production rollout.",
      shortSummary:
        "Geographically distributed home lab interconnected via encrypted WireGuard tunnels combining virtualization, NAS storage, and Docker microservices.",
      challenge:
        "Maintaining a high-fidelity testbed to validate critical infrastructure changes and document procedures without endangering live systems.",
      approach: [
        "Established encrypted point-to-point WireGuard VPN tunnels between distributed physical nodes.",
        "Deployed Proxmox VE nodes, NAS/NFS storage, Docker stacks, and version-controlled technical documentation."
      ],
      outcomes: [
        "Near-zero deployment surprises thanks to prior rollback and contingency rehearsal.",
        "Continuous hands-on research and benchmarking environment."
      ]
    },
    "wayru-inventario-openwrt": {
      highlightBadge: "Telecom & OpenWRT",
      period: "Feb 2023 — Jul 2023",
      context: "Past Role · Wayru",
      title: "Fiber Deployment Asset Inventory & OpenWRT Firmware Research",
      impactMetric: "Field Traceability & Open Firmware",
      businessValue:
        "Provided structured tracking of field telecom assets during fiber rollouts and explored on-device data mining capabilities over OpenWRT access points.",
      shortSummary:
        "Built a custom asset inventory system for fiber-optic deployments and researched OpenWRT firmware extensions for wireless data mining.",
      challenge:
        "Maintaining accurate asset traceability during field fiber deployments and evaluating data-collection features directly on open-source AP firmware.",
      approach: [
        "Designed and implemented an asset inventory tool tailored to fiber rollout operations.",
        "Researched and tested OpenWRT firmware on Access Points to enable data mining capabilities."
      ],
      outcomes: [
        "Structured field asset control across telecom deployment operations.",
        "Validated technical foundation for OpenWRT-based wireless telemetry."
      ]
    },
    "kriptos-assessments-python-mongodb": {
      highlightBadge: "Python & NoSQL",
      period: "Aug 2022 — Jan 2023",
      context: "Past Role · Kriptos",
      title: "Cybersecurity Assessment Automation with Python & MongoDB",
      impactMetric: "Customer Operations · NoSQL",
      businessValue:
        "Accelerated delivery of client data-classification reports by replacing manual spreadsheet consolidation with automated Python workflows.",
      shortSummary:
        "Automated information-classification Assessments using Python scripts (Google Colab) and generated operational reports from NoSQL MongoDB databases.",
      challenge:
        "Manually consolidating data-classification assessment results stored in NoSQL structures consumed repetitive operational time.",
      approach: [
        "Wrote Python scripts in Google Colab to automate processing of classification Assessments.",
        "Queried and structured MongoDB datasets to produce operational Customer Operations reports."
      ],
      outcomes: [
        "Faster, consistent analytical reporting for security customers.",
        "Hands-on experience with data classification workflows and NoSQL systems."
      ]
    },
    "banco-diagnostico-salas-vip-poly": {
      highlightBadge: "VIP Continuity",
      period: "Mar 2025 — May 2026",
      context: "Past Role · Banking (SoftwareOne)",
      title: "Automated Diagnostics for Executive VIP Rooms (Poly Studio)",
      impactMetric: "Executive Support · SLA < 1h",
      businessValue:
        "Reduced pre-meeting troubleshooting time for C-level boardrooms by standardizing network, port, and codec pairing checks.",
      shortSummary:
        "Standardized lightweight network diagnostics, Teams Rooms/Zoom port checks, and pairing guides for Poly Studio X50/X52 codecs and TC8/TC10 touch panels.",
      challenge:
        "Guaranteeing immediate readiness in executive boardrooms before critical C-level meetings.",
      approach: [
        "Implemented rapid ICMP/TCP reachability checks toward Poly Studio X50/X52 codecs and TC8/TC10 controllers.",
        "Validated conferencing ports, internal DNS resolution, USB/HDMI peripherals, and approved firmware versions."
      ],
      outcomes: [
        "Agile preventive checks sustaining < 1 hour VIP support SLAs.",
        "Standardized operational playbooks for executive meeting spaces."
      ]
    }
  },

  experience: {
    "exp-vpr": {
      period: "Jun 2026 — Present",
      role: "ICT Infrastructure & Systems Analyst",
      organization: "Vice Presidency of the Republic of Ecuador",
      location: "Quito, Ecuador · On-Site",
      summary:
        "I manage end-to-end operations, modernization, and security for critical IT infrastructure, corporate networks, virtualization, endpoint observability, internal production systems, and ICT contracts.",
      highlights: [
        "Implemented and administer an Autonomous Print Auditing System in production on Rocky Linux, integrating PaperCut MF APIs with direct physical odometer polling via SNMP (UDP/161) and locked monthly billing snapshots.",
        "Deployed enterprise Tactical RMM via GPO, automated binary EDID hardware/monitor inventory in PowerShell, and execute remote forensic memory and performance remediation.",
        "Implemented an on-premise private collaboration suite (Nextcloud Hub, PostgreSQL 16, Redis, Nginx on Docker) integrated via LDAPS, and built an internal Active Directory self-service portal.",
        "Developed a zero-dependency portable C#/.NET network tracer connected to Netdisco (switch port & active user lookup), and tuned NGFW Traffic Shaping/QoS policies with forensic traffic analysis.",
        "Administer critical ICT contracts (Internet connectivity, Endpoint Security/Antivirus, Power BI, and Google Workspace), author technical RFPs, market studies, and open-source (FOSS) feasibility analyses."
      ]
    },
    "exp-softwareone": {
      period: "Nov 2023 — May 2026 (Completed)",
      role: "IT Support Analyst (VIP & Executive Management) / On-Site Support Analyst (SES)",
      organization: "SoftwareOne (Banco Pichincha Account)",
      location: "Quito, Ecuador · On-Site",
      summary:
        "Served in a hybrid role delivering critical C-level VIP support (Mar 2025 – May 2026) and on-site ITIL v4 operations, leading security automation, BI, and digital transformation initiatives at zero extra licensing cost.",
      highlights: [
        "VIP Critical Support: Provided direct technical support to C-level executives maintaining resolution SLAs under 1 hour under ITIL v4 standards.",
        "Hardening & Staging Automation: Built native VBScript/Batch/certutil SHA-256 scripts with auditable HTML reports, reducing workstation staging from 4.5 hours to 1h 50m (5-minute hardening).",
        "Client-Side Browser Security: Developed a native Microsoft Edge extension (JavaScript, PDF.js, pdf-lib) to map signature coordinates 100% locally without exposing bank documents.",
        "\"Paperless\" Digitization & BI: Implemented Power Apps + SharePoint + Power Automate workflows (3,841 digital pages / 7,682 printouts avoided as of Apr 2026), Power BI (DAX) dashboards, and TypeScript Office Scripts.",
        "Executive Boardrooms: Standardized network and pairing diagnostics for Poly Studio X50/X52 and Poly TC8/TC10 video conferencing systems."
      ]
    },
    "exp-wayru": {
      period: "Feb 2023 — Jul 2023 (Completed)",
      role: "Dev / Telecom Jr. Engineer & Telecommunications Intern",
      organization: "Wayru",
      location: "Quito, Ecuador · On-Site / Hybrid",
      summary:
        "Executed telecommunications engineering operations (Jun – Jul 2023 as Dev/Telecom Jr. Engineer) and engineering internship projects (Feb – May 2023) in fiber rollouts and wireless firmware.",
      highlights: [
        "Built a custom asset inventory system to track hardware during fiber-optic deployments.",
        "Researched OpenWRT firmware on Access Points, implementing data mining capabilities and supporting IT operations."
      ]
    },
    "exp-kriptos": {
      period: "Aug 2022 — Jan 2023 (Completed)",
      role: "Customer Operations Intern",
      organization: "Kriptos",
      location: "Remote",
      summary:
        "Supported customer operations and analytical automation for enterprise data-classification workflows in a cybersecurity environment.",
      highlights: [
        "Automated data-classification Assessments using Python scripts in Google Colab.",
        "Queried and managed NoSQL databases (MongoDB) to generate operational reports."
      ]
    },
    "exp-emelnorte": {
      period: "Mar 2022 — Apr 2022 (Completed)",
      role: "SCADA Department Intern",
      organization: "EMELNORTE",
      location: "Ibarra, Ecuador · On-Site",
      summary:
        "Completed pre-professional internship in the Supervisory Control and Data Acquisition (SCADA) department.",
      highlights: [
        "Supported operational telemetry and electrical supervision tasks within the SCADA environment."
      ]
    }
  },

  milestones: [
    {
      year: "Jun 2026 — Present",
      period: "Current",
      type: "Current Role · Production",
      title: "ICT Analyst — Infrastructure, Cybersecurity & Custom Production Systems",
      subtitle: "Vice Presidency of the Republic of Ecuador",
      impact: "Technical autonomy: SNMP auditing, RMM/EDID, Docker+LDAPS cloud, C#/.NET & QoS",
      description:
        "I lead production infrastructure and internal tooling: Rocky Linux SNMP/API print auditing, GPO RMM with binary EDID inventory, forensic endpoint remediation, Docker+LDAPS private cloud, AD self-service portal, C#/.NET tracer, and ICT contract governance.",
      linkedProjectLabels: {
        "telemetry-impresion-snmp-linux": "SNMP Auditing + Linux",
        "ecosistema-rmm-edid-remediacion": "RMM + EDID + Forensics",
        "suite-colaborativa-onpremise": "Docker + LDAPS Suite",
        "portal-autogestion-ad": "AD Self-Service Portal",
        "herramienta-nativa-netdisco-csharp": "C#/.NET Net Tracer"
      }
    },
    {
      year: "2025 — 2026",
      period: "Graduation Phase",
      type: "Graduate Degree & Research",
      title: "Master's in Computing, Major in Information Security",
      subtitle: "Universidad Técnica del Norte (UTN)",
      impact: "Graduate cybersecurity thesis nearing completion & publication",
      description:
        "Graduate specialization in risk evaluation & management, network security, and IT legislation. Currently finalizing the applied cybersecurity thesis project under editorial embargo prior to publication."
    },
    {
      year: "Nov 2023 — May 2026",
      period: "Completed Stage",
      type: "Past Experience · Banking",
      title: "VIP Critical Support (C-Level) & Banking Automation",
      subtitle: "SoftwareOne — Banco Pichincha Account · ITIL v4 Certified (Dec 2023)",
      impact: "SLA < 1h · Hardening 4.5h → 1h50m (SHA-256) · Client-Side Edge Extension",
      description:
        "I delivered C-level VIP support (Mar 2025 – May 2026). I automated banking staging/hardening under restrictive GPOs, built a local Edge extension for PDF signature mapping (PDF.js/pdf-lib), and deployed Power Platform + BI solutions at zero extra cost.",
      linkedProjectLabels: {
        "banco-hardening-staging-vbscript": "SHA-256 Hardening",
        "banco-mapeador-firmas-edge": "Edge PDF Extension",
        "banco-cero-papel-bi": "Paperless & Power BI",
        "banco-diagnostico-salas-vip-poly": "Poly Executive Rooms"
      }
    },
    {
      year: "2022 — Jul 2023",
      period: "Completed Stage",
      type: "Telecom, Data & Leadership",
      title: "Wayru (OpenWRT/Fiber) · Kriptos (Python/MongoDB) · IEEE Andean Council",
      subtitle: "Jr. Engineering Roles, SCADA Intern (EMELNORTE) & IEEE Executive Leadership",
      impact: "Bridged regional IEEE leadership into hands-on telecom & security engineering",
      description:
        "Built fiber asset inventory and researched OpenWRT data mining (Wayru), automated Python/MongoDB assessments (Kriptos), interned in SCADA (EMELNORTE), and served as IEEE EPN Student Branch Chair (2022) and Co-WebMaster of IEEE Andean Council (2023).",
      linkedProjectLabels: {
        "wayru-inventario-openwrt": "Fiber & OpenWRT (Wayru)",
        "kriptos-assessments-python-mongodb": "Python + MongoDB (Kriptos)"
      }
    },
    {
      year: "2016 — 2023",
      period: "Completed",
      type: "Degree & Research",
      title: "Telecommunications Engineering + Published LoRa Paper",
      subtitle: "Escuela Politécnica Nacional (EPN) · AWCA 2022",
      impact: "Indexed publication DOI: 10.36825/RITI.10.21.003",
      description:
        "Completed Telecommunications Engineering degree and published research on point-to-point communications using open-source LoRa simulations."
    },
    {
      year: "2019 — 2021",
      period: "Completed",
      type: "Early Technical Leadership",
      title: "EPN Robotics Club President · IEEE RAS & ComSoc Chair",
      subtitle: "Escuela Politécnica Nacional (EPN) · Social Outreach",
      impact: "Team leadership, technical talks & Urcuquí Robotics outreach (2021)",
      description:
        "Served as President & Mentor of EPN Robotics Club (2019), IEEE RAS Chair (2020), IEEE ComSoc Chair & IEEE WiE WebMaster (2021), and created the Urcuquí Fundamental Robotics outreach program."
    }
  ],

  education: [
    {
      degree: "Master's in Computing, Major in Information Security",
      institution: "Universidad Técnica del Norte (UTN)",
      period: "2025 — 2026 (Graduation Phase)",
      details:
        "Core areas: Network Security, Risk Management & Assessment, IT Legislation, and Information Assurance.",
      thesisNotice:
        "Applied cybersecurity graduate thesis in finalization and publication review (under editorial embargo)."
    },
    {
      degree: "Telecommunications Engineering",
      institution: "Escuela Politécnica Nacional (EPN)",
      period: "2016 — 2023 (Completed)",
      details:
        "Training in data networks, communication systems, electronics, and technology management.",
      publication: {
        title: "Point-to-point communications analysis using open-source LoRa simulations (AWCA 2022)",
        doi: "10.36825/RITI.10.21.003",
        url: "https://doi.org/10.36825/RITI.10.21.003"
      }
    }
  ],

  certifications: [
    {
      name: "ITIL 4 Foundation Certificate in IT Service Management",
      issuer: "PeopleCert",
      period: "Earned Dec 2023",
      credentialId: "ID: GR671598369EB",
      cvInline: "ITIL 4 Foundation Certificate in IT Service Management — PeopleCert (Earned Dec 2023 | ID: GR671598369EB)"
    },
    {
      name: "Cloud Training in AWS & Microsoft Azure (+80 combined hours)",
      issuer: "Skillsoft Percipio — SoftwareOne Corporate Platform",
      period: "Completed",
      credentialId: "Completed learning paths in Cloud architecture, administration, and infrastructure (Intermediate Level)."
    },
    {
      name: "Governance, Risk & Compliance (GRC)",
      issuer: "Academic Foundations & Practical Application",
      period: "ISO 27005 · NIST · COBIT",
      credentialId: "Academic foundations and practical application in IT risk management (ISO 27005, NIST, COBIT).",
      cvInline: "Governance, Risk & Compliance (GRC): Academic foundations and practical application in IT risk management (ISO 27005, NIST, COBIT)."
    }
  ],

  volunteering: [
    {
      role: "Leadership & Volunteering — IEEE",
      organization: "IEEE Andean Council · IEEE EPN Student Branch · EPN Robotics Club",
      period: "2019 — 2023",
      bullets: [
        "Regional Co-WebMaster (IEEE Andean Council, 2023) and Chair, IEEE EPN Student Branch (2022): Led multidisciplinary teams and STEM outreach projects (Cotacachi, Urcuquí).",
        "Technical Chapter Chair (IEEE ComSoc, RAS, EPN Robotics Club, 2019–2021): Technical mentoring and organization of technology events."
      ],
      description:
        "Regional Co-WebMaster (IEEE Andean Council, 2023), Chair of IEEE EPN Student Branch (2022), and Technical Chapter Chair (IEEE ComSoc, RAS, EPN Robotics Club, 2019–2021)."
    }
  ],

  skills: [
    {
      category: "Infrastructure & Networks",
      icon: "server",
      level: "Advanced",
      items: [
        "Proxmox VE (KVM / LXC)",
        "Docker & Docker Compose",
        "Tactical RMM & Uptime Kuma",
        "Linux (Rocky, Debian, Mint)",
        "Cisco WLC / 802.1Q VLANs / ACLs",
        "OpenWRT / Netdisco",
        "Poly Studio Video Conferencing Systems"
      ]
    },
    {
      category: "Cybersecurity & Identity",
      icon: "shield",
      level: "Advanced",
      items: [
        "OS Hardening & SHA-256 Checks",
        "Active Directory, GPO & LDAPS",
        "Keycloak SSO (OIDC / OAuth 2.0)",
        "Fortinet FortiGate (QoS / IPS)",
        "IPsec (IKEv2) & SSL VPNs",
        "Internal PKI / X.509 / PKCS#12",
        "ISO 27005 / NIST / COBIT"
      ]
    },
    {
      category: "Automation & Development",
      icon: "code",
      level: "Specialist",
      items: [
        "AI-Assisted Development / IT Process Automation",
        "PowerShell (WMI/CIM, AD, EDID)",
        "Python (Automation / Colab)",
        "C# / .NET (Portable Tools)",
        "VBScript (WSH) & Batch (CMD)",
        "JavaScript (ES6+) / Vue.js / Edge Extensions (PDF.js / pdf-lib)",
        "Power Platform (Power Apps, Automate, SharePoint, Power BI / DAX)",
        "Google Apps Script & Office Scripts (TypeScript)",
        "HTML5 / CSS3",
        "PostgreSQL / Redis / MongoDB"
      ]
    },
    {
      category: "Cloud & ITSM Governance",
      icon: "briefcase",
      level: "Certified",
      items: [
        "AWS & Microsoft Azure (+80h Percipio)",
        "ITIL v4 (PeopleCert Certified)",
        "VIP Critical Support (SLA < 1h)",
        "Technical RFPs & ICT Contracts",
        "Open-Source (FOSS) Strategy",
        "Team Leadership (IEEE)"
      ]
    }
  ],

  references: [
    { role: "End User Architect", organization: "Banco Pichincha" },
    { role: "On-Site Support Coordinator", organization: "SoftwareOne" }
  ]
};
