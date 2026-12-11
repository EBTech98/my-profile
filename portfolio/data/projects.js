/**
 * ============================================================================
 * MÓDULO DE PROYECTOS E HITOS (CATÁLOGO COMPLETO: 25 PROYECTOS VERIFICABLES)
 * ============================================================================
 * - `featured: true` -> Top 5 Hitos Estrella (máximo impacto estratégico).
 * - Todos los demás proyectos aparecen en "Todos" y en su categoría, ordenados
 *   automáticamente por `priority` (1..25) sin dejar ningún trabajo fuera.
 */

window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.projects = [
  // ==========================================================================
  // TOP 5 HITOS ESTRELLA (featured: true)
  // ==========================================================================
  {
    id: "telemetry-impresion-snmp-linux",
    priority: 1,
    featured: true,
    highlightBadge: "Top #1 · Producción",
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
      "Autonomía total para auditar planillas de proveedor con conciliación 1:1 verificada.",
      "Visibilidad en vivo por usuario y departamento más control de privacidad en documentos impresos."
    ],
    stack: ["SNMP (UDP/161)", "PaperCut API", "Rocky Linux", "Python / Web", "Find-Me Printing", "IPP"]
  },
  {
    id: "ecosistema-rmm-edid-remediacion",
    priority: 2,
    featured: true,
    highlightBadge: "Top #2 · Gobernanza",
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
    highlightBadge: "Top #3 · Cloud Privada",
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
    highlightBadge: "Top #4 · Ciberseguridad",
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
    id: "optimizacion-qos-forense-firewall",
    priority: 5,
    featured: true,
    highlightBadge: "Top #5 · Perimetral",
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

  // ==========================================================================
  // CATÁLOGO COMPLETO DE PROYECTOS (Visibles en "Todos" y por Categoría)
  // ==========================================================================
  {
    id: "portal-autogestion-ad",
    priority: 6,
    featured: false,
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
    id: "herramienta-nativa-netdisco-csharp",
    priority: 7,
    featured: false,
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
    featured: false,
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
    featured: false,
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
  {
    id: "gestion-logistica-conductores-cocina",
    priority: 10,
    featured: false,
    highlightBadge: "Digitalización Operativa",
    status: "active",
    period: "2026 · En Producción",
    category: "Desarrollo & Integraciones",
    categoryKey: "dev",
    context: "Automatización de Procesos Internos",
    title: "Plataforma de Gestión Logística, Flota Vehicular y Servicio Interno",
    impactMetric: "Flujo de Estados + Alertas Automáticas",
    businessValue:
      "Digitalizó el despacho de movilización (conductores) y atención de requerimientos internos (buzón de cocina), eliminando memorandos físicos, cruces de horarios y falta de trazabilidad.",
    shortSummary:
      "Aplicativos web modulares desarrollados en Google Apps Script con máquina de estados, roles diferenciados y notificaciones automáticas por correo electrónico.",
    challenge:
      "Las solicitudes de transporte institucional y requerimientos internos de servicio se coordinaban mediante llamadas y papel, provocando traslapes de turnos y nula trazabilidad histórica.",
    approach: [
      "Diseño de aplicaciones web responsivas con vistas separadas para solicitantes, coordinadores y personal operativo en campo.",
      "Implementación de motor de estados auditable (Solicitado → Aprobado → Asignado → En Ruta/Proceso → Completado) y réplica modular para buzón de pedidos internos.",
      "Despacho automatizado de notificaciones por correo con detalles de ruta, horarios y confirmaciones."
    ],
    outcomes: [
      "Trazabilidad histórica completa de cada servicio asignado y eliminación de formularios en papel.",
      "Asignación transparente y oportuna de turnos y recursos operativos."
    ],
    stack: ["Google Apps Script", "JavaScript", "HTML5 / CSS3", "MailApp Automation", "Workflow States"]
  },
  {
    id: "accesos-wifi-temporales-aislamiento",
    priority: 11,
    featured: false,
    highlightBadge: "Wi-Fi & Seguridad L2/L3",
    status: "active",
    period: "2026 · En Producción",
    category: "Redes & QoS",
    categoryKey: "net",
    context: "Redes Inalámbricas Corporativas",
    title: "Sistema de Accesos Wi-Fi Temporales y Aislamiento Guest (Cisco WLC)",
    impactMetric: "Aislamiento VLAN/ACL · Autoservicio",
    businessValue:
      "Eliminó la exposición de la red corporativa desde el portal cautivo de invitados y automatizó la emisión de credenciales con expiración programada.",
    shortSummary:
      "Aplicativo web en Apps Script para generar cuentas temporales con vigencia controlada, respaldado por segmentación VLAN 802.1Q, ACLs y calibración RF en Cisco WLC.",
    challenge:
      "La emisión manual de accesos temporales demoraba eventos institucionales y dejaba cuentas activas indefinidamente, mientras la red de invitados requería aislamiento estricto.",
    approach: [
      "Auditoría de controladora inalámbrica Cisco WLC, ajuste de canales/potencia RF (2.4/5 GHz) y políticas VLAN/ACL aislando completamente la red de invitados.",
      "Construcción de aplicativo web responsivo para emitir credenciales temporales con caducidad automática y registro auditable."
    ],
    outcomes: [
      "Aislamiento total del tráfico de visitantes impidiendo alcance hacia servidores internos.",
      "Autoservicio inmediato con expiración automática de credenciales."
    ],
    stack: ["Cisco WLC", "VLANs 802.1Q", "ACLs", "RF Tuning", "Google Apps Script", "Captive Portal"]
  },
  {
    id: "sensores-wifi-auditoria-isp",
    priority: 12,
    featured: false,
    highlightBadge: "Telemetría & SLA",
    status: "active",
    period: "2026 · En Producción",
    category: "Redes & QoS",
    categoryKey: "net",
    context: "Monitoreo Activo & Fiscalización ISP",
    title: "Red de Sensores Wi-Fi en Linux y Auditoría Forense de SLA ISP",
    impactMetric: "Evidencia Cronológica 24/7",
    businessValue:
      "Permitió detectar degradación inalámbrica por piso antes de recibir reclamos y aportó registros cronológicos objetivos para sustentar penalidades por caídas del proveedor ISP.",
    shortSummary:
      "Clientes sensores ligeros en Linux por planta ejecutando pruebas sintéticas (RSSI/SNR, iPerf3) más monitor continuo multi-destino de caídas de Internet con reportes HTML.",
    challenge:
      "Incidencias inalámbricas intermitentes difíciles de reproducir y falta de evidencia técnica cuando el proveedor atribuía las interrupciones a la red interna.",
    approach: [
      "Despliegue de nodos sensores Linux midiendo periódicamente calidad de señal, latencia, DNS y throughput (iPerf3), más vigilancia de disponibilidad de APs críticos.",
      "Desarrollo de script de sondeo concurrente ICMP/DNS con marcas de tiempo de alta precisión y reportes ejecutivos HTML/CSV."
    ],
    outcomes: [
      "Visibilidad histórica objetiva del comportamiento Wi-Fi y conmutación de enlaces WAN.",
      "Evidencia técnica verificable para gestión contractual y aplicación de SLA."
    ],
    stack: ["Linux Sensors", "Python", "PowerShell", "iPerf3", "SNMP / ICMP / DNS", "Reportes HTML"]
  },
  {
    id: "virtualizacion-proxmox-uptime-gitea",
    priority: 13,
    featured: false,
    highlightBadge: "Infraestructura & DevOps",
    status: "active",
    period: "2026 · En Producción",
    category: "Infraestructura & Cloud",
    categoryKey: "infra",
    context: "Virtualización & Observabilidad",
    title: "Virtualización Proxmox VE, Monitoreo Uptime Kuma y Git Corporativo Gitea",
    impactMetric: "Alertas en Vivo · Custodia Código",
    businessValue:
      "Garantizó la continuidad operativa mediante actualización mayor planificada de hipervisores, detección temprana de caídas/SSL y resguardo privado del código institucional.",
    shortSummary:
      "Actualización controlada de Proxmox VE, observabilidad 24/7 en Docker (Uptime Kuma) y servidor Git interno Gitea integrado con Directorio Activo.",
    challenge:
      "Necesidad de actualizar la plataforma de virtualización sin perder continuidad productiva, recibir alertas ante caídas o vencimiento SSL y centralizar repositorios dispersos.",
    approach: [
      "Planificación y ejecución de migración de versión mayor en Proxmox VE (KVM/LXC) con respaldos verificados y plan de rollback.",
      "Despliegue de Uptime Kuma en Docker monitoreando servicios HTTP/HTTPS, DNS, puertos y certificados SSL.",
      "Implementación de Gitea auto-alojado con autenticación integrada al Directorio Activo."
    ],
    outcomes: [
      "Alertamiento inmediato ante incidentes de servicios internos y vencimientos SSL.",
      "Soberanía y trazabilidad de versiones para aplicaciones, scripts y documentación técnica."
    ],
    stack: ["Proxmox VE", "KVM / LXC", "Docker", "Uptime Kuma", "Gitea", "Active Directory LDAP"]
  },
  {
    id: "matriz-eventos-presentacion-pdf",
    priority: 14,
    featured: false,
    highlightBadge: "Reporting Automatizado",
    status: "active",
    period: "2026 · En Producción",
    category: "Desarrollo & Integraciones",
    categoryKey: "dev",
    context: "Apps Script & Presentación",
    title: "Sistema de Matriz de Eventos y Exportación Ejecutiva a PDF",
    impactMetric: "Generación Directa de Presentaciones",
    businessValue:
      "Automatizó la consolidación de matrices de planificación y su conversión en diapositivas ejecutivas paginadas listas para imprimir o exportar a PDF con un clic.",
    shortSummary:
      "Auditoría, depuración y mejora de aplicativo en Google Apps Script con interfaz HTML/JS/CSS y motor de paginación para exportación directa a PDF.",
    challenge:
      "Las matrices operativas de eventos requerían formateo manual repetitivo cada vez que debían presentarse ante autoridades en formato ejecutivo.",
    approach: [
      "Análisis integral de código .gs, .html y .json para corregir errores lógicos y optimizar consultas.",
      "Implementación de vista tipo presentación con saltos de página automáticos, botón Exportar PDF y soporte nativo Ctrl+P."
    ],
    outcomes: [
      "Conversión instantánea de datos operativos en reportes ejecutivos presentables.",
      "Reducción de errores manuales y mejora sustancial en estabilidad del aplicativo."
    ],
    stack: ["Google Apps Script", "JavaScript", "HTML5 / CSS3", "Print CSS / PDF", "Google Sheets"]
  },
  {
    id: "vpn-ipsec-teletrabajo-prelogon",
    priority: 15,
    featured: false,
    highlightBadge: "Conectividad Cifrada",
    status: "active",
    period: "2026 · En Producción",
    category: "Ciberseguridad & IAM",
    categoryKey: "sec",
    context: "Seguridad de Red & Acceso Remoto",
    title: "Túneles VPN Site-to-Site IPsec IKEv2 y Teletrabajo Seguro Pre-Logon",
    impactMetric: "Cifrado AES-256 · Acceso Remoto AD",
    businessValue:
      "Permitió interoperabilidad cifrada con entidades externas y habilitó que equipos en teletrabajo validen credenciales y políticas de dominio antes del inicio de sesión en Windows.",
    shortSummary:
      "Diseño de túneles VPN IPsec IKEv2 con mapeos NAT 1:1 y despliegue de cliente VPN SSL con túnel previo al inicio de sesión integrado vía LDAPS.",
    challenge:
      "Interconectar servicios compartidos sin exponer puertos a Internet y resolver la imposibilidad de autenticar cuentas nuevas o sincronizar GPOs fuera de la sede.",
    approach: [
      "Negociación de túneles IPsec IKEv2 (AES-256, DH Group 14/19, SHA-256) con selectores estrictos y reglas de mínimo privilegio.",
      "Configuración de FortiClient con servicio Pre-Logon, Split-Tunneling seguro y autenticación contra Directorio Activo vía LDAPS."
    ],
    outcomes: [
      "Intercambio seguro de información interinstitucional sin exposición pública.",
      "Acceso remoto transparente manteniendo sincronización de perfiles y contraseñas de dominio."
    ],
    stack: ["FortiGate IPsec", "IKEv2 / AES-256", "FortiClient Pre-Logon", "LDAPS", "Split-Tunneling"]
  },
  {
    id: "linux-ad-higiene-ldaps",
    priority: 16,
    featured: false,
    highlightBadge: "Multiplataforma & AD",
    status: "active",
    period: "2026 · En Producción",
    category: "Infraestructura & Cloud",
    categoryKey: "infra",
    context: "Estandarización de Endpoints",
    title: "Unión de Estaciones Linux al Dominio AD e Higiene Automatizada LDAPS",
    impactMetric: "Reutilización Hardware + Auditoría AD",
    businessValue:
      "Extendió la vida útil de equipos antiguos mediante Linux corporativo autenticado contra Active Directory y garantizó el control automático de cuentas deshabilitadas.",
    shortSummary:
      "Evaluación comparativa de distros ligeras, integración de Linux Mint al dominio Windows (SSSD/Kerberos/Realmd) y script seguro de cuarentena de cuentas vía LDAPS.",
    challenge:
      "Estaciones de bajos recursos operaban lentamente y las máquinas Linux permanecían aisladas con cuentas locales; además, cuentas inactivas seguían en OUs productivas.",
    approach: [
      "Integración de Linux Mint al dominio corporativo mediante SSSD, Kerberos, Realmd, mkhomedir y delegación sudoers por grupos AD.",
      "Desarrollo de script seguro en modo de verificación previa vía LDAPS para detectar y trasladar cuentas deshabilitadas a su OU correspondiente."
    ],
    outcomes: [
      "Inicio de sesión único con credenciales corporativas tanto en Windows como en Linux.",
      "Directorio Activo ordenado y alineado con auditorías de control de accesos."
    ],
    stack: ["Linux Mint", "SSSD", "Kerberos", "Realmd", "Active Directory", "LDAPS / PowerShell"]
  },
  {
    id: "gpo-hardening-comunicacion-cache",
    priority: 17,
    featured: false,
    highlightBadge: "Hardening & GPO",
    status: "active",
    period: "2026 · En Producción",
    category: "Ciberseguridad & IAM",
    categoryKey: "sec",
    context: "Políticas de Grupo & SYSVOL",
    title: "Hardening por Inactividad GPO y Despliegue Dinámico con Caché Local",
    impactMetric: "Control Físico + Red Sin Saturación",
    businessValue:
      "Cerró brechas por equipos desatendidos mediante bloqueo automático a los 2 minutos y habilitó campañas visuales corporativas por GPO con caché local sin saturar servidores.",
    shortSummary:
      "Directivas de Grupo de bloqueo automático por inactividad y motor PowerShell en SYSVOL con caché local verificada y centrado adaptativo por resolución.",
    challenge:
      "Equipos abiertos sin supervisión exponían sesiones activas, y distribuir material gráfico corporativo en masa desde carpetas compartidas amenazaba el rendimiento de red.",
    approach: [
      "Aplicación de GPO forzando bloqueo de pantalla tras 120 segundos de inactividad y restricción de almacenamiento USB.",
      "Desarrollo de script PowerShell en SYSVOL que descarga recursos a caché local verificada, ajusta centrado según resolución y controla ejecuciones únicas."
    ],
    outcomes: [
      "Cumplimiento de controles de seguridad física en puestos de trabajo.",
      "Despliegue visual uniforme en toda la flota sin congestionar el servidor de archivos."
    ],
    stack: ["Active Directory GPO", "PowerShell", "SYSVOL", "Local Cache Engine", "Windows Security"]
  },
  {
    id: "pki-interna-certificados-digitales",
    priority: 18,
    featured: false,
    highlightBadge: "Criptografía & TLS",
    status: "active",
    period: "2026 · Implementado",
    category: "Ciberseguridad & IAM",
    categoryKey: "sec",
    context: "Infraestructura de Clave Pública",
    title: "Autoridad Certificadora Interna (PKI) y Cifrado SSL/TLS Local",
    impactMetric: "HTTPS Interno Sin Alertas",
    businessValue:
      "Eliminó las advertencias de sitio no seguro en aplicaciones web internas y estandarizó la emisión de certificados multidominio y firma electrónica.",
    shortSummary:
      "Creación de Root CA interna con OpenSSL, emisión de certificados X.509 con extensiones SAN y despliegue de confianza en navegadores y estaciones.",
    challenge:
      "Aplicativos internos de intranet mostraban alertas de conexión insegura en navegadores y requerían certificados válidos para operar bajo HTTPS y autenticación segura.",
    approach: [
      "Generación de Autoridad Certificadora raíz (Root CA), claves privadas y solicitudes CSR con Subject Alternative Name (SAN).",
      "Distribución del certificado raíz en el almacén de confianza corporativo y soporte a contenedores PKCS#12 (.p12)."
    ],
    outcomes: [
      "Tráfico web interno cifrado bajo HTTPS sin errores de confianza en el navegador.",
      "Soporte técnico integral a flujos de firma electrónica."
    ],
    stack: ["OpenSSL", "PKI / Root CA", "X.509 SAN", "TLS/HTTPS", "PKCS#12 (.p12)"]
  },
  {
    id: "reingenieria-sistemas-legados-foxpro",
    priority: 19,
    featured: false,
    highlightBadge: "Ingeniería Inversa",
    status: "active",
    period: "2026 · Documentado",
    category: "Desarrollo & Integraciones",
    categoryKey: "dev",
    context: "Modernización de Software",
    title: "Reingeniería e Ingeniería Inversa de Sistemas Legados (Visual FoxPro)",
    impactMetric: "Rescate de Lógica & Esquema SQL",
    businessValue:
      "Rescató las reglas de negocio y estructuras de datos de módulos críticos en plataformas obsoletas sin documentación, habilitando una migración segura hacia arquitectura web.",
    shortSummary:
      "Análisis forense de código fuente heredado en Visual FoxPro (.DBF/.PRG/.SCX), extracción de relaciones y especificación de arquitectura moderna en SQL.",
    challenge:
      "Sistemas críticos operando sobre tecnología sin soporte ni documentación técnica presentaban riesgo inminente de obsolescencia y pérdida de conocimiento institucional.",
    approach: [
      "Inspección detallada de código fuente, formularios y tablas relacionales heredadas (.DBF/.CDX).",
      "Documentación de validaciones implícitas, diseño del nuevo modelo entidad-relación SQL y hoja de ruta de migración web."
    ],
    outcomes: [
      "Preservación íntegra de la lógica de negocio sin interrumpir la operación vigente.",
      "Especificaciones claras para el desarrollo de la nueva generación del sistema."
    ],
    stack: ["Visual FoxPro", "Ingeniería Inversa", "SQL Relacional", "Modelado de Datos", "Arquitectura Web"]
  },
  {
    id: "estrategia-foss-contratacion-tic",
    priority: 20,
    featured: false,
    highlightBadge: "Gobierno & Contratos TI",
    status: "active",
    period: "2026 · En Gestión Continua",
    category: "Estrategia & Gestión TIC",
    categoryKey: "gov",
    context: "Planificación & Compras Públicas",
    title: "Estrategia Software Libre (FOSS), TDRs y Administración de Contratos TIC",
    impactMetric: "Control SLA · 4 Contratos Críticos",
    businessValue:
      "Estructuró técnicamente la transición gradual hacia software libre (ONLYOFFICE/RustDesk) y administró la ejecución contractual, entregas y pagos de servicios TI críticos.",
    shortSummary:
      "Estudios de viabilidad técnica/económica FOSS, Términos de Referencia (TDR), estudios de mercado, reformas POA y administración de órdenes de compra TIC.",
    challenge:
      "Optimizar presupuesto frente a altos costos de licenciamiento y garantizar blindaje técnico, cumplimiento de SLA y recepción conforme en contratos tecnológicos.",
    approach: [
      "Evaluación comparativa de alternativas abiertas (ONLYOFFICE, RustDesk auto-alojado, utilitarios FOSS), pruebas con escáneres/plataformas y manuales de usuario.",
      "Elaboración de TDRs, estudios de mercado, evaluación de riesgos cloud para BI (On-Premises Gateway) y administración contractual de Internet, Antivirus, Power BI y Google Workspace."
    ],
    outcomes: [
      "Hoja de ruta ejecutable para ahorro en renovaciones de licenciamiento comercial.",
      "Fiscalización documental rigurosa de SLAs, capacitaciones y entregas técnicas."
    ],
    stack: ["TDR & Estudios de Mercado", "Administración Contratos", "ONLYOFFICE / RustDesk", "Power BI Security", "Reformas POA"]
  },
  {
    id: "banco-cero-papel-bi",
    priority: 21,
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
    id: "homelab-hibrido-multisede",
    priority: 22,
    featured: false,
    highlightBadge: "I+D & Laboratorio",
    status: "active",
    period: "2026 · Continuo",
    category: "Infraestructura & Cloud",
    categoryKey: "infra",
    context: "Arquitectura Híbrida & Ciberseguridad",
    title: "Laboratorio Híbrido Multisede (Homelab) con WireGuard, Proxmox y Docker",
    impactMetric: "Validación Pre-Producción 0 Riesgos",
    businessValue:
      "Permitió ensayar actualizaciones mayores de hipervisores, stacks de contenedores y escenarios de ciberseguridad defensiva en ambiente aislado antes de pasar a producción.",
    shortSummary:
      "Infraestructura propia distribuida geográficamente e interconectada vía túneles cifrados WireGuard, integrando virtualización, almacenamiento NAS y microservicios Docker.",
    challenge:
      "Contar con un entorno experimental fiel a producción para validar cambios críticos y documentar procedimientos sin poner en riesgo servicios institucionales.",
    approach: [
      "Interconexión punto a punto cifrada mediante VPN WireGuard entre nodos físicos distribuidos.",
      "Despliegue de nodos Proxmox VE, almacenamiento en red (NAS/NFS), contenedores Docker y documentación controlada con control de versiones."
    ],
    outcomes: [
      "Reducción de fallos en pases a producción gracias a pruebas previas de contingencia y rollback.",
      "Plataforma continua de investigación práctica y mejora técnica."
    ],
    stack: ["WireGuard VPN", "Proxmox VE", "Docker", "NAS / NFS", "Linux", "Ciberseguridad Defensiva"]
  },
  {
    id: "banco-diagnostico-salas-vip-poly",
    priority: 23,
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
  },
  {
    id: "wayru-inventario-openwrt",
    priority: 24,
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
    priority: 25,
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
  }
];
