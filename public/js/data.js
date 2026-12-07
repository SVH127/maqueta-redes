// Concise, Visual-First Bilingual (EN / ES) Technical Database — Carl's Jr. & Hotel Elizabeth
window.MAQUETA_DATA = {
  ui: {
    en: {
      projectBadge: "TEAM #11 · CONTROL C + CTRL V",
      titleCJ: "Carl's Jr. — Garza Sada Branch (3D Network Infrastructure)",
      subCJ: "Primary Case · Dedicated MDF Room · 48 Wired Nodes",
      titleHotel: "Hotel Elizabeth — Ciudad Deportiva (6-Level 3D Network)",
      subHotel: "Complementary Case · Distributed Topology Across 6 Levels",
      btnSceneCJ: "🍔 Carl's Jr.",
      btnSceneHotel: "🏨 Hotel Elizabeth",
      btnCutaway: "🏢 Full Maqueta",
      btnRoomNSQK: "👁️ Inside SITE (360°)",
      btnOrderSim: "▶ POS Order Flow (OSI)",
      btnFailover: "⚡ ISP Failover Test",
      btnAlarms: "🔔 Alarms & Voceo",
      btnTerminal: "💻 SSH & CLI Tasks",
      railTitle: "Network Nodes",
      whatIsPrefix: "What is it? ",
      photoLabel: "📸 Visual Evidence (Click any image to zoom):",
      controlsHint: "Left-drag: Orbit 360°  |  WASD / Arrows: Walk  |  Scroll: Zoom  |  Top pills: Filter floors",
      alarmModalTitle: "Incident Alarm & Voceo Chime Simulator",
      alarmModalSub: "Click an event to trigger 3D visual alerts and real acoustic patterns:"
    },
    es: {
      projectBadge: "EQUIPO #11 · CONTROL C + CTRL V",
      titleCJ: "Carl's Jr. — Sucursal Garza Sada (Infraestructura 3D)",
      subCJ: "Caso Principal · Cuarto MDF Dedicado · 48 Nodos Cableados",
      titleHotel: "Hotel Elizabeth — Ciudad Deportiva (Red 3D en 6 Niveles)",
      subHotel: "Caso Complementario · Topología Distribuida en 6 Niveles",
      btnSceneCJ: "🍔 Carl's Jr.",
      btnSceneHotel: "🏨 Hotel Elizabeth",
      btnCutaway: "🏢 Maqueta Completa",
      btnRoomNSQK: "👁️ Entrar al SITE (360°)",
      btnOrderSim: "▶ Flujo Orden POS (OSI)",
      btnFailover: "⚡ Prueba Respaldo ISP",
      btnAlarms: "🔔 Alarmas y Voceo",
      btnTerminal: "💻 Consola SSH y CLI",
      railTitle: "Nodos de Red",
      whatIsPrefix: "¿Qué es? ",
      photoLabel: "📸 Evidencia Visual (Clic en cualquier imagen para ampliar):",
      controlsHint: "Clic izq: Girar 360°  |  WASD / Flechas: Caminar  |  Rueda: Zoom  |  Barra sup.: Filtrar pisos",
      alarmModalTitle: "Simulador de Alarmas y Timbrados de Voceo",
      alarmModalSub: "Haz clic en un evento para activar alertas visuales 3D y sonido real:"
    }
  },

  alarms: [
    {
      id: "fire",
      en: { name: "Smoke / Fire Alarm (NFPA 72 Temporal-3)", desc: "3 high-decibel pulses (>85 dB) + solid red sensor LED." },
      es: { name: "Alarma de Humo / Incendio (NFPA 72 Temporal-3)", desc: "3 pulsos acústicos (>85 dB) + LED rojo fijo en detector." }
    },
    {
      id: "intrusion",
      en: { name: "Intrusion / Unauthorized Access Siren", desc: "Dual-tone Hikvision siren triggered by door or stairwell PIR sensor." },
      es: { name: "Sirena de Intrusión / Acceso No Autorizado", desc: "Tono bitonal Hikvision activado por puerta del SITE o sensor PIR." }
    },
    {
      id: "panic",
      en: { name: "Silent Panic Button (Police Dispatch)", desc: "Zero room sound to protect staff; sends silent alert to police." },
      es: { name: "Botón de Pánico Silencioso (Policía)", desc: "Sin sonido en sucursal; envía alerta silenciosa directa a policía." }
    },
    {
      id: "ups_battery",
      en: { name: "UPS Blackout & Low-Battery Warning", desc: "Periodic beep on battery power; rapid beep below 20% charge." },
      es: { name: "Corte Eléctrico y Batería Baja en UPS", desc: "Pitido espaciado en respaldo y continuo al bajar de 20%." }
    },
    {
      id: "dingdong",
      en: { name: "SIP VoIP Pre-Announcement Chime", desc: "Standard commercial PA chime (~65 dB; not physically installed on-site)." },
      es: { name: "Timbrado Pre-Anuncio Voceo IP", desc: "Tono estándar de voceo SIP (~65 dB; no instalado en sucursales)." }
    }
  ],

  // =========================================================================
  // COMPANY 1: CARL'S JR. — GARZA SADA (9 CONCISE, VISUAL NODES)
  // =========================================================================
  carlsjr: [
    {
      id: "cj_rack",
      tag: "MDF · RACK",
      photos: ["img/cj_site_wide.jpg", "img/image13.jpeg", "img/image12.jpeg", "img/image2.jpeg"],
      camPos: [4.8, 8.2, 1.0],
      camTarget: [6.85, 6.8, -3.55],
      en: {
        badge: "MDF · RACK",
        name: "2-Post Main MDF Rack",
        zone: "Upstairs SITE",
        subtitle: "Central Telecommunications Enclosure · 48 Wired Nodes",
        whatIs: "Main Distribution Frame (MDF) rack bolted to the upstairs SITE floor, centralizing all branch network, server, CCTV, and power equipment.",
        visuals: [
          { src: "img/cj_site_wide.jpg", cap: "Wide view of SITE room: 2-post MDF rack & control desk" },
          { src: "img/image13.jpeg", cap: "2-post open rack, floor fan & safe inside SITE" },
          { src: "img/image12.jpeg", cap: "Restricted upstairs SITE access door & extinguisher" },
          { src: "img/image2.jpeg", cap: "Branch star-topology connection hierarchy" }
        ],
        bullets: [
          "<strong>Structure:</strong> Open black 2-post metal rack anchored to anti-slip gray floor with vertical/horizontal organizers.",
          "<strong>Environment:</strong> Dedicated locked room with white tile walls, floor fan cooling, and deep cleaning every 2 months.",
          "<strong>Capacity:</strong> Consolidates 48 active wired Cat6 drops in a central star topology."
        ],
        specs: [
          ["Enclosure", "2-Post Open Rack"],
          ["Topology", "Centralized Star"],
          ["Cooling", "Floor Fan (Cleaned q/2mo)"],
          ["Access", "Restricted SITE Room"]
        ]
      },
      es: {
        badge: "MDF · RACK",
        name: "Rack Principal MDF (2 Postes)",
        zone: "SITE Planta Alta",
        subtitle: " Bastidor Central de Telecomunicaciones · 48 Nodos",
        whatIs: "Bastidor principal (MDF) anclado al piso del cuarto SITE donde se concentran el cableado estructurado, switch, servidores, CCTV y respaldo eléctrico.",
        visuals: [
          { src: "img/cj_site_wide.jpg", cap: "Vista general del SITE: rack MDF de 2 postes y escritorio" },
          { src: "img/image13.jpeg", cap: "Rack abierto de 2 postes, ventilador de piso y caja fuerte" },
          { src: "img/image12.jpeg", cap: "Puerta restringida con letrero SITE y extintor" },
          { src: "img/image2.jpeg", cap: "Jerarquía de conexión en estrella de la sucursal" }
        ],
        bullets: [
          "<strong>Estructura:</strong> Rack metálico abierto de 2 postes fijado a suelo antiderrapante con organizadores de cable.",
          "<strong>Ambiente:</strong> Cuarto exclusivo cerrado con muros de azulejo, ventilación por ventilador de piso y limpieza bimestral.",
          "<strong>Capacidad:</strong> Centraliza los 48 nodos cableados de la sucursal en topología estrella."
        ],
        specs: [
          ["Bastidor", "Abierto de 2 Postes"],
          ["Topología", "Estrella Centralizada"],
          ["Clima / Mantto.", "Ventilador · Bimestral"],
          ["Acceso", "Cuarto SITE Restringido"]
        ]
      }
    },
    {
      id: "cj_router",
      tag: "WAN · ISP",
      photos: ["img/image13.jpeg", "img/image20.jpeg", "img/image2.jpeg"],
      camPos: [5.2, 7.2, -0.6],
      camTarget: [6.85, 6.65, -3.55],
      en: {
        badge: "WAN · ISP",
        name: "ZTE Fiber Router & ISP Failover",
        zone: "Rack Mid-Shelf",
        subtitle: "Telmex Primary FTTH + Totalplay Backup · DNS 8.8.8.8",
        whatIs: "Optical WAN gateway (ONT/Router) linking the branch LAN to external Internet, cloud backups, and payment processors.",
        visuals: [
          { src: "img/image20.jpeg", cap: "Network config: Static IPv4, Gateway & Google DNS 8.8.8.8" },
          { src: "img/image13.jpeg", cap: "WAN/LAN routing shelf inside the main rack" },
          { src: "img/image2.jpeg", cap: "Perimeter flow: Internet → Router → Firewall → Switch" }
        ],
        bullets: [
          "<strong>Dual ISP Redundancy:</strong> Dedicated Telmex fiber (350–500 Mbps) backed up by Totalplay for zero POS downtime.",
          "<strong>Core Services:</strong> Perimeter stateful firewall, NAT, guest DHCP, and Google Public DNS (<code>8.8.8.8</code>).",
          "<strong>Enterprise SLA:</strong> 99.5–99.9% availability target with 1–4 h critical response."
        ],
        specs: [
          ["Primary ISP", "Telmex 350–500 Mbps"],
          ["Backup ISP", "Totalplay Failover"],
          ["WAN Medium", "Single-Mode Fiber"],
          ["DNS / Gateway", "8.8.8.8 / ZTE ONT"]
        ]
      },
      es: {
        badge: "WAN · ISP",
        name: "Router Óptico ZTE y Enlaces ISP",
        zone: "Repisa Media del Rack",
        subtitle: "Telmex Primario FTTH + Respaldo Totalplay · DNS 8.8.8.8",
        whatIs: "Equipo frontera (ONT/Router óptico) que conecta la red local de la sucursal hacia Internet, servicios bancarios y respaldos en nube.",
        visuals: [
          { src: "img/image20.jpeg", cap: "Configuración IP estática, puerta de enlace y DNS 8.8.8.8" },
          { src: "img/image13.jpeg", cap: "Ubicación de enlace y distribución dentro del rack" },
          { src: "img/image2.jpeg", cap: "Flujo perimetral: Internet → Router → Firewall → Switch" }
        ],
        bullets: [
          "<strong>Doble Proveedor (Failover):</strong> Enlace principal en fibra óptica Telmex (350–500 Mbps) + respaldo automático Totalplay.",
          "<strong>Funciones de Red:</strong> Cortafuegos perimetral, NAT, DHCP para invitados y resolución DNS vía <code>8.8.8.8</code>.",
          "<strong>Continuidad:</strong> Evita caídas en cobro con tarjeta y facturación ante cortes de fibra exterior."
        ],
        specs: [
          ["ISP Principal", "Telmex 350–500 Mbps"],
          ["ISP Respaldo", "Totalplay"],
          ["Medio WAN", "Fibra Monomodo FTTH"],
          ["DNS / DHCP", "8.8.8.8 / Router ZTE"]
        ]
      }
    },
    {
      id: "cj_switch_patch",
      tag: "SWITCH · CAT6",
      photos: ["img/image14.jpeg", "img/image16.jpeg", "img/cj_site_wide.jpg"],
      camPos: [5.2, 8.3, -0.6],
      camTarget: [6.85, 7.85, -3.55],
      en: {
        badge: "SWITCH · CAT6",
        name: "Grandstream 48p Switch & Patch Panel",
        zone: "Rack Upper Rails",
        subtitle: "1000BASE-T Full-Duplex · PoE · Structured Cat6",
        whatIs: "Core Layer-2 managed switch and 48-port Cat6 patch panel providing Gigabit data and Power over Ethernet (PoE) to all branch devices.",
        visuals: [
          { src: "img/image14.jpeg", cap: "Grandstream 48-port PoE switch & horizontal cable managers" },
          { src: "img/image16.jpeg", cap: "Labeled 48-port Cat6 Patch Panel (ports D-18, D-24)" }
        ],
        bullets: [
          "<strong>Switching:</strong> 1 Grandstream 48-port Gigabit PoE managed switch via SSH (PuTTY); 0 unmanaged switches.",
          "<strong>Structured Cabling:</strong> Solid copper UTP Cat6 (250 MHz, T568B), Full-Duplex 4D-PAM5 at 1 Gbps.",
          "<strong>Port Labeling:</strong> Numbered patch ports mapped to wall faceplates across SITE, counter, and kitchen."
        ],
        specs: [
          ["Managed Switch", "Grandstream 48p PoE"],
          ["Patch Panel", "48-Port Cat6 (T568B)"],
          ["Transmission", "Full-Duplex · 1 Gbps"],
          ["Spare Ports", "3 Labeled Spares"]
        ],
        table: {
          headers: ["Ports", "Zone", "Connected Equipment"],
          rows: [
            ["01 – 14", "SITE Rack", "14 Production Servers"],
            ["15 – 16", "SITE Desk", "2 Admin Workstations"],
            ["17 – 27", "Counter/Kitchen", "POS Registers + KDS + HDMI"],
            ["28 – 32", "Ground Floor", "4 Printers + Aruba Wi-Fi AP"],
            ["33 – 44", "Branch Security", "Biometric + Hikvision Cameras"],
            ["48", "WAN Uplink", "ZTE Fiber Router"]
          ]
        }
      },
      es: {
        badge: "SWITCH · CAT6",
        name: "Switch Grandstream 48p y Patch Panel",
        zone: "Parte Superior del Rack",
        subtitle: "1000BASE-T Full-Duplex · PoE · Cableado Cat6",
        whatIs: "Switch central administrable de Capa 2 y panel de parcheo Cat6 que distribuyen datos Gigabit y energía PoE a toda la sucursal.",
        visuals: [
          { src: "img/image14.jpeg", cap: "Switch Grandstream 48p PoE y organizadores horizontales" },
          { src: "img/image16.jpeg", cap: "Patch Panel Cat6 de 48 puertos etiquetado (D-18, D-24)" }
        ],
        bullets: [
          "<strong>Conmutación:</strong> 1 Switch administrable Grandstream de 48 puertos PoE por SSH (PuTTY); 0 switches no administrables.",
          "<strong>Cableado Estructurado:</strong> UTP Cat6 sólido (250 MHz, norma T568B), transmisión Full-Duplex a 1 Gbps.",
          "<strong>Identificación:</strong> Puertos rotulados del Patch Panel hacia los faceplates de piso."
        ],
        specs: [
          ["Switch Central", "Grandstream 48p PoE"],
          ["Patch Panel", "48 Puertos Cat6"],
          ["Transmisión", "Full-Duplex · 1 Gbps"],
          ["Puertos Libres", "3 de Reserva"]
        ],
        table: {
          headers: ["Puertos", "Zona", "Equipo Conectado"],
          rows: [
            ["01 – 14", "Rack SITE", "14 Servidores de Producción"],
            ["15 – 16", "Escritorio SITE", "2 Equipos Administrativos"],
            ["17 – 27", "Mostrador/Cocina", "Cajas POS + Pantallas KDS/Menú"],
            ["28 – 32", "Planta Baja", "4 Impresoras + AP Aruba Wi-Fi"],
            ["33 – 44", "Seguridad", "Biométrico + Cámaras Hikvision"],
            ["48", "Enlace WAN", "Router Óptico ZTE"]
          ]
        }
      }
    },
    {
      id: "cj_servers",
      tag: "SERVERS · CLOUD",
      photos: ["img/image15.jpeg", "img/image17.jpeg"],
      camPos: [5.2, 7.6, -0.6],
      camTarget: [6.85, 7.15, -3.55],
      en: {
        badge: "SERVERS · CLOUD",
        name: "Production Servers, NVR & Cloud Backup",
        zone: "Rack Center & Lower Shelves",
        subtitle: "13 DB + 1 Admin · Hikvision NVR · 6 TB Cloud",
        whatIs: "Local server cluster processing POS transactions, inventory databases, and video recording, synchronized with corporate cloud storage.",
        visuals: [
          { src: "img/image15.jpeg", cap: "5 vertical server nodes with active blue status LEDs" },
          { src: "img/image17.jpeg", cap: "Hikvision recorder, Epcom power supply & AX Hybrid Pro alarm" }
        ],
        bullets: [
          "<strong>Server Roles:</strong> 14 Production instances (13 transactional Databases + 1 Admin server; DEV/QA hosted at corporate HQ).",
          "<strong>Cloud & Remote IT:</strong> 6 TB external cloud backup with Grupo Asesores; encrypted remote support via RustDesk.",
          "<strong>Security Gear:</strong> Shelf-mounted Hikvision NVR/DVR, Epcom power unit, and AX Hybrid Pro intrusion panel."
        ],
        specs: [
          ["Active Servers", "14 (13 DB + 1 Admin)"],
          ["Environment", "Production Only"],
          ["Cloud Backup", "Grupo Asesores (6 TB)"],
          ["Remote Admin", "RustDesk Encrypted"]
        ]
      },
      es: {
        badge: "SERVIDORES · NUBE",
        name: "Servidores de Producción, NVR y Nube",
        zone: "Centro y Base Media del Rack",
        subtitle: "13 Bases de Datos + 1 Admin · NVR · Nube 6 TB",
        whatIs: "Conjunto de servidores locales que procesan ventas, inventarios y grabación de video, respaldados continuamente en la nube.",
        visuals: [
          { src: "img/image15.jpeg", cap: "5 módulos verticales de servidor con LEDs azules activos" },
          { src: "img/image17.jpeg", cap: "Grabador Hikvision, fuente Epcom y panel AX Hybrid Pro" }
        ],
        bullets: [
          "<strong>Instancias Activas:</strong> 14 servidores en Producción (13 de Base de Datos + 1 Administrativo; DEV/QA en corporativo).",
          "<strong>Respaldo y Soporte:</strong> Hosting/respaldo en nube de 6 TB (Grupo Asesores) y asistencia remota vía RustDesk.",
          "<strong>Seguridad en Rack:</strong> Grabador de video Hikvision, fuente Epcom Power+Line y central de alarma AX Hybrid Pro."
        ],
        specs: [
          ["Servidores", "14 (13 BD + 1 Admin)"],
          ["Ambiente", "Solo Producción"],
          ["Respaldo Nube", "Grupo Asesores (6 TB)"],
          ["Acceso Remoto", "RustDesk Cifrado"]
        ]
      }
    },
    {
      id: "cj_ups_power",
      tag: "POWER · UPS",
      photos: ["img/image22.jpeg", "img/image24.jpeg", "img/image18.jpeg", "img/image21.jpeg", "img/cj_storage_racks.jpg", "img/cj_storage_osmosis.jpg"],
      camPos: [0.4, 10.2, 12.8],
      camTarget: [0.4, 6.6, 5.6],
      en: {
        badge: "POWER · UPS",
        name: "Electrical Protection, Grounding & UPS",
        zone: "Electrical Room & Rack Base",
        subtitle: "Tripp Lite / CDP UPS · AMCR Regulator · Isolated Ground",
        whatIs: "Dedicated power conditioning and battery backup subsystem protecting the MDF from blackouts, voltage spikes, and electromagnetic noise.",
        visuals: [
          { src: "img/image18.jpeg", cap: "Rack-base Tripp Lite UPS with digital voltage LCD" },
          { src: "img/image21.jpeg", cap: "Orange Isolated Ground outlet + labeled Cat6 faceplate" },
          { src: "img/image22.jpeg", cap: "Dedicated electrical room: 3 grounded breaker panels" },
          { src: "img/image24.jpeg", cap: "Industrial AMCR voltage regulator" }
        ],
        bullets: [
          "<strong>Battery Backup:</strong> Rack-mounted Tripp Lite and CDP UPS units keep servers, switch, and router online during outages.",
          "<strong>Voltage Regulation:</strong> Industrial AMCR regulator and 3 grounded conduit breaker panels in the adjacent electrical room.",
          "<strong>Clean Ground:</strong> Orange isolated-ground outlets eliminate EMI noise on adjacent Cat6 data lines."
        ],
        specs: [
          ["Rack UPS", "Tripp Lite & CDP"],
          ["Line Regulator", "Industrial AMCR"],
          ["Data Outlets", "Orange Isolated Ground"],
          ["Breaker Panels", "3 Grounded Conduits"]
        ]
      },
      es: {
        badge: "ENERGÍA · UPS",
        name: "Protección Eléctrica, Tierra Física y UPS",
        zone: "Cuarto Eléctrico y Base del Rack",
        subtitle: "UPS Tripp Lite / CDP · Regulador AMCR · Tierra Aislada",
        whatIs: "Sistema de respaldo por baterías, regulación de voltaje y puesta a tierra que protege los equipos del MDF contra apagones y descargas.",
        visuals: [
          { src: "img/image18.jpeg", cap: "UPS Tripp Lite en base del rack con pantalla LCD" },
          { src: "img/image21.jpeg", cap: "Contacto naranja Isolated Ground + placa RJ45 etiquetada" },
          { src: "img/image22.jpeg", cap: "Cuarto eléctrico separado con 3 tableros a tierra física" },
          { src: "img/image24.jpeg", cap: "Regulador industrial de voltaje AMCR" }
        ],
        bullets: [
          "<strong>Respaldo Continuo:</strong> Unidades UPS Tripp Lite y CDP mantienen activos servidores, switch y enlace ante cortes de luz.",
          "<strong>Regulación Dedicada:</strong> Regulador industrial AMCR y 3 tableros con tubería conduit en cuarto eléctrico independiente.",
          "<strong>Tierra Aislada:</strong> Contactos naranjas que evitan interferencia electromagnética (EMI) hacia los cables Cat6."
        ],
        specs: [
          ["Baterías UPS", "Tripp Lite y CDP"],
          ["Regulador", "AMCR Industrial"],
          ["Contactos SITE", "Naranja Tierra Aislada"],
          ["Tableros", "3 con Tierra Física"]
        ]
      }
    },
    {
      id: "cj_desk",
      tag: "ADMIN · CCTV",
      photos: ["img/cj_site_wide.jpg", "img/image19.jpeg", "img/image15.jpeg", "img/image20.jpeg"],
      camPos: [2.15, 7.8, 1.1],
      camTarget: [2.15, 6.6, -4.15],
      en: {
        badge: "ADMIN · CCTV",
        name: "SITE Admin Workstation & CCTV Monitor",
        zone: "Upstairs SITE Desk",
        subtitle: "Win 10/11 Management · Live 9-Camera CCTV Grid",
        whatIs: "Local operations console inside the SITE used for branch administration, switch SSH management, and continuous live CCTV monitoring.",
        visuals: [
          { src: "img/cj_site_wide.jpg", cap: "Full SITE workstation, rolling chairs, framed certs & rack" },
          { src: "img/image19.jpeg", cap: "Admin desk: dual monitors, printer, laptop & phone" },
          { src: "img/image15.jpeg", cap: "Dedicated 3rd monitor displaying live multi-camera grid" },
          { src: "img/image20.jpeg", cap: "Static IPv4 host configuration on management PC" }
        ],
        bullets: [
          "<strong>Equipment:</strong> Dual-monitor admin workstation, management laptop (Win 10/11), printer, phone, and dedicated CCTV PC.",
          "<strong>Access Control:</strong> 1 Administrator profile + 1 Read-Only profile with mandatory password rotation every 2 months.",
          "<strong>Diagnostics:</strong> Supports PuTTY SSH switch management, NetBIOS auditing (<code>nbtstat -n</code>), and DLP policies."
        ],
        specs: [
          ["Displays", "2 Admin + 1 CCTV Grid"],
          ["User Roles", "1 Admin / 1 Read-Only"],
          ["Password Policy", "Rotated Every 2 Months"],
          ["Storage Quota", "Unlimited (500 GB Disk)"]
        ],
        hasTerminal: true
      },
      es: {
        badge: "ADMIN · CCTV",
        name: "Estación Administrativa y Monitoreo CCTV",
        zone: "Escritorio SITE Planta Alta",
        subtitle: "Gestión Win 10/11 · Mosaico de Cámaras en Vivo",
        whatIs: "Puesto de control local dentro del SITE para administración operativa, gestión por consola del switch y vigilancia continua de cámaras.",
        visuals: [
          { src: "img/cj_site_wide.jpg", cap: "Vista completa del escritorio, sillas, cuadros y rack MDF" },
          { src: "img/image19.jpeg", cap: "Escritorio de control: 2 monitores, laptop, impresora y teléfono" },
          { src: "img/image15.jpeg", cap: "3.er monitor dedicado al mosaico de cámaras en tiempo real" },
          { src: "img/image20.jpeg", cap: "Configuración de red IPv4 fija en equipo administrativo" }
        ],
        bullets: [
          "<strong>Equipamiento:</strong> Estación de doble monitor, laptop administrativa (Win 10/11), impresora, teléfono y PC de monitoreo.",
          "<strong>Control de Cuentas:</strong> 1 perfil Administrador + 1 Solo Lectura con cambio obligatorio de contraseña cada 2 meses.",
          "<strong>Diagnóstico CLI:</strong> Gestión SSH con PuTTY, auditoría NetBIOS (<code>nbtstat -n</code>) y políticas DLP."
        ],
        specs: [
          ["Pantallas", "2 Admin + 1 Mosaico CCTV"],
          ["Perfiles", "1 Admin / 1 Lectura"],
          ["Contraseñas", "Cambio cada 2 Meses"],
          ["Cuota Disco", "Sin límite (500 GB)"]
        ],
        hasTerminal: true
      }
    },
    {
      id: "cj_hikvision",
      tag: "SECURITY · SENSORS",
      photos: ["img/image25.jpeg", "img/cj_upstairs_lockers.jpg", "img/cj_stairs_real.jpg", "img/image26.jpeg"],
      camPos: [6.4, 8.6, 5.4],
      camTarget: [6.5, 7.8, 1.2],
      en: {
        badge: "SECURITY · SENSORS",
        name: "Physical Security, CCTV & Smoke/PIR Sensors",
        zone: "SITE Entrance & Stairwell",
        subtitle: "Hikvision 4 MP PoE Cameras · Smoke & Motion Detection",
        whatIs: "Physical security layer safeguarding the MDF room against unauthorized entry, theft, and fire hazards.",
        visuals: [
          { src: "img/image25.jpeg", cap: "SITE entrance sign with exterior PoE surveillance camera" },
          { src: "img/cj_upstairs_lockers.jpg", cap: "Upstairs landing outside SITE: ceiling sensors & staff lockers" },
          { src: "img/cj_stairs_real.jpg", cap: "Restricted steel staircase ascending from kitchen to SITE" },
          { src: "img/image26.jpeg", cap: "Ceiling-mounted Hikvision detector inside the SITE" }
        ],
        bullets: [
          "<strong>Video Surveillance:</strong> 4 MP Hikvision PoE cameras covering the hallway, stairwell, and interior SITE (2–3 weeks retention).",
          "<strong>Environmental & Intrusion:</strong> Ceiling smoke/heat detector + motion sensors linked to the AX Hybrid Pro panel.",
          "<strong>Fire Suppression:</strong> Portable ABC/CO2 extinguisher mounted immediately inside the SITE doorway."
        ],
        specs: [
          ["CCTV Cameras", "Hikvision 4 MP PoE"],
          ["Video Retention", "2 – 3 Weeks Local"],
          ["Alarm Panel", "Hikvision AX Hybrid Pro"],
          ["Fire Safety", "Detector + Extinguisher"]
        ],
        hasAlarmBtn: true
      },
      es: {
        badge: "SEGURIDAD · SENSORES",
        name: "Seguridad Física, CCTV y Sensores",
        zone: "Acceso al SITE y Escaleras",
        subtitle: "Cámaras Hikvision 4 MP PoE · Detección de Humo e Intrusión",
        whatIs: "Sistema integral de seguridad física y ambiental que resguarda el cuarto de comunicaciones contra intrusiones e incendios.",
        visuals: [
          { src: "img/image25.jpeg", cap: "Acceso señalizado al SITE con cámara de vigilancia exterior" },
          { src: "img/cj_upstairs_lockers.jpg", cap: "Pasillo exterior al SITE: sensores en plafón y casilleros" },
          { src: "img/cj_stairs_real.jpg", cap: "Escalera metálica restringida desde cocina hacia Planta Alta" },
          { src: "img/image26.jpeg", cap: "Detector Hikvision instalado en el techo del SITE" }
        ],
        bullets: [
          "<strong>Videovigilancia:</strong> Cámaras IP Hikvision de 4 MP PoE en exterior, escaleras e interior del SITE (retención de 2 a 3 semanas).",
          "<strong>Sensores Activos:</strong> Detector de humo en techo y sensores de movimiento conectados al panel AX Hybrid Pro.",
          "<strong>Contra Incendios:</strong> Extintor portátil montado junto al acceso interior del cuarto SITE."
        ],
        specs: [
          ["Cámaras IP", "Hikvision 4 MP PoE"],
          ["Retención Video", "2 a 3 Semanas"],
          ["Panel Alarma", "Hikvision AX Hybrid Pro"],
          ["Protección", "Sensor Techo + Extintor"]
        ],
        hasAlarmBtn: true
      }
    },
    {
      id: "cj_aruba_ap",
      tag: "WI-FI · AP",
      photos: ["img/cj_dining_la.jpg", "img/cj_facade_night.jpg", "img/cj_wifi_diagram.svg", "img/image2.jpeg"],
      camPos: [-13.5, 5.2, 6.4],
      camTarget: [-6.2, 2.8, 0.0],
      en: {
        badge: "WI-FI · AP",
        name: "Dining Room Wi-Fi (HPE Aruba Instant On)",
        zone: "Ground Floor Dining Area",
        subtitle: "Cloud-Managed PoE Access Point · Guest Isolation",
        whatIs: "Ceiling-mounted enterprise wireless Access Point providing isolated Internet access to customers in the dining area.",
        visuals: [
          { src: "img/cj_dining_la.jpg", cap: "Ground-floor dining zone covered by guest Wi-Fi" },
          { src: "img/cj_facade_night.jpg", cap: "Garza Sada branch main glass storefront & entrance" },
          { src: "img/cj_wifi_diagram.svg", cap: "Wi-Fi architecture: PoE uplink, guest isolation & hidden staff SSID" },
          { src: "img/image2.jpeg", cap: "Logical connection from Grandstream Switch to AP (Wi-Fi)" }
        ],
        bullets: [
          "<strong>Hardware & Power:</strong> 1 HPE Aruba Instant On AP powered via Cat6 PoE from port 32 of the Grandstream switch.",
          "<strong>Cloud Controller:</strong> Managed centrally through Aruba Instant On Cloud Portal (Half-Duplex, QAM modulation).",
          "<strong>Network Isolation:</strong> Public <code>CarlsJr_Invitados</code> SSID is blocked from reaching internal POS and server traffic."
        ],
        specs: [
          ["Access Point", "HPE Aruba Instant On"],
          ["Controller", "Aruba Cloud Portal"],
          ["Guest SSID", "CarlsJr_Invitados"],
          ["Channel Mode", "Half-Duplex · QAM"]
        ]
      },
      es: {
        badge: "WI-FI · AP",
        name: "Red Wi-Fi en Comedor (HPE Aruba)",
        zone: "Comedor Planta Baja",
        subtitle: "Access Point PoE Gestionado en Nube · Red Aislada",
        whatIs: "Punto de acceso inalámbrico empresarial en techo que brinda Wi-Fi a comensales sin exponer la red interna de cajas ni servidores.",
        visuals: [
          { src: "img/cj_dining_la.jpg", cap: "Área de comedor en Planta Baja cubierta por la red de invitados" },
          { src: "img/cj_facade_night.jpg", cap: "Fachada principal de cristal en sucursal Garza Sada" },
          { src: "img/cj_wifi_diagram.svg", cap: "Arquitectura Wi-Fi: enlace PoE, SSID público aislado y red oculta" },
          { src: "img/image2.jpeg", cap: "Conexión directa del AP Wi-Fi hacia el Switch central" }
        ],
        bullets: [
          "<strong>Equipo y Energía:</strong> 1 AP HPE Aruba Instant On alimentado por cable Cat6 PoE desde el switch del SITE.",
          "<strong>Controladora Nube:</strong> Administrado mediante Aruba Cloud Portal (operación Half-Duplex con modulación QAM).",
          "<strong>Seguridad:</strong> Red pública <code>CarlsJr_Invitados</code> aislada del tráfico de cobro POS y servidores."
        ],
        specs: [
          ["Punto Acceso", "HPE Aruba Instant On"],
          ["Controladora", "Aruba Cloud Portal"],
          ["SSID Público", "CarlsJr_Invitados"],
          ["Modo Radio", "Half-Duplex · QAM"]
        ]
      }
    },
    {
      id: "cj_pos_kds",
      tag: "POS · KITCHEN",
      photos: ["img/cj_counter_menus.jpg", "img/cj_kitchen_real.jpg", "img/image27.jpeg", "img/image28.jpeg", "img/image29.jpeg", "img/image3.jpeg"],
      camPos: [-6.5, 5.6, 7.2],
      camTarget: [1.8, 2.2, -0.4],
      en: {
        badge: "POS · KITCHEN",
        name: "POS Registers, Digital Menus & Kitchen KDS",
        zone: "Ground Floor Counter & Kitchen",
        subtitle: "PAR PixelPoint POS/KDS · HDMI Extenders · Biometric",
        whatIs: "Wired front-counter and kitchen endpoints executing real-time order capture, card payments, digital signage, and food preparation.",
        visuals: [
          { src: "img/cj_counter_menus.jpg", cap: "Front counter: 3 POS registers, 5 digital menu boards & expo KDS" },
          { src: "img/cj_kitchen_real.jpg", cap: "Stainless kitchen line with hanging Carl's Jr. KDS screens" },
          { src: "img/image27.jpeg", cap: "PAR PixelPoint touch POS registers & card payment terminals" },
          { src: "img/image28.jpeg", cap: "Direct wired Cat6 LAN connection underneath POS register" },
          { src: "img/image29.jpeg", cap: "Simplex HDMI over UTP video extender for digital menu boards" },
          { src: "img/image3.jpeg", cap: "End-to-end order flow: POS → LAN → DB Server → Kitchen KDS" }
        ],
        bullets: [
          "<strong>Counter POS:</strong> Touchscreen PAR PixelPoint / Viva Connect registers and bank pinpads wired over Cat6.",
          "<strong>Kitchen KDS:</strong> 3 preparation lines receive orders instantly from the upstairs DB servers.",
          "<strong>Menus & Attendance:</strong> Overhead menu screens driven via Simplex HDMI extenders + Steren staff biometric clock."
        ],
        specs: [
          ["POS / KDS", "PAR PixelPoint (Cat6)"],
          ["Menu Video", "HDMI Extender (Simplex)"],
          ["Printers", "4 Wired Thermal/Office"],
          ["Staff Control", "Steren Biometric Clock"]
        ]
      },
      es: {
        badge: "POS · COCINA",
        name: "Cajas POS, Menús Digitales y Cocina KDS",
        zone: "Mostrador y Cocina Planta Baja",
        subtitle: "PAR PixelPoint POS/KDS · Extensor HDMI · Biométrico",
        whatIs: "Terminales cableadas de punto de venta, pantallas de preparación en cocina y menús digitales que operan en tiempo real contra los servidores del SITE.",
        visuals: [
          { src: "img/cj_counter_menus.jpg", cap: "Mostrador: 3 cajas POS, 5 pantallas de menú y monitores KDS" },
          { src: "img/cj_kitchen_real.jpg", cap: "Línea de cocina con pantallas KDS colgantes en tiempo real" },
          { src: "img/image27.jpeg", cap: "Pantallas táctiles PAR PixelPoint y terminales bancarias en caja" },
          { src: "img/image28.jpeg", cap: "Conexión cableada Cat6 LAN directa en la base de la caja POS" },
          { src: "img/image29.jpeg", cap: "Extensor de video HDMI (Simplex) para pantallas de menú" },
          { src: "img/image3.jpeg", cap: "Flujo de orden: Caja POS → LAN → Servidor BD → Pantalla KDS" }
        ],
        bullets: [
          "<strong>Cobro en Mostrador:</strong> Cajas táctiles PAR PixelPoint / Viva Connect y terminales bancarias conectadas por Cat6.",
          "<strong>Cocina (KDS):</strong> Pantallas en las 3 líneas de preparación sincronizadas al instante con los 13 servidores de BD.",
          "<strong>Menús y Personal:</strong> Pantallas superiores por extensor HDMI unidireccional (Simplex) y reloj biométrico Steren."
        ],
        specs: [
          ["POS y Cocina", "PAR PixelPoint (Cat6)"],
          ["Menú Digital", "Extensor HDMI (Simplex)"],
          ["Impresoras", "4 Térmicas / Oficina"],
          ["Asistencia", "Reloj Biométrico Steren"]
        ]
      }
    }
  ],

  // =========================================================================
  // COMPANY 2: HOTEL ELIZABETH — CIUDAD DEPORTIVA (6 CONCISE, VISUAL NODES)
  // =========================================================================
  hotel: [
    {
      id: "he_reception",
      tag: "MAIN NODE · LOBBY",
      photos: [
        "img/he_reception_close.jpg",
        "img/he_lobby_cctv.jpg",
        "img/image6.jpg",
        "img/image9.jpg",
        "img/image4.jpg"
      ],
      camPos: [0.8, 5.8, 12.2],
      camTarget: [-0.8, 1.8, 4.2],
      en: {
        badge: "MAIN NODE · LOBBY",
        name: "Reception Desk, CCTV & Main Network Node",
        zone: "Ground Floor Lobby",
        subtitle: "Reservatio Front Desk · Totalplay/MikroTik · Open Nook",
        whatIs: "Primary operational hub at the front desk housing guest check-in terminals, payment POS devices, live CCTV monitoring, and the main router nook.",
        visuals: [
          { src: "img/he_reception_close.jpg", cap: "Reception desk with dual check-in monitors & rate board" },
          { src: "img/he_lobby_cctv.jpg", cap: "Live multi-camera CCTV monitor mounted behind reception" },
          { src: "img/image6.jpg", cap: "Wall-mounted Totalplay optical router with unshielded Cat6 bundle" },
          { src: "img/image9.jpg", cap: "3 wireless/wired card payment terminals (PAX S920 & smart POS)" },
          { src: "img/image4.jpg", cap: "Networked HP LaserJet MFP printer under reception counter" }
        ],
        bullets: [
          "<strong>No Dedicated SITE:</strong> Main routing/rack gear shares an unlocked luggage & locker nook accessible to all 9 employees.",
          "<strong>Critical Finding:</strong> Operates with natural airflow, NO UPS battery backup, and no automatic ISP failover (Totalplay / Megacable).",
          "<strong>Active Endpoints:</strong> 14 total data nodes across the hotel (6 PCs, 3 printers, and 5 POS payment terminals)."
        ],
        specs: [
          ["Dedicated SITE", "None (Shared Nook)"],
          ["Power Backup", "No UPS Installed"],
          ["ISP Links", "Totalplay / Megacable"],
          ["Data Nodes", "14 Nodes · 9 Staff"]
        ]
      },
      es: {
        badge: "NODO CENTRAL · LOBBY",
        name: "Recepción, Monitoreo CCTV y Nodo Principal",
        zone: "Lobby Planta Baja",
        subtitle: "Sistema Reservatio · Router Totalplay/MikroTik · Sin SITE",
        whatIs: "Centro operativo principal del hotel donde convergen los equipos de check-in, terminales bancarias, monitoreo CCTV y el cuarto abierto de red.",
        visuals: [
          { src: "img/he_reception_close.jpg", cap: "Mostrador de recepción con 2 monitores operativos" },
          { src: "img/he_lobby_cctv.jpg", cap: "Monitor multicámara de CCTV detrás de recepción" },
          { src: "img/image6.jpg", cap: "Router óptico Totalplay en repisa con cableado Cat6 expuesto" },
          { src: "img/image9.jpg", cap: "3 terminales punto de venta bancarias (PAX S920 y Android)" },
          { src: "img/image4.jpg", cap: "Impresora multifuncional HP conectada bajo mostrador" }
        ],
        bullets: [
          "<strong>Sin SITE Exclusivo:</strong> El nodo principal comparte un cuarto abierto con guarda equipaje y casilleros accesible a los 9 empleados.",
          "<strong>Hallazgo Crítico:</strong> Sin respaldo de baterías UPS, ventilación natural y sin failover automático entre Totalplay y Megacable.",
          "<strong>Equipos Conectados:</strong> 14 nodos de datos en total (6 computadoras, 3 impresoras y 5 terminales de cobro)."
        ],
        specs: [
          ["Cuarto SITE", "No (Junto a Equipaje)"],
          ["Respaldo UPS", "No Cuenta con UPS"],
          ["Proveedores ISP", "Totalplay / Megacable"],
          ["Nodos / Personal", "14 Nodos · 9 Empleados"]
        ]
      }
    },
    {
      id: "he_phones_safety",
      tag: "PBX · DINING · SAFETY",
      photos: [
        "img/image10.jpg",
        "img/image8.jpg",
        "img/image11.jpg",
        "img/he_comedor_red.jpg",
        "img/he_bar_interior.jpg",
        "img/he_bar_front.jpg"
      ],
      camPos: [12.5, 8.2, 7.5],
      camTarget: [5.0, 1.6, -4.5],
      en: {
        badge: "PBX · DINING · SAFETY",
        name: "Panasonic PBX Telephony, Restaurant/Bar & Safety",
        zone: "Lobby, Restaurant & Kitchen",
        subtitle: "Panasonic Extensions · Dahua CCTV · Fire & Panic",
        whatIs: "Internal Panasonic voice PBX network, Dahua IP video surveillance, and emergency alerting connecting reception, dining, bar, kitchen, and rooms.",
        visuals: [
          { src: "img/image10.jpg", cap: "Panasonic KX-NT511 & KX-DT543 phones with extension directory" },
          { src: "img/image8.jpg", cap: "Ceiling-mounted Dahua IP dome camera (~3 months retention)" },
          { src: "img/image11.jpg", cap: "Manual fire alarm bell switch on lobby structural pillar" },
          { src: "img/he_comedor_red.jpg", cap: "La Fuente Restaurant & back pass-through to Kitchen (Ext. 404)" },
          { src: "img/he_bar_interior.jpg", cap: "La Cava de Zoe Café & Bar interior & TV (Ext. 164)" },
          { src: "img/he_bar_front.jpg", cap: "Exterior frontage of La Fuente Restaurant & La Cava de Zoe" }
        ],
        bullets: [
          "<strong>Voice Extensions:</strong> Panasonic PBX linking Reception (<code>0</code>, dial <code>9</code> out), Admin (<code>264</code>), Laundry (<code>163</code>), Bar (<code>164</code>), and Kitchen (<code>404</code>).",
          "<strong>Surveillance & Safety:</strong> Dahua dome cameras (~3-month storage), manual fire bell, smoke chimes, and silent police panic button.",
          "<strong>External IT Support:</strong> Outsourced to <em>Sistemas AGS</em> with up to 48-hour response SLA; no overhead PA speakers."
        ],
        specs: [
          ["Telephony", "Panasonic KX-NT / DT"],
          ["CCTV Cameras", "Dahua IP (~3 Months)"],
          ["Emergency", "Fire Bell + Silent Panic"],
          ["Support SLA", "Up to 48h (Sistemas AGS)"]
        ],
        table: {
          headers: ["Area / Department", "Ext.", "Ref. VoIP Range"],
          rows: [
            ["Reception (Dial 9 out)", "0 / 403", "192.168.20.10 – .19"],
            ["Reservations / Admin", "264 / 265", "192.168.20.20 – .39"],
            ["Accounting (1st Floor)", "402", "192.168.20.30 – .39"],
            ["Rooftop Laundry", "163", "192.168.20.40 – .59"],
            ["Restaurant / Bar", "164", "192.168.20.60 – .79"],
            ["Main Kitchen", "404", "192.168.20.80 – .99"]
          ]
        },
        hasAlarmBtn: true
      },
      es: {
        badge: "TELEFONÍA · REST. · SEG.",
        name: "Telefonía Panasonic, Restaurante/Bar y Seguridad",
        zone: "Lobby, Restaurante y Cocina",
        subtitle: "Extensiones Panasonic · CCTV Dahua · Alarma y Pánico",
        whatIs: "Sistema de comunicación telefónica interna (PBX Panasonic), videovigilancia IP y alertamiento de emergencia entre áreas operativas y habitaciones.",
        visuals: [
          { src: "img/image10.jpg", cap: "Teléfonos Panasonic KX-NT511 y KX-DT543 con directorio de extensiones" },
          { src: "img/image8.jpg", cap: "Cámara domo Dahua en techo (~3 meses de grabación)" },
          { src: "img/image11.jpg", cap: "Botón manual de alarma contra incendio en columna" },
          { src: "img/he_comedor_red.jpg", cap: "Restaurante La Fuente y conexión al fondo con Cocina (Ext. 404)" },
          { src: "img/he_bar_interior.jpg", cap: "Interior y pantalla en La Cava de Zoe Café & Bar (Ext. 164)" },
          { src: "img/he_bar_front.jpg", cap: "Acceso exterior a La Fuente Restaurant y La Cava de Zoe" }
        ],
        bullets: [
          "<strong>Conmutador Panasonic:</strong> Comunica Recepción (<code>0</code>, salida <code>9</code>), Ventas/Gerencia (<code>264/265</code>), Contabilidad (<code>402</code>), Lavandería (<code>163</code>), Bar (<code>164</code>) y Cocina (<code>404</code>).",
          "<strong>Seguridad Física:</strong> Cámaras Dahua (~3 meses de retención), timbre contra incendio, detectores de humo y botón de pánico policial.",
          "<strong>Soporte Externo:</strong> Mantenimiento por proveedor <em>Sistemas AGS</em> (SLA de hasta 48 h); sin sistema de voceo general."
        ],
        specs: [
          ["Telefonía", "Panasonic KX-NT / DT"],
          ["Cámaras CCTV", "Dahua IP (~3 Meses)"],
          ["Emergencia", "Timbre Incendio + Pánico"],
          ["SLA Soporte", "Hasta 48 h (Sistemas AGS)"]
        ],
        table: {
          headers: ["Departamento / Área", "Ext.", "Subred VoIP Ref."],
          rows: [
            ["Recepción (Salida con 9)", "0 / 403", "192.168.20.10 – .19"],
            ["Reservaciones / Gerencia", "264 / 265", "192.168.20.20 – .39"],
            ["Contabilidad (1.er Piso)", "402", "192.168.20.30 – .39"],
            ["Lavandería (Azotea)", "163", "192.168.20.40 – .59"],
            ["Restaurante / Bar", "164", "192.168.20.60 – .79"],
            ["Cocina Principal", "404", "192.168.20.80 – .99"]
          ]
        },
        hasAlarmBtn: true
      }
    },
    {
      id: "he_wifi_room119",
      tag: "WI-FI · UPPER FLOORS",
      photos: [
        "img/image7.jpg",
        "img/he_atrium_up.jpg",
        "img/he_upper_corridor.jpg"
      ],
      camPos: [13.5, 14.5, 14.5],
      camTarget: [0.0, 6.2, -1.5],
      en: {
        badge: "WI-FI · UPPER FLOORS",
        name: "Floor Distribution Switches, Wi-Fi & Room 119",
        zone: "1st to 3rd Guest-Room Levels",
        subtitle: "UniFi Controller · Unenclosed Switches · Dead-Spot Room 119",
        whatIs: "Horizontal distribution and wireless coverage across the 3 U-shaped guest-room floors surrounding the central 4-story atrium.",
        visuals: [
          { src: "img/image7.jpg", cap: "Exposed desktop switches & unlabeled UTP cables on upper ledge" },
          { src: "img/he_atrium_up.jpg", cap: "4-story central atrium creating U-shaped propagation geometry" },
          { src: "img/he_upper_corridor.jpg", cap: "Upper guest-room corridor & concrete partition walls" }
        ],
        bullets: [
          "<strong>Wireless Networks:</strong> Managed via UniFi Network Server broadcasting <code>HOTELES ELIZABETH</code> (guests) and <code>CONTABILIDAD</code> (1st-floor accounting).",
          "<strong>Exposed Distribution:</strong> Upper floors use small unenclosed switches resting on wall ledges without patch panels or port labels.",
          "<strong>Room 119 Attenuation:</strong> Concrete walls drop SNR to ~6 dB (~46 Mbps ceiling); requires adding a wired Cat6 PoE AP."
        ],
        specs: [
          ["Wi-Fi Controller", "UniFi Network Server"],
          ["Guest SSID", "HOTELES ELIZABETH"],
          ["Admin SSID", "CONTABILIDAD (1st Fl.)"],
          ["Weak-Signal Fix", "Add Wired PoE AP (Rm 119)"]
        ]
      },
      es: {
        badge: "WI-FI · PISOS 1–3",
        name: "Distribución en Pisos, Wi-Fi y Habitación 119",
        zone: "Niveles 1.º al 3.º de Habitaciones",
        subtitle: "Controladora UniFi · Switches Expuestos · Falla Hab. 119",
        whatIs: "Red de distribución horizontal y cobertura inalámbrica para los tres niveles de habitaciones dispuestos en U alrededor del atrio central.",
        visuals: [
          { src: "img/image7.jpg", cap: "Switches de escritorio sueltos sobre cornisa sin gabinete ni etiquetas" },
          { src: "img/he_atrium_up.jpg", cap: "Atrio central de 4 niveles rodeado por pasillos de habitaciones" },
          { src: "img/he_upper_corridor.jpg", cap: "Pasillos superiores y muros sólidos que atenúan la señal" }
        ],
        bullets: [
          "<strong>Redes Inalámbricas:</strong> Controladora UniFi con dos redes activas: <code>HOTELES ELIZABETH</code> (huéspedes) y <code>CONTABILIDAD</code> (oficina en 1.er piso).",
          "<strong>Cableado Expuesto:</strong> Nodos intermedios resueltos con switches domésticos sobre muros, sin rack cerrado ni panel de parcheo.",
          "<strong>Cobertura Débil (Hab. 119):</strong> Muros de concreto reducen la SNR (~6 dB); requiere instalar un AP PoE cableado en Cat6."
        ],
        specs: [
          ["Controladora", "UniFi Network Server"],
          ["SSID Huéspedes", "HOTELES ELIZABETH"],
          ["SSID Administrativo", "CONTABILIDAD (1.er Piso)"],
          ["Mejora Hab. 119", "Instalar AP PoE Cat6"]
        ]
      }
    },
    {
      id: "he_elevator",
      tag: "ELEVATOR · 6 LEVELS",
      photos: [
        "img/he_elev_doors.jpg",
        "img/he_elev_table.jpg",
        "img/he_atrium_up.jpg"
      ],
      camPos: [-1.2, 5.2, 15.2],
      camTarget: [-6.8, 2.8, 8.6],
      en: {
        badge: "ELEVATOR · 6 LEVELS",
        name: "6-Level Passenger Elevator & Vestibule",
        zone: "South-West Core (B1 to Rooftop)",
        subtitle: "Stainless Sliding Doors · Vertical Riser Adjacency",
        whatIs: "Vertical passenger elevator core connecting Basement Parking (B1), Ground-Floor Lobby (PB), Guest Floors 1–3, and the Rooftop service level.",
        visuals: [
          { src: "img/he_elev_doors.jpg", cap: "Stainless-steel sliding elevator doors & accessibility badge" },
          { src: "img/he_elev_table.jpg", cap: "Elevator vestibule with octagonal wood table & equipal chairs" },
          { src: "img/he_atrium_up.jpg", cap: "Upper guest-floor landings served by the vertical core" }
        ],
        bullets: [
          "<strong>Vertical Core:</strong> Located at the south-west corner of the Lobby beside the two restrooms, rising continuously across all 6 levels.",
          "<strong>Cabling & EMI Note:</strong> Structured UTP pathways run through separate stair/service risers to avoid motor electromagnetic interference (EMI).",
          "<strong>Accessibility:</strong> Serves guests from underground parking directly to all 3 room levels."
        ],
        specs: [
          ["Levels Served", "6 (B1 → PB → 1F–3F → Roof)"],
          ["Lobby Location", "South-West Vestibule"],
          ["Door Type", "2-Panel Stainless Steel"],
          ["UTP Separation", "Isolated from Motor EMI"]
        ]
      },
      es: {
        badge: "ELEVADOR · 6 PISOS",
        name: "Ascensor / Elevador de 6 Niveles y Vestíbulo",
        zone: "Núcleo Suroeste (Sótano a Azotea)",
        subtitle: "Puertas de Acero Inoxidable · Recorrido en 6 Niveles",
        whatIs: "Núcleo vertical de transporte que comunica el Estacionamiento (B1), Lobby en Planta Baja, los Pisos 1.º al 3.º de habitaciones y la Azotea.",
        visuals: [
          { src: "img/he_elev_doors.jpg", cap: "Puertas corredizas de acero inoxidable del ascensor" },
          { src: "img/he_elev_table.jpg", cap: "Vestíbulo frente al elevador con mesa octagonal y equipales" },
          { src: "img/he_atrium_up.jpg", cap: "Conexión vertical hacia los 3 niveles de habitaciones" }
        ],
        bullets: [
          "<strong>Ubicación Real:</strong> Esquina inferior izquierda del Lobby (junto a los 2 baños), subiendo de forma continua por los 6 niveles.",
          "<strong>Separación Eléctrica:</strong> Los cables UTP suben por ductos separados del motor de tracción para evitar ruido electromagnético (EMI).",
          "<strong>Operación:</strong> Conecta directamente el estacionamiento subterráneo con recepción y pisos superiores."
        ],
        specs: [
          ["Niveles", "6 (Sótano a Azotea)"],
          ["Ubicación P.B.", "Vestíbulo Suroeste"],
          ["Puertas", "Acero Inoxidable 2 Hojas"],
          ["Criterio Red", "Aislado de Motores EMI"]
        ]
      }
    },
    {
      id: "he_parking_facade",
      tag: "FACADE · B1 PARKING",
      photos: [
        "img/he_facade_front.jpg",
        "img/he_parking_bay.jpg",
        "img/he_parking_tank.jpg",
        "img/he_rear_parking.jpg",
        "img/he_facade_angle.jpg"
      ],
      camPos: [-14.5, 8.5, 22.0],
      camTarget: [-1.5, 1.5, 3.0],
      en: {
        badge: "BUILDING · B1",
        name: "Main Facade, Rooftop Pergola & Basement (B1)",
        zone: "Exterior Facade & Underground Parking",
        subtitle: "Aerial ISP Drop · Underground Parking & Utilities",
        whatIs: "Physical 6-story building envelope housing the external ISP aerial entry, rooftop steel pergola, and Basement B1 parking & utility rooms.",
        visuals: [
          { src: "img/he_facade_front.jpg", cap: "Front facade: Event Hall, Hotel Lobby, Restaurant, Bar & rooftop frame" },
          { src: "img/he_parking_bay.jpg", cap: "Basement B1 parking structure, concrete columns & ceiling conduits" },
          { src: "img/he_parking_tank.jpg", cap: "Basement utility zone: stationary gas tank & boiler maintenance" },
          { src: "img/he_rear_parking.jpg", cap: "Rear building risers, exterior conduits & AC units across 4 floors" },
          { src: "img/he_facade_angle.jpg", cap: "Aerial ISP fiber drop entry along front utility pole" }
        ],
        bullets: [
          "<strong>ISP Aerial Drop:</strong> External fiber/coaxial lines enter from the front street pole directly into the Ground-Floor lobby.",
          "<strong>Basement B1:</strong> Houses vehicular ramp, parking bays, yellow/black safety columns, stationary gas tank, and boilers.",
          "<strong>Utility Separation:</strong> Boilers, water pumps, and gas storage sit isolated in B1 away from telecom gear."
        ],
        specs: [
          ["Total Levels", "6 (B1 + GF + 3F + Roof)"],
          ["ISP Entry", "Aerial Street Pole Drop"],
          ["Basement B1", "Parking · Boilers · Gas"],
          ["Rooftop Crown", "White Steel Pergola + Sign"]
        ]
      },
      es: {
        badge: "FACHADA · SÓTANO B1",
        name: "Fachada Principal, Pérgola y Estacionamiento (B1)",
        zone: "Exterior y Sótano Subterráneo",
        subtitle: "Acometida Aérea ISP · Estacionamiento y Calderas",
        whatIs: "Envolvente física del edificio donde ingresa la acometida aérea de Internet, la pérgola metálica de azotea y el sótano de estacionamiento y servicios.",
        visuals: [
          { src: "img/he_facade_front.jpg", cap: "Fachada principal de 4 niveles, comercios en P.B. y pérgola en azotea" },
          { src: "img/he_parking_bay.jpg", cap: "Sótano B1 de estacionamiento y canalización eléctrica en losa" },
          { src: "img/he_parking_tank.jpg", cap: "Área de servicios en sótano: tanque estacionario y calderas" },
          { src: "img/he_rear_parking.jpg", cap: "Vista posterior: pasos verticales exteriores y equipos de clima" },
          { src: "img/he_facade_angle.jpg", cap: "Poste frontal de acometida aérea de telecomunicaciones" }
        ],
        bullets: [
          "<strong>Acometida Aérea:</strong> Los enlaces de proveedor (Totalplay / Megacable) ingresan desde el poste frontal hacia Planta Baja.",
          "<strong>Sótano B1:</strong> Incluye rampa vehicular, cajón azul con paso peatonal, columnas amarillas/negras, tanque estacionario y calderas.",
          "<strong>Aislamiento de Riesgos:</strong> Calderas, bombas de agua y gas operan en el sótano lejos de los nodos de red."
        ],
        specs: [
          ["Niveles Totales", "6 (Sótano a Azotea)"],
          ["Acometida ISP", "Aérea por Poste Frontal"],
          ["Sótano B1", "Cajones · Calderas · Gas"],
          ["Azotea", "Pérgola Blanca + Anuncio"]
        ]
      }
    },
    {
      id: "he_laundry_routers",
      tag: "ROOFTOP · IDF RACK",
      photos: [
        "img/image5.jpg",
        "img/image6.jpg",
        "img/he_facade_front.jpg"
      ],
      camPos: [11.5, 22.0, 6.5],
      camTarget: [5.5, 15.6, -7.2],
      en: {
        badge: "ROOFTOP · IDF RACK",
        name: "Service Rack: Panasonic PBX & Voice Blocks",
        zone: "Rooftop Laundry / Service Nook",
        subtitle: "2-Post Rack · Panasonic KX PBX · 110 Voice Blocks",
        whatIs: "Secondary 2-post open telecom rack installed directly beside linen/laundry shelves, housing the hotel's telephone PBX switches and voice punch-down blocks.",
        visuals: [
          { src: "img/image5.jpg", cap: "Open 2-post rack next to towels: 2 Panasonic PBX, voice blocks & Linksys" },
          { src: "img/image6.jpg", cap: "Auxiliary Wi-Fi router feeding upper service & rooftop zones" },
          { src: "img/he_facade_front.jpg", cap: "Top rooftop level housing Laundry (Ext. 163) & Maintenance" }
        ],
        bullets: [
          "<strong>Hardware in Rack:</strong> 2 Panasonic PBX chassis, 2 multipair voice punch-down blocks, Linksys router, and Panduit vertical duct.",
          "<strong>Critical Risk:</strong> Located inches from folded towels, humidity/lint, and plugged into a basic white power strip with NO UPS.",
          "<strong>Recommended Upgrade:</strong> Enclose in a wall-mounted NEMA cabinet, add an online UPS, and label all cables per TIA-606-B."
        ],
        specs: [
          ["Rack Gear", "2 Panasonic PBX + Linksys"],
          ["Voice Wiring", "2 Punch-Down Blocks"],
          ["Power Feed", "Basic Power Strip (No UPS)"],
          ["Location Risk", "Exposed to Lint/Staff"]
        ]
      },
      es: {
        badge: "AZOTEA · RACK IDF",
        name: "Rack Secundario: Conmutador PBX y Regletas",
        zone: "Cuarto de Lavandería / Servicio (Azotea)",
        subtitle: "Rack de 2 Postes · 2 Centrales Panasonic · Sin UPS",
        whatIs: "Bastidor secundario abierto de 2 postes ubicado junto a estantes de blancos/lavandería que aloja los conmutadores telefónicos y regletas de voz.",
        visuals: [
          { src: "img/image5.jpg", cap: "Rack junto a toallas: 2 centrales Panasonic, regletas de voz y Linksys" },
          { src: "img/image6.jpg", cap: "Router auxiliar para cobertura en zona superior de servicio" },
          { src: "img/he_facade_front.jpg", cap: "Nivel superior de azotea (Lavandería Ext. 163 y Mantenimiento)" }
        ],
        bullets: [
          "<strong>Equipo Instalado:</strong> 2 unidades conmutadoras Panasonic, 2 regletas telefónicas multipar, equipo Linksys y canaleta Panduit.",
          "<strong>Riesgo Operativo:</strong> Expuesto a pelusa/humedad junto a blancos y conectado a un multicontacto doméstico SIN respaldo UPS.",
          "<strong>Mejora Propuesta:</strong> Migrar a gabinete cerrado de pared, instalar UPS dedicado y etiquetar puertos bajo TIA-606-B."
        ],
        specs: [
          ["Equipos en Rack", "2 PBX Panasonic + Linksys"],
          ["Cableado Voz", "2 Regletas Multipar"],
          ["Alimentación", "Multicontacto (Sin UPS)"],
          ["Riesgo Físico", "Abierto junto a Blancos"]
        ]
      }
    },
    {
      id: "he_cloud_saas",
      tag: "CLOUD · SAAS",
      photos: [
        "img/he_cloud_diagram.svg",
        "img/he_reception_close.jpg",
        "img/image9.jpg"
      ],
      camPos: [0.0, 23.5, 14.5],
      camTarget: [0.0, 19.0, -2.5],
      en: {
        badge: "CLOUD · SAAS",
        name: "Cloud SaaS: Reservatio, GoDaddy & Zoho Mail",
        zone: "External Cloud Services (WAN)",
        subtitle: "Zero Local Servers · 100% Cloud-Hosted Operations",
        whatIs: "External cloud platforms replacing on-premise servers for hotel bookings, database backups, public web hosting, corporate email, and card processing.",
        visuals: [
          { src: "img/he_cloud_diagram.svg", cap: "Cloud SaaS architecture: Reservatio, GoDaddy & Zoho Mail over TLS" },
          { src: "img/he_reception_close.jpg", cap: "Front-desk client PCs accessing Reservatio Cloud via HTTPS" },
          { src: "img/image9.jpg", cap: "Payment gateways: Stripe, BBVA & Banregio smart terminals" }
        ],
        bullets: [
          "<strong>Bookings & DB:</strong> <em>Reservatio</em> SaaS stores reservations in real time with provider cloud backups (no local server required).",
          "<strong>Web & DNS:</strong> <em>GoDaddy</em> hosts <code>hoteleselizabeth.com</code> with NVMe SSD, SSL certificate, cPanel, and 99.9% uptime.",
          "<strong>Email & Payments:</strong> <em>Zoho Mail</em> (TLS/SPF/DKIM) + <em>Stripe, BBVA & Banregio</em> encrypted payment processing."
        ],
        specs: [
          ["PMS & Database", "Reservatio Cloud SaaS"],
          ["Web & DNS", "GoDaddy (99.9% Uptime)"],
          ["Corporate Mail", "Zoho Mail (IMAP/SMTP SSL)"],
          ["Card Gateways", "Stripe · BBVA · Banregio"]
        ],
        table: {
          headers: ["Cloud Service", "Protocols & Included Features"],
          rows: [
            ["Reservatio PMS", "HTTPS / TLS 1.3 · Real-time cloud DB backup"],
            ["GoDaddy Hosting", "NVMe SSD · Free SSL · cPanel · MySQL · DNS"],
            ["Zoho Mail", "IMAP 993 · POP3 995 · SMTP 465/587 · SPF/DKIM"]
          ]
        }
      },
      es: {
        badge: "CLOUD · SAAS",
        name: "Servicios Cloud: Reservatio, GoDaddy y Zoho",
        zone: "Plataformas Externas en la Nube (WAN)",
        subtitle: "Sin Servidores Locales · Operación 100% en la Nube",
        whatIs: "Plataformas SaaS contratadas en Internet que sustituyen servidores físicos en el hotel para reservaciones, base de datos, sitio web, correo y pagos.",
        visuals: [
          { src: "img/he_cloud_diagram.svg", cap: "Arquitectura Cloud: Reservatio, GoDaddy y Zoho Mail cifrados por TLS" },
          { src: "img/he_reception_close.jpg", cap: "Terminales cliente en recepción conectadas a Reservatio por HTTPS" },
          { src: "img/image9.jpg", cap: "Pasarelas de cobro: terminales BBVA, Banregio y Stripe" }
        ],
        bullets: [
          "<strong>Reservas y BD:</strong> <em>Reservatio</em> guarda reservaciones y respaldos automáticos en nube sin requerir servidor físico local.",
          "<strong>Hosting y Dominio:</strong> <em>GoDaddy</em> aloja <code>hoteleselizabeth.com</code> (SSD NVMe, certificado SSL gratis, cPanel y 99.9% uptime).",
          "<strong>Correo y Pagos:</strong> <em>Zoho Mail</em> corporativo (TLS, SPF/DKIM) y cobros cifrados con <em>Stripe, BBVA y Banregio</em>."
        ],
        specs: [
          ["Reservas y BD", "Reservatio Cloud SaaS"],
          ["Web y Dominio", "GoDaddy (99.9% Uptime)"],
          ["Correo", "Zoho Mail (SSL / DKIM)"],
          ["Pasarelas Pago", "Stripe · BBVA · Banregio"]
        ],
        table: {
          headers: ["Servicio Nube", "Protocolos y Prestaciones"],
          rows: [
            ["Reservatio PMS", "HTTPS / TLS 1.3 · Respaldo continuo en nube"],
            ["GoDaddy Hosting", "SSD NVMe · SSL gratis · cPanel · MySQL · DNS"],
            ["Zoho Mail", "IMAP 993 · POP3 995 · SMTP 465/587 · SPF/DKIM"]
          ]
        }
      }
    }
  ]
};
