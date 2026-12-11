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
    heroBtnProjects: "Explore Featured Projects",
    heroBtnMilestones: "View Milestone Timeline",
    heroBtnExperience: "View Experience",
    privacyNote: "🔒 Verified real metrics & anonymized architecture (no sensitive data exposed)",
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
    footerNote: "Modular GitHub Pages portfolio · Verifiable data & sanitized architecture.",
    modalStep1: "The Challenge (How It Was Approached)",
    modalStep2: "Architecture & Implementation (How It Was Built)",
    modalStep3: "Benefits & Proven Outcomes",
    modalStackHeading: "Technologies & Standards Applied",
    modalPrivacy: "🔒 Architecture presented without exposing sensitive client data",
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
    featuredTabLabel: "★ Highest Impact",
    defaultHighlightBadge: "Featured Achievement",
    priorityBadgeSuffix: "Priority",
    statusLabels: {
      active: "Active · In Production",
      completed: "Completed · Past Role"
    }
  },

  profile: {
    roleTitle:
      "Telecommunications Engineering · Master's in Computing, Major in Information Security · IT Analyst, SysAdmin & Builder / Vibe-Coder (ITIL v4)",
    availabilityBadge:
      "ITIL v4 Certified · Master's in Computing, Major in Information Security · Infrastructure, Security & Automation",
    location: "Quito / Ibarra, Ecuador · On-Site, Hybrid & Remote",
    heroHeadline:
      "I analyze complex problems, administer critical infrastructure, and build production systems.",
    heroSummary:
      "Telecommunications Engineering graduate (EPN) and Master's candidate in Computing, Major in Information Security (UTN), holding ITIL v4 certification and +80 hours of AWS/Azure training. Currently managing critical IT infrastructure, network security, RMM observability, and internal software systems in the public sector; previously led VIP banking support (SLA < 1h) and process automation. I pair engineering rigor with AI-assisted development (Vibe-Coding) to deliver auditable, secure, cost-effective solutions.",
    roleTags: [
      "ICT & Process Analyst",
      "Infrastructure & Network Admin",
      "Cybersecurity & Hardening Executor",
      "Programmer & Vibe-Coder (AI-Assisted Dev)",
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
        title: "Developer & Vibe-Coder (AI Agility)",
        description:
          "Rapid, architecture-sound AI-assisted delivery: Python, C#/.NET, PowerShell, JavaScript (Vue.js, PDF.js/pdf-lib), LDAPS portals, and Microsoft 365 solutions."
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
      highlightBadge: "Production · Autonomous Audit",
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
      highlightBadge: "Fleet Governance",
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
      highlightBadge: "Private Cloud Sovereignty",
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
      highlightBadge: "Efficiency & Cybersecurity",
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
      highlightBadge: "Perimeter Security",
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
    "sensores-wifi-auditoria-isp": {
      highlightBadge: "Telemetry & SLA",
      period: "2026 · In Production",
      context: "Networks & ISP Auditing",
      title: "Distributed Wi-Fi Health Sensors, VLAN Isolation & ISP SLA Auditing",
      impactMetric: "24/7 Chronological Evidence",
      businessValue:
        "Detected per-floor wireless degradation proactively, isolated guest traffic completely from corporate servers, and provided indisputable evidence for ISP SLA enforcement.",
      shortSummary:
        "Linux client sensors measuring RF/iPerf3 performance, Cisco WLC VLAN/ACL guest isolation, temporary Wi-Fi portal, and continuous multi-target ISP outage monitoring.",
      challenge:
        "Hard-to-reproduce intermittent Wi-Fi drops, potential guest network exposure, and lack of timestamped outage logs when ISPs blamed internal LANs.",
      approach: [
        "Segmented guest Wi-Fi via 802.1Q VLANs, ACLs, and RF tuning on Cisco WLC + responsive Apps Script portal for expiring guest credentials.",
        "Deployed lightweight Linux sensor nodes (RSSI/SNR, iPerf3) and automated multi-target ICMP/DNS outage probes generating HTML/CSV SLA reports."
      ],
      outcomes: [
        "Complete Layer 2/3 isolation between visitor Wi-Fi and internal infrastructure.",
        "Verifiable technical evidence for ISP service-level accountability."
      ]
    },
    "virtualizacion-observabilidad-gestion-tic": {
      highlightBadge: "Continuity & IT Gov",
      period: "2026 · In Production",
      context: "Virtualization & IT Governance",
      title: "Proxmox Virtualization, Uptime Kuma / Gitea & ICT Contract Management",
      impactMetric: "Code Sovereignty & SLA Governance",
      businessValue:
        "Protected critical virtualized workloads, brought internal source code custody in-house, and ensured technical rigor across Internet, BI, and Antivirus contracts.",
      shortSummary:
        "Controlled Proxmox VE major upgrades, Docker 24/7 monitoring (Uptime Kuma), AD-integrated Gitea server, FOSS feasibility studies, and ICT procurement management.",
      challenge:
        "Ensuring hypervisor continuity, centralizing scattered internal scripts/code, and technically structuring and supervising mission-critical IT service contracts.",
      approach: [
        "Executed staged Proxmox VE major version upgrades, deployed Docker Uptime Kuma (HTTP/DNS/SSL alerts), and configured Gitea integrated with AD.",
        "Authored technical RFPs, market studies, FOSS transition plans (ONLYOFFICE/RustDesk), and contract administration for Internet, Antivirus, Power BI, and Workspace."
      ],
      outcomes: [
        "Early outage/SSL alerts and full internal custody of institutional source code.",
        "Structured execution and technical acceptance of strategic IT contracts."
      ]
    },
    "vpn-ipsec-linux-ad-gpo": {
      highlightBadge: "Cross-Platform & GPO",
      period: "2026 · In Production",
      context: "Connectivity & Directory",
      title: "IPsec/SSL VPNs, Linux-AD Integration, LDAPS Hygiene & Dynamic GPO",
      impactMetric: "Unified Windows/Linux Identity",
      businessValue:
        "Extended legacy hardware lifespan by joining Linux workstations to Active Directory, secured remote/site-to-site links, and automated directory hygiene.",
      shortSummary:
        "Inter-institutional IKEv2 IPsec tunnels, Pre-Logon SSL VPN, Linux Mint domain join (SSSD/Kerberos), automated LDAPS account quarantine, and SYSVOL local-cache GPOs.",
      challenge:
        "Securely connecting remote sites and teleworkers, integrating low-spec PCs via Linux into AD, and enforcing lock policies, account hygiene, and internal visuals without network saturation.",
      approach: [
        "Configured AES-256 IKEv2 IPsec tunnels and Pre-Logon FortiClient VPN authenticated over LDAPS.",
        "Joined Linux Mint endpoints to AD via SSSD, Realmd & Kerberos; wrote safe LDAPS quarantine scripts and SYSVOL PowerShell scripts with local caching and resolution-aware centering."
      ],
      outcomes: [
        "Single corporate identity login across both Windows and Linux endpoints.",
        "Enforced 2-minute lock & account hygiene controls with zero bandwidth saturation."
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
        "End-to-end responsibility for critical IT infrastructure operations, network security, virtualization, endpoint observability, internal production systems, and ICT contract administration.",
      highlights: [
        "Built an autonomous Print Auditing System in production on Rocky Linux, combining PaperCut MF APIs with direct physical odometer polling via SNMP (UDP/161) and locked monthly billing snapshots.",
        "Deployed enterprise Tactical RMM via GPO alongside automated binary EDID hardware/monitor inventory in PowerShell and remote forensic memory/pagefile remediation.",
        "Implemented an on-premise private collaboration suite (Nextcloud Hub, PostgreSQL 16, Redis, Nginx on Docker) integrated via LDAPS, plus an internal Active Directory self-service portal.",
        "Developed a zero-dependency portable C#/.NET network tracer connected to Netdisco (switch port & active user lookup) and tuned NGFW Traffic Shaping/QoS policies.",
        "Managed technical procurement (RFPs, market research, FOSS feasibility) and contract administration for Internet connectivity, Endpoint Security, Power BI, and Google Workspace."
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
      year: "Jun 2026 — Now",
      period: "Current",
      type: "Current Role · Production",
      title: "ICT Analyst — Infrastructure, Cybersecurity & Custom Production Systems",
      subtitle: "Vice Presidency of the Republic of Ecuador",
      impact: "Technical autonomy: SNMP auditing, RMM/EDID, Docker+LDAPS cloud, C#/.NET & QoS",
      description:
        "Leading production infrastructure and internal tooling: Rocky Linux SNMP/API print auditing, GPO RMM with binary EDID inventory, forensic endpoint remediation, Docker+LDAPS private cloud, AD self-service portal, C#/.NET tracer, and ICT contract governance.",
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
      year: "2023 — May 2026",
      period: "Completed Stage",
      type: "Past Experience · Banking",
      title: "VIP Critical Support (C-Level) & Banking Automation",
      subtitle: "SoftwareOne — Banco Pichincha Account · ITIL v4 Certified (Dec 2023)",
      impact: "SLA < 1h · Hardening 4.5h → 1h50m (SHA-256) · Client-Side Edge Extension",
      description:
        "Delivered C-level VIP support (Mar 2025 – May 2026). Automated banking staging/hardening under restrictive GPOs, built a local Edge extension for PDF signature mapping (PDF.js/pdf-lib), and deployed Power Platform + BI solutions at zero extra cost.",
      linkedProjectLabels: {
        "banco-hardening-staging-vbscript": "SHA-256 Hardening",
        "banco-mapeador-firmas-edge": "Edge PDF Extension",
        "banco-cero-papel-bi": "Paperless & Power BI",
        "banco-diagnostico-salas-vip-poly": "Poly VIP Rooms"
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
        "Master's Thesis: Applied cybersecurity research project currently in finalization and publication review (technical details under editorial embargo until official publication)."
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
      period: "Dec 2023 — Dec 2026 (Active)",
      credentialId: "Credential ID: GR671598369EB"
    },
    {
      name: "AWS & Azure Training (Corporate Courses)",
      issuer: "Corporate Cloud Training",
      period: "Completed · +80 combined hours",
      credentialId: "Cloud Architecture & Infrastructure (Intermediate)"
    },
    {
      name: "Governance, Risk & Compliance Frameworks",
      issuer: "Academic & Applied Practice",
      period: "Applied in operations",
      credentialId: "ISO 27005 · NIST · COBIT · IT Risk Management"
    }
  ],

  volunteering: [
    {
      role: "Regional Co-WebMaster & IEEE Leadership Roles",
      organization: "IEEE Andean Council · IEEE Student Branch EPN",
      period: "2023 (Completed)",
      description:
        "Served as Co-WebMaster of IEEE Andean Council, WebMaster of IEEE EPN Student Branch, and Coordinator of IEEE SIGHT EPN."
    },
    {
      role: "Chair, IEEE EPN Student Branch",
      organization: "IEEE Student Branch EPN",
      period: "2022 (Completed)",
      description:
        "Led the student branch and served as creator, instructor, and lead designer for outreach programs: Cotacachi STEM Camps (2022) and Urcuquí Fundamental Robotics (2021)."
    },
    {
      role: "Technical Chapter Chair (ComSoc / RAS) & WiE WebMaster",
      organization: "IEEE Student Branch EPN",
      period: "2020 — 2021 (Completed)",
      description:
        "Served as IEEE ComSoc Chair (2021), IEEE WiE WebMaster (2021), IEEE RAS Chair (2020), and speaker at technical and social events."
    },
    {
      role: "President & Mentor",
      organization: "EPN Robotics Club",
      period: "2019 (Completed)",
      description:
        "Led student initiatives, technical mentoring, and coordination of robotics and automation projects."
    }
  ],

  skills: [
    {
      category: "Automation, Low-Code & Data (BI)",
      icon: "code",
      level: "Specialist",
      items: [
        "Power Apps (Canvas)",
        "Power Automate (Cloud Flows)",
        "SharePoint Online (Relational)",
        "Power BI & DAX",
        "Office Scripts (TypeScript)",
        "Google Apps Script",
        "Python (Automation / Colab)",
        "MongoDB (NoSQL)"
      ]
    },
    {
      category: "Scripting, Web Dev & Vibe-Coding",
      icon: "code",
      level: "Advanced",
      items: [
        "AI-Assisted Dev (Vibe-Coding)",
        "PowerShell (WMI/CIM, AD, EDID)",
        "VBScript (WSH) & Batch (CMD)",
        "JavaScript (ES6+) / Vue.js",
        "Edge Extensions (PDF.js / pdf-lib)",
        "C# / .NET (Portable Tools)",
        "HTML5 / CSS3 · PostgreSQL / Redis"
      ]
    },
    {
      category: "Cybersecurity, Hardening & IAM",
      icon: "shield",
      level: "Advanced",
      items: [
        "OS Hardening & SHA-256 Checks",
        "Active Directory, GPO & LDAPS",
        "Keycloak SSO (OIDC / OAuth 2.0)",
        "Fortinet FortiGate (QoS / IPS)",
        "IPsec (IKEv2) & SSL VPNs",
        "Internal PKI / X.509 / PKCS#12",
        "ISO 27005 / NIST / Risk Mgmt"
      ]
    },
    {
      category: "Infrastructure, Cloud, Networks & RMM",
      icon: "server",
      level: "Advanced",
      items: [
        "AWS & Microsoft Azure (+80h)",
        "Proxmox VE (KVM / LXC)",
        "Docker & Docker Compose",
        "Tactical RMM & Uptime Kuma",
        "Linux (Rocky, Debian, Mint)",
        "Cisco WLC / 802.1Q VLANs / ACLs",
        "OpenWRT / Netdisco / Poly VIP"
      ]
    },
    {
      category: "ITSM, IT Governance & Procurement",
      icon: "briefcase",
      level: "Certified",
      items: [
        "ITIL v4 (PeopleCert Certified)",
        "VIP Critical Support (SLA < 1h)",
        "COBIT (Foundations)",
        "Technical RFPs & Market Studies",
        "IT Contract & SLA Governance",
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
