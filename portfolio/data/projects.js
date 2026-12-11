/**
 * ============================================================================
 * MÓDULO DE PROYECTOS E HITOS DESTACADOS (ORDENADOS POR IMPORTANCIA E IMPACTO)
 * ============================================================================
 * Ordenados estratégicamente de mayor a menor impacto operativo, económico,
 * de seguridad y de transformación digital (100% verificables, sin datos sensibles).
 */

window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.projects = [
  // ==========================================================================
  // TOP 10 HITOS ESTRELLA — ORDENADOS POR IMPACTO ESTRATÉGICO Y VALOR REAL
  // ==========================================================================
  {
    id: "banco-ecosistema-cero-papel",
    featured: true,
    rank: 1,
    category: "Desarrollo & Integraciones",
    categoryKey: "dev",
    context: "Entorno Bancario · SoftwareOne",
    title: "Ecosistema \"Cero Papel\": Digitalización Documental con Costo Cero",
    impactMetric: "3,841 Páginas Digitales · 7,682 Impresiones Evitadas",
    businessValue:
      "Eliminó cuellos de botella en actas físicas de activos, aceleró el cierre de tickets y generó trazabilidad 100% digital sin gastar un dólar adicional en licenciamiento.",
    shortSummary:
      "Arquitectura Low-Code en Microsoft 365 (Power Apps, SharePoint Online sin Dataverse y Power Automate) que digitalizó entregas, recepciones e informes técnicos con firma manuscrita.",
    challenge:
      "Los procesos de entrega-recepción de activos tecnológicos, informes técnicos de mantenimiento, préstamos y movimientos de inventario dependían de formularios impresos, generando demoras en el cierre de tickets y falta de trazabilidad en tiempo real.",
    approach: [
      "Diseño de aplicación multiplataforma en Power Apps (Canvas) alineada a la identidad corporativa, con formularios dinámicos por tipo de acta, validaciones obligatorias y captura de firmas manuscritas digitales mediante Pen Input.",
      "Modelado relacional en listas de SharePoint Online indexadas para superar el límite de delegación (>2,000 registros) sin requerir Dataverse ni conectores Premium.",
      "Orquestación en Power Automate convirtiendo plantillas con firmas Base64 a PDF bloqueado contra edición mediante OneDrive for Business, con notificación automática por Outlook 365 y manejo de errores en bloques Scope (Try-Catch)."
    ],
    outcomes: [
      "3,841 páginas generadas digitalmente y 7,682 impresiones evitadas (corte abril 2026).",
      "Costo cero en licenciamiento adicional aprovechando Microsoft 365 estándar.",
      "Trazabilidad documental centralizada y reducción directa en tiempos de cierre operativo de tickets."
    ],
    stack: ["Power Apps (Canvas)", "Power Automate", "SharePoint Online", "OneDrive PDF", "Outlook 365", "Pen Input"]
  },
  {
    id: "banco-hardening-staging-vbscript",
    featured: true,
    rank: 2,
    category: "Ciberseguridad & IAM",
    categoryKey: "sec",
    context: "Entorno Bancario · SoftwareOne",
    title: "Suite Nativa de Hardening, Integridad SHA-256 y Auditoría HTML",
    impactMetric: "4.5h → 1h 50m por Equipo · Hardening en 5 min",
    businessValue:
      "Redujo en más de la mitad el tiempo de entrega de cada equipo corporativo, cumpliendo estrictas políticas bancarias sin depender de software externo ni PowerShell.",
    shortSummary:
      "Automatización de alistamiento (staging) y endurecimiento bancario en VBScript/Batch respetando GPOs restrictivas, con validación SHA-256 (certutil) y reporte HTML auditable.",
    challenge:
      "Las Políticas de Grupo (GPO) restringían PowerShell (.ps1) y ejecutables externos en estaciones de usuarios finales, mientras la preparación y endurecimiento manual de cada equipo tomaba 4.5 horas.",
    approach: [
      "Desarrollo de scripts modulares sobre motores nativos de Windows (VBScript / WSH y Batch / CMD) sin dependencias externas.",
      "Automatización de claves de registro de seguridad, bloqueo por inactividad, restricción de puertos USB, auditoría del grupo local Administradores y verificación de agentes (antivirus/EDR, VPN, BitLocker y gestión remota).",
      "Validación criptográfica de hashes SHA-256 mediante certutil para verificar integridad de instaladores y paquetes.",
      "Compilación automática de un reporte autocontenido en HTML/CSS con indicadores CUMPLE / NO CUMPLE adjunto como evidencia al acta digital."
    ],
    outcomes: [
      "Reducción comprobada del tiempo total de alistamiento de 4.5 horas a 1 hora y 50 minutos por equipo.",
      "Fase de hardening y verificación reducida a 5 minutos con evidencia técnica auditable."
    ],
    stack: ["VBScript (WSH)", "Batch / CMD", "certutil (SHA-256)", "Windows Registry", "BitLocker CLI", "HTML5 / CSS3"]
  },
  {
    id: "banco-mapeador-firmas-edge",
    featured: true,
    rank: 3,
    category: "Desarrollo & Integraciones",
    categoryKey: "dev",
    context: "Entorno Bancario · SoftwareOne",
    title: "Extensión Nativa Microsoft Edge: Mapeador Visual de Firmas PDF",
    impactMetric: "100% Client-Side · Cero Fuga de Documentos",
    businessValue:
      "Evitó que formatos oficiales bancarios se subieran a herramientas web externas, resolviendo en segundos el mapeo exacto de firmas digitales dentro del navegador.",
    shortSummary:
      "Extensión desarrollada en JavaScript (ES6+) con PDF.js y pdf-lib para mapear coordenadas exactas (X, Y) sobre formatos PDF oficiales directamente en la memoria del navegador.",
    challenge:
      "Configurar coordenadas exactas para insertar firmas digitales automatizadas en formatos PDF oficiales del banco sin utilizar herramientas web de terceros que expusieran documentos internos.",
    approach: [
      "Desarrollo de extensión nativa para Microsoft Edge (Chromium / Manifest V3) en JavaScript (ES6+), HTML5 y CSS3.",
      "Integración local de PDF.js (renderizado visual en canvas interactivo) y pdf-lib (manipulación e inserción precisa de capas de firma).",
      "Procesamiento 100% client-side en memoria local, sin telemetría ni envío de archivos hacia servidores externos."
    ],
    outcomes: [
      "Eliminación total de riesgos de fuga de documentos bancarios hacia servicios web externos.",
      "Precisión milimétrica en el mapeo de coordenadas (X, Y) para las plantillas automatizadas de Power Automate."
    ],
    stack: ["JavaScript (ES6+)", "Edge Extension (MV3)", "PDF.js", "pdf-lib", "HTML5 / CSS3", "Client-Side Security"]
  },
  {
    id: "ecosistema-rmm-edid",
    featured: true,
    rank: 4,
    category: "Observabilidad & RMM",
    categoryKey: "rmm",
    context: "Gestión Centralizada de Endpoints",
    title: "Plataforma RMM Corporativa e Inventario Automatizado de Hardware (EDID)",
    impactMetric: "Control Centralizado + Auditoría EDID",
    businessValue:
      "Sustituyó levantamientos manuales propensos a error por un inventario técnico exacto de hardware, monitores y software desplegado automáticamente vía GPO.",
    shortSummary:
      "Despliegue desatendido de agentes RMM mediante GPO de Active Directory y motor PowerShell para decodificación binaria EDID de monitores y saneamiento de software.",
    challenge:
      "Ausencia de visibilidad centralizada sobre el parque de estaciones de trabajo y procesos manuales lentos para verificar inventario de hardware, monitores duales y software instalado.",
    approach: [
      "Despliegue de servidor Tactical RMM con autenticación de doble factor (2FA/TOTP) y control basado en roles (RBAC).",
      "Implementación desatendida de agentes vía Directivas de Grupo (GPO) y scripts en PowerShell.",
      "Desarrollo de script PowerShell que consulta WMI/CIM y decodifica bloques binarios EDID para extraer fabricante, modelo y número de serie exacto de pantallas y hardware.",
      "Automatización de desinstalación silenciosa de agentes de inventario obsoletos y software no autorizado."
    ],
    outcomes: [
      "Consola centralizada de monitoreo, inventario técnico y soporte remoto sin interrumpir al usuario.",
      "Trazabilidad exacta de monitores y componentes frente a controles de activos fijos."
    ],
    stack: ["Tactical RMM", "PowerShell", "WMI/CIM", "EDID Parser", "Active Directory GPO", "2FA/TOTP"]
  },
  {
    id: "banco-analitica-powerbi-office-scripts",
    featured: true,
    rank: 5,
    category: "Observabilidad & RMM",
    categoryKey: "rmm",
    context: "Entorno Bancario · SoftwareOne",
    title: "Analítica Operacional VIP, Sostenibilidad y Office Scripts (TypeScript)",
    impactMetric: "BI Gerencial · Control SLA & Huella CO₂",
    businessValue:
      "Convirtió registros operativos dispersos en tableros ejecutivos en tiempo real para medir SLA (< 1h), carga por sede y ahorro ambiental del programa Cero Papel.",
    shortSummary:
      "Dashboards ejecutivos en Power BI (DAX) conectados a SharePoint y libros maestros en Excel Online automatizados con Office Scripts (TypeScript).",
    challenge:
      "La gerencia requería visibilidad sobre atenciones en sitio y soporte VIP, cumplimiento de SLA e impacto ambiental del programa \"Cero Papel\", superando cuellos de botella al cruzar grandes volúmenes históricos de tickets.",
    approach: [
      "Construcción de modelo semántico en Power BI con medidas DAX (YTD, DATEADD, SAMEPERIODLASTYEAR, RANKX) evaluando productividad técnica, incidencias por torre/piso/agencia y SLAs.",
      "Implementación de panel de sostenibilidad midiendo hojas ahorradas, kilogramos de papel evitados, litros de agua conservados y reducción estimada de CO₂.",
      "Desarrollo de scripts programados en Office Scripts (TypeScript) sobre Excel Online orquestados con Power Automate para limpiar formatos, deduplicar y normalizar fechas automáticamente."
    ],
    outcomes: [
      "Visibilidad gerencial continua de indicadores operativos VIP y cumplimiento de SLA (< 1 hora).",
      "Eliminación de tareas manuales de limpieza y consolidación de reportes históricos."
    ],
    stack: ["Power BI", "DAX", "Office Scripts (TypeScript)", "Excel Online", "Power Automate", "SharePoint Online"]
  },
  {
    id: "portal-autogestion-ad",
    featured: true,
    rank: 6,
    category: "Desarrollo & Integraciones",
    categoryKey: "dev",
    context: "Identidad Corporativa",
    title: "Portal Web de Autogestión de Identidad Corporativa (AD/LDAP)",
    impactMetric: "Autoservicio Seguro vía LDAPS",
    businessValue:
      "Descongestionó la mesa de ayuda de solicitudes rutinarias al permitir que cada usuario actualice su contraseña, extensión y foto directamente contra el directorio.",
    shortSummary:
      "Aplicación web interna conectada de forma cifrada al Directorio Activo para autogestión segura de credenciales y datos de contacto.",
    challenge:
      "La mesa de soporte recibía requerimientos recurrentes para cambios de contraseña, actualización de extensiones telefónicas y fotografías de perfil en el directorio corporativo.",
    approach: [
      "Desarrollo de aplicativo web ligero desplegado en intranet para consulta y edición autorizada.",
      "Integración directa mediante protocolo cifrado LDAPS contra el controlador de dominio corporativo.",
      "Validación de identidad del usuario autenticado y cumplimiento de políticas de complejidad de contraseñas."
    ],
    outcomes: [
      "Autogestión segura disponible para los usuarios sin intervención manual del equipo de TI.",
      "Datos de contacto y perfiles del directorio institucional actualizados de forma continua."
    ],
    stack: ["LDAPS (636)", "Active Directory", "Web Backend", "HTML5 / CSS3", "JavaScript"]
  },
  {
    id: "suite-colaborativa-onpremise",
    featured: true,
    rank: 7,
    category: "Infraestructura & Cloud",
    categoryKey: "infra",
    context: "Infraestructura On-Premise",
    title: "Suite Colaborativa Privada On-Premise en Contenedores + LDAPS",
    impactMetric: "100% Soberanía de Datos · Auth Unificada",
    businessValue:
      "Brindó herramientas modernas de colaboración (calendarios, Kanban y tareas) sin exponer datos fuera de la red interna ni depender de suscripciones cloud.",
    shortSummary:
      "Despliegue modular en Docker Compose (Nextcloud Hub, PostgreSQL 16, Redis y Nginx) sobre virtualización Proxmox VE, integrado vía LDAPS al Directorio Activo.",
    challenge:
      "Habilitar herramientas modernas de colaboración (calendarios, tableros Kanban y gestión de tareas) bajo control interno absoluto sin depender de servicios en la nube pública.",
    approach: [
      "Aprovisionamiento de máquina virtual optimizada sobre hipervisor KVM/Proxmox con red segmentada.",
      "Orquestación en capas mediante Docker Compose: aplicación colaborativa, PostgreSQL 16, caché Redis y proxy inverso Nginx.",
      "Integración de autenticación mediante LDAP sobre SSL (LDAPS) contra el Directorio Activo y notificaciones vía SMTP."
    ],
    outcomes: [
      "Soberanía y resguardo interno de la información colaborativa con acceso mediante credenciales corporativas únicas.",
      "Arquitectura modular documentada por fases con respaldos automatizados."
    ],
    stack: ["Docker Compose", "Nextcloud Hub", "PostgreSQL 16", "Redis", "Nginx", "Proxmox VE", "LDAPS"]
  },
  {
    id: "telemetry-impresion-linux",
    featured: true,
    rank: 8,
    category: "Observabilidad & RMM",
    categoryKey: "rmm",
    context: "Servicios Linux & Ahorro",
    title: "Dashboard de Telemetría de Impresión en Tiempo Real (API + Rocky Linux)",
    impactMetric: "Producción On-Premise · Consulta en Vivo",
    businessValue:
      "Eliminó la dependencia de proveedores externos para auditar impresiones y reforzó la confidencialidad mediante liberación segura Find-Me Printing e impresión móvil.",
    shortSummary:
      "Integración directa vía API con servidor de impresión corporativo (PaperCut MF), desplegada en producción sobre Rocky Linux.",
    challenge:
      "Dependencia externa para obtener métricas de impresión actualizadas, falta de impresión desde dispositivos móviles y exposición de documentos impresos en bandejas compartidas.",
    approach: [
      "Consumo directo de interfaces API del servidor de impresión corporativo para extraer eventos y estadísticas en tiempo real.",
      "Despliegue en servidor de producción Rocky Linux con esquema de respaldo preventivo.",
      "Soporte a colas seguras (Find-Me Printing) e impresión inalámbrica desde dispositivos Android/iOS."
    ],
    outcomes: [
      "Visibilidad instantánea de consumos de impresión por usuario y departamento.",
      "Control de privacidad en entrega de documentos impresos y autonomía operativa."
    ],
    stack: ["PaperCut API", "Rocky Linux", "Python / Web", "Find-Me Printing", "Active Directory", "IPP"]
  },
  {
    id: "herramienta-nativa-netdisco-csharp",
    featured: true,
    rank: 9,
    category: "Desarrollo & Integraciones",
    categoryKey: "dev",
    context: "Diagnóstico de Red",
    title: "Herramienta Nativa Portable de Rastreo de Red en C# / .NET",
    impactMetric: "Ejecutable Único · Cero Dependencias",
    businessValue:
      "Aceleró la respuesta de soporte en sitio al convertir múltiples scripts dispersos en un solo ejecutable portable que ubica puerto físico de switch y usuario activo.",
    shortSummary:
      "Consolidación de scripts heterogéneos (.bat, .ps1, .py) en un ejecutable nativo compilado conectado a Netdisco.",
    challenge:
      "El equipo de soporte utilizaba múltiples scripts separados difíciles de distribuir en distintos equipos para ubicar puertos de red y usuarios conectados durante incidentes.",
    approach: [
      "Reingeniería de los flujos previos en una aplicación nativa compilada en C# / .NET.",
      "Integración con Netdisco para resolver direcciones IP y MAC hacia el switch y puerto exacto.",
      "Incorporación de descubrimiento remoto del usuario con sesión activa en el equipo consultado."
    ],
    outcomes: [
      "Carpeta portable autocontenida ejecutable de forma nativa en estaciones Windows sin instalar Python ni librerías adicionales.",
      "Reducción del tiempo de diagnóstico físico y lógico de puertos de red en sitio."
    ],
    stack: ["C# / .NET", "Netdisco API", "Active Directory", "Networking L2/L3", "Portable CLI"]
  },
  {
    id: "banco-diagnostico-salas-vip-poly",
    featured: true,
    rank: 10,
    category: "Redes & QoS",
    categoryKey: "net",
    context: "Entorno Bancario · SoftwareOne",
    title: "Diagnóstico Automatizado de Salas Ejecutivas VIP (Poly Studio)",
    impactMetric: "Continuidad Directivos · SLA < 1h",
    businessValue:
      "Aseguró la continuidad sin interrupciones de sesiones directivas de nivel C mediante validación preventiva automatizada de red, puertos y codecs.",
    shortSummary:
      "Estandarización de scripts ligeros de verificación de red, puertos de Teams Rooms / Zoom y emparejamiento para codecs Poly Studio X50/X52 y TC8/TC10.",
    challenge:
      "Garantizar operatividad inmediata en salas de directorio y espacios ejecutivos VIP antes de sesiones críticas, donde incidencias de red o emparejamiento afectaban directamente a ejecutivos nivel C.",
    approach: [
      "Scripts rápidos de validación ICMP/TCP desde la red corporativa hacia codecs Poly Studio X50/X52 y paneles táctiles Poly TC8/TC10.",
      "Verificación automatizada de puertos para Microsoft Teams Rooms / Zoom, resolución DNS interna, periféricos USB/HDMI y versiones de firmware aprobadas."
    ],
    outcomes: [
      "Diagnóstico preventivo ágil manteniendo tiempos de resolución (SLA) inferiores a 1 hora en soporte VIP.",
      "Estandarización operativa para el equipo de atención en salas ejecutivas."
    ],
    stack: ["Poly Studio X50/X52", "Poly TC8/TC10", "Microsoft Teams Rooms", "ICMP/TCP Diagnostics", "ITIL v4"]
  },

  // ==========================================================================
  // PROYECTOS COMPLEMENTARIOS (Redes, Telecom, Ciberseguridad y Gestión)
  // ==========================================================================
  {
    id: "optimizacion-qos-forense-firewall",
    featured: false,
    category: "Ciberseguridad & IAM",
    categoryKey: "sec",
    context: "Seguridad Perimetral",
    title: "Optimización QoS (Traffic Shaping) y Análisis Forense en Firewall NGFW",
    impactMetric: "Control de Saturación WAN & VIPs",
    businessValue:
      "Estabilizó el enlace de Internet en horas pico al detectar tráfico anómalo en políticas públicas y limitar acaparamiento de ancho de banda por sesión.",
    shortSummary:
      "Diagnóstico en CLI de sesiones activas y Virtual IPs, depuración de tráfico anómalo y ajuste de políticas Traffic Shaping por sesión/usuario.",
    challenge:
      "Saturación recurrente del enlace WAN provocada por tráfico anómalo en políticas públicas (VIPs) y estaciones individuales que superaban el límite asignado mediante múltiples sesiones simultáneas.",
    approach: [
      "Análisis forense en FortiOS (CLI packet sniffing, tablas de sesiones, FortiView y flujos NAT).",
      "Depuración de objetos publicados, cierre de puertos innecesarios y fortalecimiento de perfiles IPS y control de aplicaciones.",
      "Ajuste técnico de perfiles de Traffic Shaping por IP y sesión para distribución equitativa de ancho de banda."
    ],
    outcomes: [
      "Eliminación de cuellos de botella en horas pico y control efectivo de consumo por estación.",
      "Documentación técnica ejecutiva respaldando las políticas de optimización implementadas."
    ],
    stack: ["Fortinet FortiOS", "Traffic Shaping / QoS", "FortiView", "IPS", "Packet Sniffing", "VIPs / NAT"]
  },
  {
    id: "accesos-wifi-temporales-aislamiento",
    featured: false,
    category: "Redes & QoS",
    categoryKey: "net",
    context: "Redes Inalámbricas",
    title: "Sistema de Accesos Wi-Fi Temporales y Aislamiento de Red de Invitados",
    impactMetric: "Aislamiento VLAN/ACL · Autoservicio",
    businessValue:
      "Eliminó la exposición de la red interna hacia visitantes y automatizó la entrega de credenciales temporales con caducidad programada.",
    shortSummary:
      "Aplicativo web en Apps Script para generación automatizada de credenciales temporales, respaldado por segmentación VLAN/ACL en controladora inalámbrica.",
    challenge:
      "La emisión manual de cuentas Wi-Fi temporales generaba demoras y dejaba credenciales activas sin expiración, mientras se requería aislar estrictamente la red de invitados de la red corporativa.",
    approach: [
      "Segmentación por VLANs 802.1Q, listas de control de acceso (ACLs) y ajuste de canales RF (2.4/5 GHz) en controladora Cisco WLC.",
      "Desarrollo de aplicativo web responsivo para generar credenciales temporales con vigencia limitada, registro de auditoría y notificación automática por correo."
    ],
    outcomes: [
      "Aislamiento completo de la red de invitados impidiendo visibilidad hacia segmentos internos.",
      "Autoservicio ágil y ordenado para eventos y visitas oficiales."
    ],
    stack: ["Cisco WLC", "VLANs 802.1Q", "ACLs", "Google Apps Script", "JavaScript", "Captive Portal"]
  },
  {
    id: "sensores-wifi-auditoria-isp",
    featured: false,
    category: "Redes & QoS",
    categoryKey: "net",
    context: "Telemetría & SLA",
    title: "Sensores Distribuidos de Salud Wi-Fi y Auditoría de SLA ISP",
    impactMetric: "Telemetría Continua · Evidencia SLA",
    businessValue:
      "Aportó evidencia cronológica irrefutable ante caídas del proveedor de Internet y permitió detectar zonas de degradación Wi-Fi antes de recibir reclamos.",
    shortSummary:
      "Nodos sensores ligeros en Linux por piso para pruebas sintéticas Wi-Fi y motor automatizado de auditoría continua de caídas de Internet.",
    challenge:
      "Dificultad para replicar microcortes inalámbricos intermitentes y falta de registro cronológico objetivo ante interrupciones atribuidas por el proveedor a la red interna.",
    approach: [
      "Implementación de clientes sensores Linux ejecutando pruebas periódicas de señal (RSSI/SNR), latencia y rendimiento (iPerf3).",
      "Desarrollo de script de sondeo multi-destino (ICMP + DNS) con marcas de tiempo precisas y reportes automáticos en HTML/CSV."
    ],
    outcomes: [
      "Detección temprana de anomalías de cobertura inalámbrica por sector.",
      "Evidencia técnica cronológica verificable para gestión y fiscalización de SLAs con proveedores ISP."
    ],
    stack: ["Linux Sensors", "Python", "PowerShell", "iPerf3", "ICMP/DNS Telemetry", "Reportes HTML"]
  },
  {
    id: "wayru-inventario-openwrt",
    featured: false,
    category: "Redes & QoS",
    categoryKey: "net",
    context: "Telecomunicaciones · Wayru",
    title: "Control de Activos en Despliegue de Fibra e Investigación OpenWRT",
    impactMetric: "Trazabilidad Campo + Firmware Abierto",
    businessValue:
      "Aseguró el control de activos durante despliegues de fibra óptica y exploró capacidades de minería de datos directamente sobre firmware abierto OpenWRT.",
    shortSummary:
      "Sistema de inventario personalizado para despliegues de fibra óptica e investigación en firmware OpenWRT para Access Points.",
    challenge:
      "Necesidad de llevar trazabilidad precisa de activos durante despliegues de red de fibra y explorar capacidades avanzadas de recolección de datos directamente sobre firmware abierto en APs.",
    approach: [
      "Diseño e implementación de sistema de inventario adaptado al flujo operativo de despliegue de fibra óptica.",
      "Investigación y pruebas sobre firmware OpenWRT en puntos de acceso para habilitar funcionalidades de extracción y minería de datos."
    ],
    outcomes: [
      "Control estructurado de activos de telecomunicaciones en campo.",
      "Base técnica validada para telemetría en dispositivos inalámbricos basados en OpenWRT."
    ],
    stack: ["OpenWRT", "Fibra Óptica", "Gestión de Activos", "Telecomunicaciones", "Minería de Datos"]
  },
  {
    id: "kriptos-assessments-python-mongodb",
    featured: false,
    category: "Desarrollo & Integraciones",
    categoryKey: "dev",
    context: "Ciberseguridad · Kriptos",
    title: "Automatización de Assessments de Ciberseguridad con Python y MongoDB",
    impactMetric: "Automatización Analítica NoSQL",
    businessValue:
      "Agilizó la entrega de reportes operativos de clasificación de información para clientes al automatizar análisis manuales repetitivos.",
    shortSummary:
      "Scripts en Python (Google Colab) para automatizar Assessments de clasificación de información y reportes operativos sobre MongoDB.",
    challenge:
      "El procesamiento manual de resultados de Assessments de clasificación de información requería consolidación repetitiva de datos desde estructuras NoSQL.",
    approach: [
      "Desarrollo de scripts en Python (Google Colab) para automatizar el análisis y procesamiento de Assessments de clasificación.",
      "Consulta y manejo de bases de datos MongoDB para construir reportes operativos orientados a Customer Operations."
    ],
    outcomes: [
      "Agilización del procesamiento analítico de evaluaciones para clientes.",
      "Estandarización en la generación de reportes operativos desde MongoDB."
    ],
    stack: ["Python", "Google Colab", "MongoDB (NoSQL)", "Clasificación de Datos", "Reportes Operativos"]
  },
  {
    id: "sso-keycloak-vuejs",
    featured: false,
    category: "Ciberseguridad & IAM",
    categoryKey: "sec",
    context: "Identidad Digital",
    title: "Arquitectura de Identidad Centralizada (SSO) con Keycloak y Vue.js",
    impactMetric: "OIDC / OAuth 2.0 + PKCE",
    businessValue:
      "Unificó el acceso seguro a múltiples aplicaciones bajo Single Sign-On, desacoplando la gestión de identidades de la lógica de negocio.",
    shortSummary:
      "Despliegue de Keycloak como proveedor de identidades centralizado (IdP) integrado con clientes frontend en Vue.js bajo flujo Authorization Code + PKCE.",
    challenge:
      "Unificar la autenticación de aplicaciones web internas evitando credenciales aisladas y elevando la seguridad mediante estándares modernos de federación.",
    approach: [
      "Parametrización de Keycloak en contenedores gestionando realms, clientes, roles y tokens JWT.",
      "Integración en frontend Vue.js implementando flujo OpenID Connect con PKCE y refresco seguro de sesión."
    ],
    outcomes: [
      "Inicio de sesión único (SSO) desacoplado de la lógica de negocio de cada aplicación.",
      "Control centralizado de roles y políticas de acceso."
    ],
    stack: ["Keycloak", "OIDC / OAuth 2.0", "PKCE", "JWT", "Vue.js", "Docker"]
  },
  {
    id: "vpn-ipsec-linux-ad-gpo",
    featured: false,
    category: "Infraestructura & Cloud",
    categoryKey: "infra",
    context: "Conectividad & Directorio",
    title: "Conectividad Segura (VPN IPsec/SSL), Integración Linux-AD y Gobierno GPO",
    impactMetric: "Infraestructura Multiplataforma Segura",
    businessValue:
      "Extendió la vida útil de equipos antiguos mediante Linux unido al dominio corporativo y aseguró conectividad remota cifrada sincronizada con Active Directory.",
    shortSummary:
      "Túneles VPN IPsec IKEv2 interinstitucionales, acceso remoto Pre-Logon, unión de estaciones Linux al dominio Windows (SSSD/Kerberos) e higiene automatizada en AD.",
    challenge:
      "Integrar de forma segura sedes externas, teletrabajo, equipos de bajos recursos migrados a Linux y garantizar la higiene y cumplimiento de políticas GPO en estaciones de trabajo.",
    approach: [
      "Configuración de túneles IPsec IKEv2 (AES-256) y clientes VPN SSL Pre-Logon integrados con LDAPS.",
      "Unión de estaciones Linux Mint al dominio corporativo mediante SSSD, Realmd y Kerberos, más auditoría segura LDAPS de cuentas deshabilitadas.",
      "Despliegue de GPOs de bloqueo por inactividad (2 min) y distribución multimedia mediante caché local en PowerShell."
    ],
    outcomes: [
      "Autenticación unificada multiplataforma (Windows/Linux) bajo Active Directory.",
      "Alineación operativa con controles de seguridad de la información y reutilización de hardware legado."
    ],
    stack: ["FortiGate IPsec/SSL", "Linux Mint", "SSSD / Kerberos", "Active Directory GPO", "PowerShell", "LDAPS"]
  },
  {
    id: "virtualizacion-observabilidad-gestion-tic",
    featured: false,
    category: "Estrategia & Gestión TIC",
    categoryKey: "gov",
    context: "Gobierno & Continuidad TI",
    title: "Virtualización Proxmox, Observabilidad (Uptime Kuma/Gitea) y Contratación TIC",
    impactMetric: "Gobernanza + Continuidad Operativa",
    businessValue:
      "Aseguró la continuidad de servicios críticos, resguardó la propiedad intelectual del código interno y blindó técnicamente procesos de adquisición y contratos.",
    shortSummary:
      "Actualización controlada de hipervisores Proxmox VE, monitoreo 24/7 con Uptime Kuma, repositorio Git Gitea, estudios de Software Libre y administración de contratos TIC.",
    challenge:
      "Consolidar la continuidad operativa de servicios virtualizados, resguardar código fuente interno y estructurar procesos de contratación tecnológica técnicamente sólidos.",
    approach: [
      "Actualización mayor planificada de Proxmox VE, despliegue de Uptime Kuma en Docker (HTTP/DNS/SSL) y servidor Gitea integrado a AD.",
      "Elaboración de estudios de viabilidad de Software Libre (ONLYOFFICE/RustDesk), Términos de Referencia (TDR), estudios de mercado y reformas POA.",
      "Administración técnica de contratos de Internet, Business Intelligence (con evaluación de riesgos en nube), Firewall y Antivirus."
    ],
    outcomes: [
      "Custodia interna de repositorios técnicos y visibilidad en tiempo real del estado de servicios críticos.",
      "Sustento técnico y normativo completo para adquisiciones y fiscalización de proveedores TIC."
    ],
    stack: ["Proxmox VE", "Uptime Kuma", "Gitea", "TDR & Contratos TIC", "ONLYOFFICE / RustDesk", "ITSM"]
  }
];
