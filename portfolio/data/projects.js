/**
 * ============================================================================
 * MÓDULO DE PROYECTOS E HITOS (MODULAR Y ORDENADO POR IMPORTANCIA REAL)
 * ============================================================================
 * GUÍA RÁPIDA PARA TI O QUIEN CLONE ESTE REPOSITORIO:
 * - `priority`: Número entero (1 = máxima importancia). La página ordena todo
 *   automáticamente usando este número si `config.sortByPriority = true`.
 * - `featured`: true = aparece en la pestaña destacada inicial.
 * - `highlightBadge`: Etiqueta personalizada de realce (ej. "Proyecto Estrella",
 *   "En Producción", "Ahorro Documentado"). Si se omite, usa la etiqueta global.
 * - `status`: "active" (vigente/producción) | "completed" (pasado/finalizado).
 * - `period`: Fecha o rango exacto para evitar confusión entre pasado y presente.
 */

window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.projects = [
  {
    id: "telemetry-impresion-snmp-linux",
    priority: 1,
    featured: true,
    highlightBadge: "Producción · Auditoría Autónoma",
    status: "active",
    period: "2026 · En Producción",
    category: "Observabilidad & RMM",
    categoryKey: "rmm",
    context: "Infraestructura Linux & Redes",
    title: "Sistema Autónomo de Fiscalización e Impresión (SNMP + API + Linux)",
    impactMetric: "Lectura Física SNMP · Conciliación 1:1",
    businessValue:
      "Eliminó la dependencia de reportes de terceros para auditar facturación de impresión, capturando contadores físicos reales directamente por red y congelando cierres mensuales verificables.",
    shortSummary:
      "Plataforma web desplegada en producción sobre Rocky Linux que combina API de servidor de impresión (PaperCut MF) y lectura directa de odómetros físicos por SNMP (UDP/161).",
    challenge:
      "Validar mensualmente la facturación del parque de impresión sin depender de archivos tardíos del proveedor ni perder el historial exacto de impresiones, copias y clics físicos por equipo.",
    approach: [
      "Integración directa contra interfaces API del servidor de impresión corporativo para extraer estadísticas en tiempo real.",
      "Implementación de módulo autónomo de sondeo SNMP (UDP/161) leyendo odómetros físicos de equipos multifuncionales y congelando cortes mensuales automáticos.",
      "Despliegue en servidor de producción Rocky Linux con políticas Find-Me Printing, impresión móvil (IPP) y respaldos preventivos."
    ],
    outcomes: [
      "Autonomía total para auditar planillas de proveedor con conciliación 1:1 verificado.",
      "Visibilidad en vivo por usuario y departamento más control de privacidad en documentos impresos."
    ],
    stack: ["SNMP (UDP/161)", "PaperCut API", "Rocky Linux", "Python / Web", "Find-Me Printing", "IPP"]
  },
  {
    id: "ecosistema-rmm-edid-remediacion",
    priority: 2,
    featured: true,
    highlightBadge: "Gobernanza de Flota",
    status: "active",
    period: "2026 · En Producción",
    category: "Observabilidad & RMM",
    categoryKey: "rmm",
    context: "Gestión Centralizada de Endpoints",
    title: "Plataforma RMM, Auditoría Binaria EDID y Remediación Forense de Flota",
    impactMetric: "Control Centralizado · Auditoría EDID & RAM",
    businessValue:
      "Centralizó el soporte desatendido de estaciones, sustituyó inventarios manuales por extracción exacta de hardware/monitores y resolvió fugas críticas de memoria en equipos corporativos.",
    shortSummary:
      "Despliegue masivo de Tactical RMM vía GPO, parser binario EDID en PowerShell y diagnóstico forense remoto de memoria virtual, Kernel Pool y procesos OEM en producción.",
    challenge:
      "Falta de control centralizado sobre el parque informático, levantamientos manuales lentos de monitores/activos y episodios de lentitud severa por agotamiento de memoria y procesos OEM en segundo plano.",
    approach: [
      "Implementación de Tactical RMM protegido con 2FA/TOTP y RBAC, desplegado de forma desatendida mediante GPO de Active Directory.",
      "Desarrollo de scripts en PowerShell consultando WMI/CIM y decodificando bloques binarios EDID para obtener marca, modelo y serial exacto de cada monitor y componente.",
      "Auditoría forense remota de memoria virtual (pagefile), Kernel Non-Paged Pool y depuración de telemetría OEM preservando íntegros los agentes de gestión remota."
    ],
    outcomes: [
      "Inventario técnico exacto y trazable de estaciones y monitores duales sin trabajo manual.",
      "Recuperación comprobada de estabilidad y memoria libre en equipos críticos verificada por auditoría CSV automatizada."
    ],
    stack: ["Tactical RMM", "PowerShell", "WMI/CIM", "EDID Binary Parser", "Active Directory GPO", "2FA/TOTP"]
  },
  {
    id: "suite-colaborativa-onpremise",
    priority: 3,
    featured: true,
    highlightBadge: "Soberanía Cloud Privada",
    status: "active",
    period: "2026 · En Producción",
    category: "Infraestructura & Cloud",
    categoryKey: "infra",
    context: "Contenedores & Virtualización",
    title: "Suite Colaborativa Privada On-Premise en Docker + LDAPS",
    impactMetric: "100% Soberanía de Datos · Stack Multicapa",
    businessValue:
      "Habilitó herramientas modernas de colaboración (calendarios, tableros Kanban y tareas) dentro de la infraestructura propia, sin suscripciones externas ni duplicación de credenciales.",
    shortSummary:
      "Arquitectura modular contenedorizada con Docker Compose (Nextcloud Hub, PostgreSQL 16, Redis y Nginx) sobre hipervisor Proxmox VE, integrada vía LDAPS con Active Directory.",
    challenge:
      "Proveer un entorno colaborativo moderno bajo control interno absoluto de la organización, garantizando autenticación única y alto rendimiento.",
    approach: [
      "Aprovisionamiento de máquina virtual optimizada sobre hipervisor KVM/Proxmox con agente QEMU y red segmentada.",
      "Orquestación por capas mediante Docker Compose: aplicación colaborativa, PostgreSQL 16, caché en memoria Redis y proxy inverso Nginx.",
      "Integración de identidad mediante LDAP sobre SSL (LDAPS) contra Active Directory y pasarela SMTP para notificaciones."
    ],
    outcomes: [
      "Control y soberanía total de los datos colaborativos con acceso mediante credenciales corporativas.",
      "Arquitectura replicable documentada por fases con esquema de respaldos."
    ],
    stack: ["Docker Compose", "Nextcloud Hub", "PostgreSQL 16", "Redis", "Nginx", "Proxmox VE", "LDAPS"]
  },
  {
    id: "banco-hardening-staging-vbscript",
    priority: 4,
    featured: true,
    highlightBadge: "Eficiencia & Ciberseguridad",
    status: "completed",
    period: "Nov 2023 — May 2026",
    category: "Ciberseguridad & IAM",
    categoryKey: "sec",
    context: "Experiencia Previa · Banca (SoftwareOne)",
    title: "Suite Nativa de Hardening, Integridad SHA-256 y Auditoría HTML",
    impactMetric: "4.5h → 1h 50m por Equipo · Hardening en 5 min",
    businessValue:
      "Redujo en más de la mitad el tiempo de alistamiento de cada estación corporativa bajo GPOs bancarias restrictivas, generando evidencia técnica auditable sin software de terceros.",
    shortSummary:
      "Se desarrolló una suite nativa en VBScript/Batch sin dependencias externas para automatizar el endurecimiento bancario, validar hashes SHA-256 (certutil) y emitir reportes HTML.",
    challenge:
      "Las Políticas de Grupo (GPO) del entorno bancario bloqueaban PowerShell (.ps1) y binarios no firmados, mientras la preparación manual de cada equipo consumía 4.5 horas.",
    approach: [
      "Se programaron módulos nativos sobre Windows Script Host (VBScript) y Batch/CMD respetando las restricciones de ejecución.",
      "Se automatizó el control de claves de registro, bloqueo de sesión, restricción USB, auditoría de administradores locales y validación de agentes (EDR, VPN, BitLocker).",
      "Se integró validación criptográfica SHA-256 con certutil y compilación automática de reporte HTML (CUMPLE / NO CUMPLE)."
    ],
    outcomes: [
      "Redujo el tiempo total de staging de 4.5 horas a 1 hora y 50 minutos por estación (fase de hardening en 5 minutos).",
      "Entregó evidencia técnica estandarizada y auditable para cada equipo preparado."
    ],
    stack: ["VBScript (WSH)", "Batch / CMD", "certutil (SHA-256)", "Windows Registry", "BitLocker CLI", "HTML5 / CSS3"]
  },
  {
    id: "portal-autogestion-ad",
    priority: 5,
    featured: true,
    highlightBadge: "Autoservicio Seguro",
    status: "active",
    period: "2026 · En Producción",
    category: "Desarrollo & Integraciones",
    categoryKey: "dev",
    context: "Identidad Corporativa",
    title: "Portal Web de Autogestión de Identidad Corporativa (AD / LDAPS)",
    impactMetric: "Integración Directa LDAPS (636)",
    businessValue:
      "Descongestionó la mesa de ayuda de solicitudes rutinarias al facultar al personal para gestionar de forma segura su contraseña, extensión telefónica y foto directamente contra el directorio.",
    shortSummary:
      "Aplicación web interna conectada de forma cifrada al Directorio Activo para autogestión segura de credenciales y actualización de perfil corporativo.",
    challenge:
      "La mesa de soporte recibía requerimientos repetitivos de cambio de contraseña, actualización de extensiones telefónicas y fotografías de perfil en el directorio institucional.",
    approach: [
      "Desarrollo de aplicativo web ligero en intranet orientado a autoservicio rápido.",
      "Conexión directa por protocolo cifrado LDAPS (puerto 636) contra el controlador de dominio.",
      "Validación de identidad del usuario autenticado y cumplimiento de políticas de complejidad de contraseñas."
    ],
    outcomes: [
      "Reducción de carga operativa en soporte nivel 1 sin exponer herramientas administrativas.",
      "Directorio corporativo permanentemente actualizado por los propios funcionarios."
    ],
    stack: ["LDAPS (636)", "Active Directory", "Web Backend", "HTML5 / CSS3", "JavaScript"]
  },
  {
    id: "optimizacion-qos-forense-firewall",
    priority: 6,
    featured: true,
    highlightBadge: "Seguridad Perimetral",
    status: "active",
    period: "2026 · En Producción",
    category: "Ciberseguridad & IAM",
    categoryKey: "sec",
    context: "Redes & Firewall NGFW",
    title: "Optimización QoS (Traffic Shaping) y Análisis Forense en Firewall NGFW",
    impactMetric: "Control WAN & Blindaje de VIPs",
    businessValue:
      "Eliminó la saturación del enlace de Internet en horas pico al depurar tráfico anómalo en políticas públicas y aplicar límites efectivos de ancho de banda por sesión e IP.",
    shortSummary:
      "Diagnóstico profundo en CLI (packet sniffing, FortiView, NAT/VIPs), endurecimiento IPS y reingeniería de políticas Traffic Shaping en firewall perimetral.",
    challenge:
      "Saturación recurrente del enlace WAN por picos anómalos en políticas publicadas (VIPs) y estaciones que evadían los límites de ancho de banda mediante múltiples sesiones simultáneas.",
    approach: [
      "Análisis forense en CLI de tablas de sesiones activas, flujos NAT y captura selectiva de paquetes (packet sniffing).",
      "Depuración de Virtual IPs, cierre de puertos innecesarios y fortalecimiento de perfiles IPS y Control de Aplicaciones.",
      "Reajuste de perfiles Traffic Shaping por IP y política para garantizar distribución equitativa."
    ],
    outcomes: [
      "Estabilización de servicios críticos y videoconferencias durante horas de máxima demanda.",
      "Sustento técnico documentado de los controles perimetrales implementados."
    ],
    stack: ["Fortinet FortiOS", "Traffic Shaping / QoS", "FortiView", "IPS", "Packet Sniffing", "VIPs / NAT"]
  },
  {
    id: "herramienta-nativa-netdisco-csharp",
    priority: 7,
    featured: true,
    highlightBadge: "Tooling Nativo C#",
    status: "active",
    period: "2026 · En Producción",
    category: "Desarrollo & Integraciones",
    categoryKey: "dev",
    context: "Diagnóstico de Red",
    title: "Herramienta Nativa Portable de Rastreo de Red en C# / .NET",
    impactMetric: "Ejecutable Único · Cero Dependencias",
    businessValue:
      "Aceleró el diagnóstico de incidentes de red en sitio al unificar scripts dispersos en un binario portable que identifica IP, puerto físico de switch y usuario autenticado.",
    shortSummary:
      "Reingeniería de scripts heterogéneos (.bat, .ps1, .py) en una aplicación nativa compilada en C# / .NET integrada con la topología de Netdisco.",
    challenge:
      "El equipo de soporte dependía de múltiples scripts separados difíciles de ejecutar en cualquier PC para localizar rápidamente a qué puerto de switch estaba conectado un equipo y qué usuario lo operaba.",
    approach: [
      "Consolidación completa de la lógica previa en una aplicación nativa compilada en C# / .NET.",
      "Integración con la API de Netdisco para resolver IP → MAC → Switch → Puerto físico.",
      "Módulo integrado de descubrimiento remoto del usuario logueado en la estación consultada."
    ],
    outcomes: [
      "Distribución en carpeta autocontenida sin requerir Python ni dependencias previas.",
      "Diagnóstico inmediato de conectividad L2/L3 para todo el equipo técnico."
    ],
    stack: ["C# / .NET", "Netdisco API", "Active Directory", "Networking L2/L3", "Portable CLI"]
  },
  {
    id: "banco-mapeador-firmas-edge",
    priority: 8,
    featured: true,
    highlightBadge: "Seguridad Client-Side",
    status: "completed",
    period: "2024 — May 2026",
    category: "Desarrollo & Integraciones",
    categoryKey: "dev",
    context: "Experiencia Previa · Banca (SoftwareOne)",
    title: "Extensión Nativa Edge: Mapeador Visual de Firmas PDF (Client-Side)",
    impactMetric: "100% Memoria Local · Cero Exposición",
    businessValue:
      "Evitó subir documentos internos bancarios a plataformas web de terceros, resolviendo en el navegador el cálculo exacto de coordenadas (X, Y) para inserción de firmas.",
    shortSummary:
      "Se construyó una extensión Manifest V3 para Microsoft Edge en JavaScript (ES6+) integrando PDF.js y pdf-lib con procesamiento 100% local.",
    challenge:
      "Determinar coordenadas exactas para estampar firmas digitales automatizadas en formatos PDF bancarios sin comprometer la confidencialidad documental en servicios web externos.",
    approach: [
      "Se desarrolló una extensión nativa para Microsoft Edge (Chromium / Manifest V3) en JavaScript ES6+, HTML5 y CSS3.",
      "Se integraron localmente las librerías PDF.js (renderizado en canvas) y pdf-lib (manipulación de capas PDF).",
      "Se garantizó ejecución 100% client-side en memoria del navegador, sin telemetría ni tráfico hacia servidores externos."
    ],
    outcomes: [
      "Eliminó cualquier riesgo de fuga documental hacia herramientas web externas.",
      "Aportó precisión milimétrica para la generación automatizada de documentos."
    ],
    stack: ["JavaScript (ES6+)", "Edge Extension (MV3)", "PDF.js", "pdf-lib", "HTML5 / CSS3"]
  },
  {
    id: "sso-keycloak-vuejs",
    priority: 9,
    featured: true,
    highlightBadge: "Arquitectura IAM / SSO",
    status: "active",
    period: "2026 · Implementado",
    category: "Ciberseguridad & IAM",
    categoryKey: "sec",
    context: "Identidad Digital",
    title: "Arquitectura de Identidad Centralizada (SSO) con Keycloak y Vue.js",
    impactMetric: "OIDC / OAuth 2.0 + PKCE",
    businessValue:
      "Estandarizó el acceso único (Single Sign-On) bajo protocolos modernos, desacoplando la autenticación y los roles de la lógica de negocio de las aplicaciones web.",
    shortSummary:
      "Despliegue de Keycloak como proveedor de identidades centralizado (IdP) integrado con frontends reactivos en Vue.js mediante Authorization Code Flow + PKCE.",
    challenge:
      "Sustituir esquemas de inicio de sesión dispersos en aplicativos internos por una capa de identidad federada y segura.",
    approach: [
      "Despliegue y configuración de Keycloak en contenedores gestionando realms, clientes, roles y tokens JWT.",
      "Integración en frontend Vue.js implementando OpenID Connect con PKCE y refresco seguro de sesiones."
    ],
    outcomes: [
      "Autenticación única (SSO) y control granular de permisos por roles.",
      "Separación limpia entre seguridad de identidad y lógica funcional."
    ],
    stack: ["Keycloak", "OIDC / OAuth 2.0", "PKCE", "JWT", "Vue.js", "Docker"]
  },

  // ==========================================================================
  // PROYECTOS COMPLEMENTARIOS Y HISTÓRICOS (Visible en "Todos" y por Categoría)
  // ==========================================================================
  {
    id: "banco-cero-papel-bi",
    priority: 10,
    featured: false,
    highlightBadge: "Transformación Digital",
    status: "completed",
    period: "Nov 2023 — May 2026",
    category: "Desarrollo & Integraciones",
    categoryKey: "dev",
    context: "Experiencia Previa · Banca (SoftwareOne)",
    title: "Digitalización \"Cero Papel\" y Analítica Power BI / Office Scripts",
    impactMetric: "3,841 Páginas Digitales · Costo Cero",
    businessValue:
      "Sustituyó actas físicas por flujos digitales auditables aprovechando el licenciamiento Microsoft 365 existente y brindó visibilidad gerencial sobre SLAs VIP y ahorro ambiental.",
    shortSummary:
      "Se diseñó un ecosistema con Power Apps Canvas, listas SharePoint indexadas, Power Automate, dashboards Power BI (DAX) y limpieza automatizada vía Office Scripts (TypeScript).",
    challenge:
      "Las actas de entrega-recepción dependían de formularios impresos sin trazabilidad ágil, y cruzar históricos de tickets generaba cuellos de botella en reportes.",
    approach: [
      "Se construyó una app Canvas en Power Apps con Pen Input conectada a listas SharePoint indexadas (>2,000 registros sin Dataverse ni conectores Premium).",
      "Se orquestó en Power Automate la conversión a PDF bloqueado y notificación automática con manejo de errores Scope (Try-Catch).",
      "Se implementaron tableros Power BI (DAX: YTD, DATEADD, RANKX) y Office Scripts en TypeScript para automatizar limpieza de tablas en Excel Online."
    ],
    outcomes: [
      "Alcanzó 3,841 páginas digitales y 7,682 impresiones evitadas (corte abril 2026) a costo cero adicional.",
      "Automatizó el seguimiento de SLA (< 1 h) e indicadores de sostenibilidad."
    ],
    stack: ["Power Apps", "Power Automate", "SharePoint Online", "Power BI (DAX)", "Office Scripts (TypeScript)"]
  },
  {
    id: "sensores-wifi-auditoria-isp",
    priority: 11,
    featured: false,
    highlightBadge: "Telemetría & SLA",
    status: "active",
    period: "2026 · En Producción",
    category: "Redes & QoS",
    categoryKey: "net",
    context: "Redes & Fiscalización ISP",
    title: "Sensores Wi-Fi Distribuidos, Aislamiento VLAN y Auditoría de SLA ISP",
    impactMetric: "Evidencia Cronológica 24/7",
    businessValue:
      "Permitió detectar degradación inalámbrica por piso antes del reclamo del usuario, aislar la red de invitados y sustentar penalidades al ISP con registros objetivos.",
    shortSummary:
      "Nodos sensores Linux midiendo RF/throughput (iPerf3), segmentación VLAN/ACL en Cisco WLC, portal de accesos temporales y sondeo multi-destino de caídas de Internet.",
    challenge:
      "Microcortes difíciles de reproducir, riesgo de visibilidad desde la red de invitados y falta de evidencia cronológica ante interrupciones atribuidas al proveedor ISP.",
    approach: [
      "Segmentación por VLANs 802.1Q, ACLs y calibración RF (2.4/5 GHz) en Cisco WLC + aplicativo web para credenciales Wi-Fi temporales con caducidad.",
      "Despliegue de clientes sensores Linux (RSSI/SNR, iPerf3) y monitor continuo multi-destino (ICMP/DNS) generando reportes HTML/CSV."
    ],
    outcomes: [
      "Aislamiento completo entre red de invitados e infraestructura interna.",
      "Evidencia técnica objetiva y auditable para fiscalización de acuerdos de nivel de servicio (SLA)."
    ],
    stack: ["Cisco WLC", "VLANs / ACLs", "Linux Sensors", "iPerf3", "Python / PowerShell", "Google Apps Script"]
  },
  {
    id: "virtualizacion-observabilidad-gestion-tic",
    priority: 12,
    featured: false,
    highlightBadge: "Continuidad & Gobierno TI",
    status: "active",
    period: "2026 · En Producción",
    category: "Infraestructura & Cloud",
    categoryKey: "infra",
    context: "Virtualización & Gestión TIC",
    title: "Virtualización Proxmox VE, Observabilidad (Uptime Kuma / Gitea) y Contratos TIC",
    impactMetric: "Soberanía Código & Control Contractual",
    businessValue:
      "Aseguró la continuidad operativa de servidores virtualizados, resguardó internamente el código institucional y garantizó blindaje técnico en contratos de Internet, BI y Antivirus.",
    shortSummary:
      "Actualización mayor de Proxmox VE, monitoreo 24/7 en Docker (Uptime Kuma), servidor Git Gitea integrado a AD, estudios de Software Libre y administración de órdenes de compra TIC.",
    challenge:
      "Mantener alta disponibilidad en hipervisores, centralizar repositorios de código propios y administrar técnicamente adquisiciones y pagos de servicios críticos.",
    approach: [
      "Actualización controlada de Proxmox VE con plan de respaldo, despliegue de Uptime Kuma (HTTP/DNS/SSL) y servidor Git Gitea conectado a Active Directory.",
      "Elaboración de TDRs, estudios de mercado, reformas POA, estudios de viabilidad FOSS (ONLYOFFICE/RustDesk) y administración contractual de Internet, Antivirus, Power BI y Google Workspace."
    ],
    outcomes: [
      "Alertas tempranas ante caída de servicios o caducidad SSL y custodia interna del código.",
      "Ejecución y recepción técnica ordenada de contratos TIC estratégicos."
    ],
    stack: ["Proxmox VE", "Uptime Kuma", "Gitea", "TDR & Contratos TIC", "ONLYOFFICE / RustDesk", "ITSM"]
  },
  {
    id: "vpn-ipsec-linux-ad-gpo",
    priority: 13,
    featured: false,
    highlightBadge: "Multiplataforma & GPO",
    status: "active",
    period: "2026 · En Producción",
    category: "Ciberseguridad & IAM",
    categoryKey: "sec",
    context: "Conectividad & Directorio",
    title: "VPN IPsec/SSL, Integración Linux-AD, Higiene LDAPS y GPO Dinámica",
    impactMetric: "Identidad Unificada Windows/Linux",
    businessValue:
      "Extendió la vida útil de hardware legado mediante Linux unido al dominio corporativo, garantizó enlaces cifrados y automatizó políticas de seguridad e higiene en AD.",
    shortSummary:
      "Túneles IPsec IKEv2 interinstitucionales, VPN Pre-Logon, unión de Linux Mint al dominio (SSSD/Kerberos), traslado automático LDAPS de cuentas inactivas y GPO con caché local.",
    challenge:
      "Conectar sedes y teletrabajo de forma segura, incorporar equipos de bajos recursos al dominio corporativo y mantener políticas de bloqueo, higiene de cuentas y comunicación interna sin saturar la red.",
    approach: [
      "Configuración de VPN IPsec IKEv2 (AES-256) y FortiClient Pre-Logon integrado vía LDAPS.",
      "Unión de Linux Mint al dominio mediante SSSD, Realmd y Kerberos; script seguro LDAPS para cuentas deshabilitadas; y script PowerShell vía SYSVOL con caché local y centrado dinámico por resolución."
    ],
    outcomes: [
      "Acceso unificado con credenciales corporativas tanto en Windows como en Linux.",
      "Cumplimiento de controles de seguridad (bloqueo 2 min, cuentas depuradas) con impacto de red nulo."
    ],
    stack: ["FortiGate IPsec/SSL", "Linux Mint", "SSSD / Kerberos", "Active Directory GPO", "PowerShell / SYSVOL", "LDAPS"]
  },
  {
    id: "wayru-inventario-openwrt",
    priority: 14,
    featured: false,
    highlightBadge: "Telecom & OpenWRT",
    status: "completed",
    period: "Feb 2023 — Jul 2023",
    category: "Redes & QoS",
    categoryKey: "net",
    context: "Experiencia Previa · Wayru",
    title: "Inventario de Despliegue de Fibra e Investigación OpenWRT",
    impactMetric: "Trazabilidad de Campo & Firmware",
    businessValue:
      "Permitió controlar con precisión los activos desplegados en proyectos de fibra óptica y exploró extracción de datos directamente en Access Points con firmware abierto.",
    shortSummary:
      "Se desarrolló un sistema de inventario personalizado para despliegues de fibra óptica y se investigó la implementación de minería de datos sobre firmware OpenWRT en APs.",
    challenge:
      "Llevar trazabilidad precisa de activos en campo durante despliegues de red y validar capacidades analíticas directamente sobre firmware inalámbrico OpenWRT.",
    approach: [
      "Se diseñó e implementó un sistema de inventario adaptado al flujo operativo de despliegue de fibra óptica.",
      "Se investigó y probó firmware OpenWRT en Access Points incorporando funcionalidades orientadas a minería de datos."
    ],
    outcomes: [
      "Control estructurado de activos de telecomunicaciones durante operaciones en campo.",
      "Base técnica validada para telemetría sobre dispositivos basados en OpenWRT."
    ],
    stack: ["OpenWRT", "Fibra Óptica", "Gestión de Activos", "Telecomunicaciones", "Minería de Datos"]
  },
  {
    id: "kriptos-assessments-python-mongodb",
    priority: 15,
    featured: false,
    highlightBadge: "Python & NoSQL",
    status: "completed",
    period: "Ago 2022 — Ene 2023",
    category: "Desarrollo & Integraciones",
    categoryKey: "dev",
    context: "Experiencia Previa · Kriptos",
    title: "Automatización de Assessments de Ciberseguridad con Python y MongoDB",
    impactMetric: "Customer Operations · NoSQL",
    businessValue:
      "Agilizó la generación de reportes operativos y el análisis de clasificación de información para clientes al reemplazar tareas manuales por scripts en Python.",
    shortSummary:
      "Se automatizaron Assessments de clasificación de información mediante scripts en Python (Google Colab) y se gestionaron consultas en bases NoSQL MongoDB.",
    challenge:
      "Consolidar manualmente resultados de Assessments de clasificación de información almacenados en estructuras NoSQL consumía tiempo operativo repetitivo.",
    approach: [
      "Se desarrollaron scripts en Python (Google Colab) para automatizar el procesamiento de Assessments de clasificación.",
      "Se consultaron y estructuraron datos desde MongoDB para generar reportes operativos de Customer Operations."
    ],
    outcomes: [
      "Procesamiento analítico más ágil y uniforme en reportes para clientes.",
      "Experiencia práctica en ciberseguridad de datos y bases NoSQL."
    ],
    stack: ["Python", "Google Colab", "MongoDB (NoSQL)", "Clasificación de Datos", "Reportes Operativos"]
  },
  {
    id: "banco-diagnostico-salas-vip-poly",
    priority: 16,
    featured: false,
    highlightBadge: "Continuidad VIP",
    status: "completed",
    period: "Mar 2025 — May 2026",
    category: "Redes & QoS",
    categoryKey: "net",
    context: "Experiencia Previa · Banca (SoftwareOne)",
    title: "Diagnóstico Automatizado para Salas Ejecutivas VIP (Poly Studio)",
    impactMetric: "Soporte Directivo · SLA < 1h",
    businessValue:
      "Redujo el tiempo de diagnóstico previo a sesiones de directorio al estandarizar pruebas de conectividad, puertos y emparejamiento de codecs ejecutivos.",
    shortSummary:
      "Se estandarizaron scripts ligeros de verificación de red, puertos de Microsoft Teams Rooms / Zoom y emparejamiento para sistemas Poly Studio X50/X52 y Poly TC8/TC10.",
    challenge:
      "Asegurar disponibilidad inmediata en salas ejecutivas de directorio antes de reuniones críticas de nivel C.",
    approach: [
      "Se implementaron scripts rápidos de alcance ICMP/TCP hacia codecs Poly Studio X50/X52 y controladores táctiles Poly TC8/TC10.",
      "Se validaron puertos de videoconferencia, DNS interno, periféricos USB/HDMI y versiones de firmware aprobadas."
    ],
    outcomes: [
      "Verificación preventiva ágil manteniendo SLA de soporte VIP inferior a 1 hora.",
      "Guías estandarizadas para continuidad operativa en salas de directorio."
    ],
    stack: ["Poly Studio X50/X52", "Poly TC8/TC10", "Microsoft Teams Rooms", "ICMP/TCP Diagnostics", "ITIL v4"]
  }

  /*
  // ==========================================================================
  // PLANTILLA PARA QUIEN CLONE ESTE REPO O PARA AGREGAR FUTUROS PROYECTOS:
  // ==========================================================================
  ,
  {
    id: "mi-nuevo-proyecto",
    priority: 1, // Cambia este número para controlar en qué posición aparece (1 = primero)
    featured: true, // true = aparece en la pestaña destacada inicial
    highlightBadge: "Logro Destacado", // Tu etiqueta personalizada de realce
    status: "active", // "active" (Vigente/Producción) o "completed" (Completado/Histórico)
    period: "2026 · En Producción",
    category: "Desarrollo & Integraciones",
    categoryKey: "dev",
    context: "Área o Sector",
    title: "Título del Proyecto",
    impactMetric: "Métrica o Resultado Clave",
    businessValue: "Explica en 1-2 líneas POR QUÉ este proyecto generó valor real.",
    shortSummary: "Descripción técnica breve de cómo se construyó.",
    challenge: "Problema inicial.",
    approach: ["Paso técnico 1", "Paso técnico 2"],
    outcomes: ["Impacto medible 1", "Impacto medible 2"],
    stack: ["Tecnología 1", "Tecnología 2"]
  }
  */
];
