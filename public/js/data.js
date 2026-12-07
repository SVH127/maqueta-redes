// Concise, 100% Rubric-Complete Bilingual (EN / ES) Visual Database — Carl's Jr. & Hotel Elizabeth
window.MAQUETA_DATA = {
  ui: {
    en: {
      projectBadge: "TEAM #11 · CONTROL C + CTRL V",
      titleCJ: "Carl's Jr. — Garza Sada Branch (3D Network Infrastructure)",
      subCJ: "Primary Case · Dedicated MDF Room · 48 Wired Nodes · 20–35 Staff",
      titleHotel: "Hotel Elizabeth — Ciudad Deportiva (6-Level 3D Network)",
      subHotel: "Complementary Case · 6 Levels · 14 Data Nodes · 9 Staff",
      btnSceneCJ: "🍔 Carl's Jr.",
      btnSceneHotel: "🏨 Hotel Elizabeth",
      btnCutaway: "🏢 Full Maqueta",
      btnRoomNSQK: "👁️ Inside SITE (360°)",
      btnOrderSim: "▶ POS Order Flow (OSI)",
      btnFailover: "⚡ ISP Failover Test",
      btnAlarms: "🔔 Alarms & Voceo",
      btnTerminal: "💻 SSH & Tasks 1–3 CLI",
      railTitle: "Network Nodes",
      whatIsPrefix: "What is it? ",
      photoLabel: "📸 Visual Evidence (Click any image to zoom):",
      controlsHint: "Left-drag: Orbit 360°  |  WASD / Arrows: Walk  |  Scroll: Zoom  |  Top pills: Filter floors",
      alarmModalTitle: "Incident Alarm & Voceo Chime Simulator (Rubric Sec. 3.8 & 9.2)",
      alarmModalSub: "Click each incident to trigger 3D alerts and real acoustic signaling:"
    },
    es: {
      projectBadge: "EQUIPO #11 · CONTROL C + CTRL V",
      titleCJ: "Carl's Jr. — Sucursal Garza Sada (Infraestructura 3D)",
      subCJ: "Caso Principal · Cuarto MDF Dedicado · 48 Nodos · 20–35 Empleados",
      titleHotel: "Hotel Elizabeth — Ciudad Deportiva (Red 3D en 6 Niveles)",
      subHotel: "Caso Complementario · 6 Niveles · 14 Nodos Datos · 9 Empleados",
      btnSceneCJ: "🍔 Carl's Jr.",
      btnSceneHotel: "🏨 Hotel Elizabeth",
      btnCutaway: "🏢 Maqueta Completa",
      btnRoomNSQK: "👁️ Entrar al SITE (360°)",
      btnOrderSim: "▶ Flujo Orden POS (OSI)",
      btnFailover: "⚡ Prueba Respaldo ISP",
      btnAlarms: "🔔 Alarmas y Voceo",
      btnTerminal: "💻 Consola SSH y Tareas 1–3",
      railTitle: "Nodos de Red",
      whatIsPrefix: "¿Qué es? ",
      photoLabel: "📸 Evidencia Visual (Clic en cualquier imagen para ampliar):",
      controlsHint: "Clic izq: Girar 360°  |  WASD / Flechas: Caminar  |  Rueda: Zoom  |  Barra sup.: Filtrar pisos",
      alarmModalTitle: "Simulador de Alarmas y Timbrados de Voceo (Secc. 3.8 y 9.2)",
      alarmModalSub: "Haz clic en cada incidente para activar la alerta visual 3D y escuchar su sonido real:"
    }
  },

  alarms: [
    {
      id: "fire",
      en: { name: "Smoke / Fire Alarm (NFPA 72 Temporal-3)", desc: "3 high-decibel pulses (>85 dB) + solid red sensor LED. Signals immediate evacuation & portable extinguisher response." },
      es: { name: "Alarma de Humo / Incendio (NFPA 72 Temporal-3)", desc: "3 pulsos acústicos (>85 dB) + LED rojo fijo en detector. Indica conato de incendio, uso de extintor y evacuación." }
    },
    {
      id: "intrusion",
      en: { name: "Intrusion / Unauthorized SITE Entry Siren", desc: "Alternating dual-tone Hikvision siren triggered by unauthorized SITE door opening or stairwell PIR motion." },
      es: { name: "Sirena de Intrusión / Acceso No Autorizado al SITE", desc: "Tono bitonal Hikvision activado por apertura no autorizada de puerta del SITE o sensor PIR en escaleras." }
    },
    {
      id: "panic",
      en: { name: "Silent Hold-Up Panic Button (Police Dispatch)", desc: "Zero audible sound on-site (protects staff during robbery); dispatches silent alert directly to police." },
      es: { name: "Botón de Pánico Silencioso (Enlace Policial)", desc: "Cero sonido en el local para proteger al personal; envía alerta silenciosa directa a policía." }
    },
    {
      id: "ups_battery",
      en: { name: "UPS Blackout & Critical Battery Warning", desc: "Spaced beep when running on battery; rapid 1 beep/s below 20% charge to initiate safe server shutdown." },
      es: { name: "Corte Eléctrico y Batería Crítica en UPS", desc: "Pitido espaciado en modo batería y continuo al bajar de 20% para apagado seguro de servidores." }
    },
    {
      id: "dingdong",
      en: { name: "SIP VoIP PA Pre-Announcement Chime (Ding-Dong)", desc: "Standard commercial SIP paging chime (~65 dB; neither branch has physical PA speakers installed)." },
      es: { name: "Timbrado Pre-Anuncio de Voceo IP SIP (Ding-Dong)", desc: "Tono estándar de voceo comercial (~65 dB; ninguna de las dos sucursales tiene altavoces de voceo instalados)." }
    }
  ],

  // =========================================================================
  // COMPANY 1: CARL'S JR. — GARZA SADA (9 CONCISE, 100% RUBRIC-COMPLETE NODES)
  // =========================================================================
  carlsjr: [
    {
      id: "cj_rack",
      tag: "MDF · RACK · TOPOLOGY",
      photos: ["img/cj_site_wide.jpg", "img/image13.jpeg", "img/image12.jpeg", "img/image2.jpeg"],
      camPos: [4.8, 8.2, 1.0],
      camTarget: [6.85, 6.8, -3.55],
      en: {
        badge: "MDF · RACK · SCOPES",
        name: "2-Post Main MDF Rack & Network Scopes",
        zone: "Upstairs SITE",
        subtitle: "Central Star Topology · 48 Nodes · 20–35 Staff",
        whatIs: "Main Distribution Frame (MDF) rack bolted inside the restricted upstairs SITE, centralizing all 48 wired nodes (0 secondary IDFs required).",
        visuals: [
          { src: "img/cj_site_wide.jpg", cap: "Wide view of SITE room: 2-post MDF rack & control desk" },
          { src: "img/image13.jpeg", cap: "2-post open rack, floor fan & safe inside SITE" },
          { src: "img/image12.jpeg", cap: "Restricted upstairs SITE access door & extinguisher" },
          { src: "img/image2.jpeg", cap: "Physical & logical Star topology from core switch" }
        ],
        bullets: [
          "<strong>MDF vs. IDF:</strong> Single centralized MDF on 2-post open steel rack with Panduit-style cable managers; 0 IDFs due to <90 m runs.",
          "<strong>Cooling & Maintenance:</strong> Floor fan airflow circulation inside white-tiled room; deep cleaning every 2 months.",
          "<strong>Network Scopes:</strong> <strong>PAN</strong> (biometric/peripherals), <strong>LAN</strong> (48-node Star), <strong>MAN</strong> (ISP metro fiber ring), <strong>WAN</strong> (Internet/Cloud), <strong>SAN</strong> (corporate storage)."
        ],
        specs: [
          ["MDF / IDF", "1 Central MDF · 0 IDFs"],
          ["Topology", "Star + Dual-WAN HA"],
          ["Active Nodes", "48 Wired Nodes"],
          ["Branch Staff", "20–35 Rotating Staff"]
        ]
      },
      es: {
        badge: "MDF · RACK · ALCANCES",
        name: "Rack Principal MDF (2 Postes) y Topología",
        zone: "SITE Planta Alta",
        subtitle: "Topología Estrella · 48 Nodos · 20–35 Empleados",
        whatIs: "Bastidor principal (MDF) anclado en el cuarto SITE restringido donde convergen los 48 nodos cableados (0 IDFs secundarios por distancias <90 m).",
        visuals: [
          { src: "img/cj_site_wide.jpg", cap: "Vista general del SITE: rack MDF de 2 postes y escritorio" },
          { src: "img/image13.jpeg", cap: "Rack abierto de 2 postes, ventilador de piso y caja fuerte" },
          { src: "img/image12.jpeg", cap: "Puerta restringida con letrero SITE y extintor" },
          { src: "img/image2.jpeg", cap: "Topología física y lógica en estrella desde el switch" }
        ],
        bullets: [
          "<strong>MDF e IDF:</strong> 1 MDF central en rack metálico abierto de 2 postes con organizadores horizontales/verticales; 0 IDFs.",
          "<strong>Enfriamiento y Limpieza:</strong> Ventilador circular de piso en cuarto cerrado de azulejo blanco; mantenimiento cada 2 meses.",
          "<strong>Alcances:</strong> <strong>PAN</strong> (biométrico/periféricos), <strong>LAN</strong> (estrella 48 nodos), <strong>MAN</strong> (anillo fibra ISP), <strong>WAN</strong> (Internet/Nube), <strong>SAN</strong> (almacenamiento corporativo)."
        ],
        specs: [
          ["MDF / IDF", "1 MDF Central · 0 IDFs"],
          ["Topología", "Estrella + Alta Disp. WAN"],
          ["Nodos Totales", "48 Nodos Cableados"],
          ["Personal", "20–35 Empleados Est."]
        ]
      }
    },
    {
      id: "cj_router",
      tag: "WAN · FIBER · SLA",
      photos: ["img/image20.jpeg", "img/image13.jpeg", "img/image2.jpeg"],
      camPos: [5.2, 7.2, -0.6],
      camTarget: [6.85, 6.65, -3.55],
      en: {
        badge: "WAN · FIBER · SLA",
        name: "ZTE Optical Router, Fiber Optics & SLA",
        zone: "Rack Mid-Shelf",
        subtitle: "Telmex Primary FTTH + Totalplay Backup · Corning SMF-28",
        whatIs: "Single-mode fiber WAN gateway (Router + Stateful Firewall + DHCP + NAT) with automatic secondary ISP failover.",
        visuals: [
          { src: "img/image20.jpeg", cap: "Static IPv4, Gateway 192.168.1.254 & Google DNS 8.8.8.8" },
          { src: "img/image13.jpeg", cap: "WAN/LAN routing shelf inside the main MDF rack" },
          { src: "img/image2.jpeg", cap: "Perimeter security flow: Internet → Router → Firewall → Switch" }
        ],
        bullets: [
          "<strong>Single-Mode vs. Multimode Fiber:</strong> Uses <strong>Single-Mode</strong> (9/125 µm laser, 1310/1550 nm, >10–40 km, immune to EMI) for WAN FTTH vs. <strong>Multimode</strong> (50/125 µm LED/VCSEL, 850 nm, ≤550 m) for short LAN backbones.",
          "<strong>Recommended Fiber Brand:</strong> <strong>Corning SMF-28 Ultra</strong> — ultra-low attenuation (≤0.18 dB/km) and superior bend-insensitivity in tight commercial conduits.",
          "<strong>ISP Redundancy & Services:</strong> Dedicated Telmex (350–500 Mbps) + Totalplay backup; runs Firewall, NAT, guest DHCP, and DNS <code>8.8.8.8</code>."
        ],
        specs: [
          ["Dedicated ISP", "Telmex 350–500 Mbps"],
          ["Backup ISP", "Totalplay Auto-Failover"],
          ["Fiber Rec.", "Corning SMF-28 (SMF)"],
          ["DNS / DHCP", "8.8.8.8 / ZTE Router"]
        ],
        table: {
          headers: ["SLA Tier (Telmex Ent. + Backup)", "Target Response / Uptime"],
          rows: [
            ["Automatic Failover (Totalplay)", "< 5 sec switchover · 0s POS loss"],
            ["Severity 1 — Critical Outage", "1 – 4 h MTTR · 99.5–99.9% Uptime"],
            ["Standard SMB Reference", "Up to 24 – 72 h on-site"]
          ]
        }
      },
      es: {
        badge: "WAN · FIBRA · SLA",
        name: "Router Óptico ZTE, Fibra Óptica y SLA",
        zone: "Repisa Media del Rack",
        subtitle: "Telmex Dedicado FTTH + Respaldo Totalplay · Corning",
        whatIs: "Puerta de enlace WAN por fibra óptica monomodo que integra Router, Firewall perimetral, NAT, DHCP y respaldo automático de proveedor.",
        visuals: [
          { src: "img/image20.jpeg", cap: "IP fija, Gateway 192.168.1.254 y DNS Google 8.8.8.8" },
          { src: "img/image13.jpeg", cap: "Repisa de enlace óptico y ruteo en el rack MDF" },
          { src: "img/image2.jpeg", cap: "Flujo perimetral: Internet → Router → Firewall → Switch" }
        ],
        bullets: [
          "<strong>Monomodo vs. Multimodo:</strong> Opera con <strong>Monomodo</strong> (9/125 µm láser 1310/1550 nm, >10–40 km, inmune a EMI) para WAN FTTH, frente a <strong>Multimodo</strong> (50/125 µm VCSEL 850 nm, ≤550 m) usada en enlaces cortos.",
          "<strong>Marca Recomendada:</strong> <strong>Corning SMF-28 Ultra</strong> por su mínima atenuación (≤0.18 dB/km) y alta resistencia a curvaturas en ductos.",
          "<strong>Proveedores y Servicios:</strong> Dedicado Telmex (350–500 Mbps) + respaldo Totalplay; ejecuta Firewall, NAT, DHCP invitados y DNS <code>8.8.8.8</code>."
        ],
        specs: [
          ["ISP Dedicado", "Telmex 350–500 Mbps"],
          ["ISP Respaldo", "Totalplay Failover"],
          ["Marca Fibra Rec.", "Corning SMF-28 Ultra"],
          ["DNS / DHCP", "8.8.8.8 / Router ZTE"]
        ],
        table: {
          headers: ["Nivel de SLA (Telmex Emp. + Respaldo)", "Tiempo de Respuesta / Disp."],
          rows: [
            ["Conmutación Respaldo Totalplay", "< 5 seg automático · 0 caídas POS"],
            ["Severidad 1 — Falla Crítica", "1 a 4 h respuesta · 99.5–99.9%"],
            ["Referencia Comercial PyME", "24 a 72 h atención en sitio"]
          ]
        }
      }
    },
    {
      id: "cj_switch_patch",
      tag: "SWITCH · CAT6 · NYQUIST",
      photos: ["img/image14.jpeg", "img/image16.jpeg", "img/cj_site_wide.jpg"],
      camPos: [5.2, 8.3, -0.6],
      camTarget: [6.85, 7.85, -3.55],
      en: {
        badge: "SWITCH · CAT6 · NYQUIST",
        name: "Grandstream 48p Switch, Cat6 & TIA-606-B Map",
        zone: "Rack Upper Rails",
        subtitle: "1 Managed Switch (0 Unmanaged) · 4D-PAM5 · Panduit Rec.",
        whatIs: "Core Layer-2 managed PoE switch and labeled 48-port Cat6 patch panel interconnecting every wired faceplate and server in Full-Duplex.",
        visuals: [
          { src: "img/image14.jpeg", cap: "Grandstream 48p PoE managed switch & cable managers" },
          { src: "img/image16.jpeg", cap: "Labeled 48-port Cat6 Patch Panel (ports D-18, D-24)" },
          { src: "img/cj_site_wide.jpg", cap: "Clean Cat6 vertical & horizontal routing on MDF rack" }
        ],
        bullets: [
          "<strong>Switches:</strong> <strong>1 Managed Switch</strong> (Grandstream 48p Gigabit PoE via PuTTY SSH) and <strong>0 Unmanaged Switches</strong>.",
          "<strong>Cat6 & Recommended Brand:</strong> Solid UTP Cat6 (250 MHz, T568B, ≤100 m); <strong>Panduit TX6000</strong> (100% 23 AWG pure copper) recommended over CCA to minimize crosstalk & PoE heat.",
          "<strong>Nyquist & Line Coding:</strong> Digital <strong>4D-PAM5</strong> line coding (5 voltage levels × 4 pairs × 125 MBd) achieves <strong>1 Gbps Full-Duplex</strong> ($C = 2B\\log_2 M$)."
        ],
        specs: [
          ["Managed / Unmgd", "1 Grandstream / 0 Unmgd"],
          ["Cable & Brand Rec.", "UTP Cat6 · Panduit TX6000"],
          ["Flow & Coding", "Full-Duplex · 4D-PAM5"],
          ["Nyquist Ceiling", "1 Gbps (4 Pairs · 125 MBd)"]
        ],
        table: {
          headers: ["Patch Panel", "Faceplate ID", "Zone", "Connected Node"],
          rows: [
            ["PP01-01..14", "Direct Rack", "SITE", "14 Production Servers"],
            ["PP01-15..16", "FP-UF-01A/B", "SITE Desk", "2 Admin PCs (Win10/11)"],
            ["PP01-17..22", "FP-GF-02..04", "Counter", "PAR PixelPoint POS (PoE)"],
            ["PP01-23..27", "FP-GF-05..07", "Kitchen", "3 KDS + 5 HDMI Menus"],
            ["PP01-28..32", "FP-GF-08 / AP1", "Dining", "4 Printers + Aruba AP"],
            ["PP01-33..44", "FP-ACC / CCTV", "Branch", "Biometric + Hikvision 4MP"],
            ["PP01-45..47", "SPARE-NODE", "SITE", "3 Labeled Spare Ports"],
            ["PP01-48", "Direct Rack", "WAN", "ZTE Fiber Router Uplink"]
          ]
        }
      },
      es: {
        badge: "SWITCH · CAT6 · NYQUIST",
        name: "Switch Grandstream 48p, Cat6 y Tabla Patch Panel",
        zone: "Parte Superior del Rack",
        subtitle: "1 Administrable (0 No Admin.) · 4D-PAM5 · Marca Panduit",
        whatIs: "Switch central administrable PoE y Patch Panel Cat6 de 48 puertos que enlazan en Full-Duplex cada faceplate de pared con el MDF.",
        visuals: [
          { src: "img/image14.jpeg", cap: "Switch administrable Grandstream 48p PoE y organizadores" },
          { src: "img/image16.jpeg", cap: "Patch Panel Cat6 de 48 puertos rotulado (D-18, D-24)" },
          { src: "img/cj_site_wide.jpg", cap: "Canalización vertical y horizontal Cat6 en el rack" }
        ],
        bullets: [
          "<strong>Switches:</strong> <strong>1 Administrable</strong> (Grandstream 48p Gigabit PoE vía SSH PuTTY) y <strong>0 No Administrables</strong>.",
          "<strong>Cableado y Marca Recomendada:</strong> UTP Cat6 sólido (250 MHz, T568B, ≤100 m); se recomienda <strong>Panduit TX6000</strong> (100% cobre puro 23 AWG) por menor atenuación, diafonía NEXT y calentamiento PoE.",
          "<strong>Nyquist y Codificación de Línea:</strong> Codificación digital <strong>4D-PAM5</strong> (5 niveles en 4 pares × 125 MBd) logrando <strong>1 Gbps Full-Duplex</strong> ($C = 2B\\log_2 M$)."
        ],
        specs: [
          ["Admin / No Admin", "1 Grandstream / 0 No Adm."],
          ["Cable y Marca Rec.", "UTP Cat6 · Panduit TX6000"],
          ["Flujo y Línea", "Full-Duplex · 4D-PAM5"],
          ["Criterio Nyquist", "1 Gbps (4 Pares · 125 MBd)"]
        ],
        table: {
          headers: ["Patch Panel", "Faceplate", "Área", "Nodo Conectado"],
          rows: [
            ["PP01-01..14", "Directo Rack", "SITE", "14 Servidores Producción"],
            ["PP01-15..16", "FP-PA-01A/B", "Escritorio", "2 Equipos Admin Win10/11"],
            ["PP01-17..22", "FP-PB-02..04", "Mostrador", "Cajas PAR PixelPoint POS"],
            ["PP01-23..27", "FP-PB-05..07", "Cocina", "KDS Cocina + 5 Menús HDMI"],
            ["PP01-28..32", "FP-PB-08 / AP1", "Comedor", "4 Impresoras + AP Aruba"],
            ["PP01-33..44", "FP-ACC / CCTV", "Sucursal", "Biométrico + Cámaras 4MP"],
            ["PP01-45..47", "RESERVA", "SITE", "3 Puertos Libres Rotulados"],
            ["PP01-48", "Directo Rack", "WAN", "Uplink Router ZTE Fibra"]
          ]
        }
      }
    },
    {
      id: "cj_servers",
      tag: "9 SERVER ROLES · CLOUD",
      photos: ["img/image15.jpeg", "img/image17.jpeg"],
      camPos: [5.2, 7.6, -0.6],
      camTarget: [6.85, 7.15, -3.55],
      en: {
        badge: "9 SERVER ROLES · HOSTING",
        name: "14 Production Servers, Backups & Cloud Hosting",
        zone: "Rack Center & Lower Shelves",
        subtitle: "13 DB + 1 Admin · DEV/QA/Web/Mail at HQ · 6 TB Cloud",
        whatIs: "On-premise production server cluster handling POS databases and local files, backed by hybrid local + 6 TB cloud hosting.",
        visuals: [
          { src: "img/image15.jpeg", cap: "5 vertical server chassis with active blue status LEDs" },
          { src: "img/image17.jpeg", cap: "Hikvision NVR recorder, Epcom power unit & AX Hybrid Pro" }
        ],
        bullets: [
          "<strong>On-Site vs. Corporate Roles (All 9):</strong> <strong>14 Production</strong> servers on-site (<strong>13 Database</strong> + <strong>1 File/Admin</strong>); <strong>DHCP</strong> on ZTE router; <strong>DNS</strong> via <code>8.8.8.8</code>; <strong>DEV, QA, Web & Mail</strong> centralized at corporate HQ.",
          "<strong>Hybrid Backups:</strong> Local disk redundancy + <strong>6 TB Cloud Hosting (Grupo Asesores)</strong>; encrypted remote support via <strong>RustDesk</strong>.",
          "<strong>Monthly Hosting Deliverables:</strong> 6 TB redundant SAN storage, automated daily encrypted snapshots, SLA monitoring, and off-site disaster recovery."
        ],
        specs: [
          ["Prod. Servers", "14 (13 DB + 1 File/Adm)"],
          ["DEV / QA / Web", "0 Local (Centralized HQ)"],
          ["Backups", "Physical Local + 6TB Cloud"],
          ["Cloud Provider", "Grupo Asesores + RustDesk"]
        ]
      },
      es: {
        badge: "9 SERVIDORES · HOSTING",
        name: "14 Servidores en Producción, Respaldos y Hosting",
        zone: "Centro y Base Media del Rack",
        subtitle: "13 BD + 1 Archivos/Admin · DEV/QA/Web/Correo en Corp.",
        whatIs: "Clúster local en producción para bases de datos de ventas y archivos, protegido mediante respaldo híbrido físico y de 6 TB en la nube.",
        visuals: [
          { src: "img/image15.jpeg", cap: "5 módulos verticales de servidor con LEDs azules activos" },
          { src: "img/image17.jpeg", cap: "Grabador Hikvision, fuente Epcom y panel AX Hybrid Pro" }
        ],
        bullets: [
          "<strong>Los 9 Roles de Servidor:</strong> En sucursal operan <strong>14 en Producción</strong> (<strong>13 Base de Datos</strong> + <strong>1 Archivos/Admin</strong>); <strong>DHCP</strong> en router ZTE; <strong>DNS</strong> <code>8.8.8.8</code>; <strong>Desarrollo (DEV), Calidad (QA), Web y Correo</strong> centralizados en corporativo.",
          "<strong>Sistema de Respaldos:</strong> Híbrido (físico local en servidores/NVR + respaldo automático en nube); soporte remoto cifrado con <strong>RustDesk</strong>.",
          "<strong>Qué Incluye el Pago Mensual de Hosting:</strong> <strong>6 TB en Grupo Asesores</strong> con arreglo redundante RAID/SAN, snapshots diarios cifrados, monitoreo 24/7 y recuperación ante desastres."
        ],
        specs: [
          ["En Producción", "14 (13 BD + 1 Archivos)"],
          ["DEV / QA / Web", "0 Local (En Corporativo)"],
          ["Tipo Respaldo", "Físico Local + Nube 6 TB"],
          ["Hosting / Remoto", "Grupo Asesores · RustDesk"]
        ]
      }
    },
    {
      id: "cj_ups_power",
      tag: "UPS · GROUND · NOISE",
      photos: ["img/image18.jpeg", "img/image21.jpeg", "img/image22.jpeg", "img/image24.jpeg", "img/cj_storage_racks.jpg", "img/cj_storage_osmosis.jpg"],
      camPos: [0.4, 10.2, 12.8],
      camTarget: [0.4, 6.6, 5.6],
      en: {
        badge: "UPS · GROUND · SNR",
        name: "UPS Backup, Physical Ground & Signal Noise Control",
        zone: "Electrical Room & Rack Base",
        subtitle: "Tripp Lite / CDP UPS · AMCR Regulator · EMI Mitigation",
        whatIs: "Electrical protection, grounding, and battery backup subsystem preventing power outages and electromagnetic channel impairments.",
        visuals: [
          { src: "img/image18.jpeg", cap: "Rack-base Tripp Lite UPS with digital voltage LCD" },
          { src: "img/image21.jpeg", cap: "Orange Isolated Ground outlet + labeled Cat6 faceplate" },
          { src: "img/image22.jpeg", cap: "Dedicated electrical room: 3 grounded breaker panels" },
          { src: "img/image24.jpeg", cap: "Industrial AMCR voltage regulator" },
          { src: "img/cj_storage_racks.jpg", cap: "Adjacent upstairs dry-storage & first-aid safety zone" },
          { src: "img/cj_storage_osmosis.jpg", cap: "Isolated water-filtration room separated from electrical/SITE" }
        ],
        bullets: [
          "<strong>UPS & Regulation:</strong> Rack-mounted <strong>Tripp Lite & CDP UPS</strong> units + dedicated <strong>AMCR industrial regulator</strong> and 3 grounded conduit panels.",
          "<strong>Channel Impairments Controlled:</strong> Mitigates <strong>Induced Noise (EMI)</strong> via orange isolated-ground outlets, <strong>Attenuation</strong> (runs <90 m), and <strong>Delay Distortion</strong> (T568B twist).",
          "<strong>Shannon Impact:</strong> Lowering electrical noise floor ($N$) maximizes $SNR = S/N$ and preserves full Gigabit throughput."
        ],
        specs: [
          ["UPS Units", "Tripp Lite & CDP"],
          ["Voltage Reg.", "AMCR Industrial"],
          ["Physical Ground", "3 Panels + Orange IG"],
          ["Impairments", "Noise · Atten. · Distort."]
        ]
      },
      es: {
        badge: "UPS · TIERRA · RUIDO",
        name: "Respaldo UPS, Tierra Física y Control de Ruido EMI",
        zone: "Cuarto Eléctrico y Base del Rack",
        subtitle: "UPS Tripp Lite / CDP · Regulador AMCR · Mitigación EMI",
        whatIs: "Subsistema de respaldo por baterías, regulación y tierra física aislada que protege al MDF contra apagones y perturbaciones en el canal.",
        visuals: [
          { src: "img/image18.jpeg", cap: "UPS Tripp Lite en base del rack con pantalla LCD" },
          { src: "img/image21.jpeg", cap: "Contacto naranja Isolated Ground + placa RJ45 etiquetada" },
          { src: "img/image22.jpeg", cap: "Cuarto eléctrico separado con 3 tableros a tierra física" },
          { src: "img/image24.jpeg", cap: "Regulador industrial de voltaje AMCR" },
          { src: "img/cj_storage_racks.jpg", cap: "Pasillo contiguo de anaqueles y botiquín en Planta Alta" },
          { src: "img/cj_storage_osmosis.jpg", cap: "Cuarto aislado de ósmosis/agua separado de electricidad y SITE" }
        ],
        bullets: [
          "<strong>UPS y Regulación:</strong> Unidades <strong>UPS Tripp Lite y CDP</strong> en rack + <strong>regulador industrial AMCR</strong> y 3 tableros con tubería conduit puesta a tierra.",
          "<strong>Perturbaciones Controladas:</strong> Los contactos naranjas de tierra aislada eliminan <strong>Ruido inducido (EMI)</strong>, mientras el límite <90 m y trenzado T568B controlan <strong>Atenuación</strong> y <strong>Distorsión</strong>.",
          "<strong>Efecto Shannon:</strong> Al reducir el piso de ruido ($N$), sube la relación señal/ruido ($SNR$) manteniendo 1 Gbps estable."
        ],
        specs: [
          ["Baterías UPS", "Tripp Lite y CDP"],
          ["Regulador", "AMCR Industrial"],
          ["Tierra Física", "3 Tableros + Contacto IG"],
          ["Perturbaciones", "Ruido · Atenuac. · Distors."]
        ]
      }
    },
    {
      id: "cj_desk",
      tag: "AD/FILES · CLI TASKS 1–3",
      photos: ["img/cj_site_wide.jpg", "img/image19.jpeg", "img/image15.jpeg", "img/image20.jpeg"],
      camPos: [2.15, 7.8, 1.1],
      camTarget: [2.15, 6.6, -4.15],
      en: {
        badge: "PROFILES · TASKS 1–3",
        name: "SITE Admin Desk, User Quotas & Phase II Tasks",
        zone: "Upstairs SITE Desk",
        subtitle: "User Profiles & Folder Quotas · SSH · NetBIOS & DLP",
        whatIs: "Local management console inside the SITE controlling user permissions, file quotas, switch SSH CLI, and live 9-camera CCTV monitoring.",
        visuals: [
          { src: "img/cj_site_wide.jpg", cap: "Full SITE workstation, rolling chairs, framed certs & rack" },
          { src: "img/image19.jpeg", cap: "Admin desk: dual monitors, printer, laptop & phone" },
          { src: "img/image15.jpeg", cap: "Dedicated 3rd monitor displaying live multi-camera grid" },
          { src: "img/image20.jpeg", cap: "Static IPv4 host configuration on management PC" }
        ],
        bullets: [
          "<strong>AD / File Profiles & Quotas:</strong> <strong>1 Administrator</strong> + <strong>1 Read-Only</strong> user profile (password rotated q/2 mo); <strong>Unlimited MB folder quota</strong> on 500 GB local storage.",
          "<strong>Branch Telephony:</strong> Desk administrative phone line (no internal IP Call Manager PBX; VoIP theory & table shown in Hotel case).",
          "<strong>Phase II Research (Click CLI Button Below):</strong> Live outputs for <strong>Task 1</strong> (<code>nbtstat -n</code>), <strong>Task 2</strong> (NetBIOS over TCP/IP hardening), and <strong>Task 3</strong> (DLP policies)."
        ],
        specs: [
          ["User Profiles", "1 Admin / 1 Read-Only"],
          ["Folder Quota", "Unlimited (500 GB Disk)"],
          ["Password Policy", "Rotated Every 2 Months"],
          ["Phase II CLI", "nbtstat · NetBIOS · DLP"]
        ],
        hasTerminal: true
      },
      es: {
        badge: "PERFILES · TAREAS 1–3",
        name: "Estación Admin, Cuotas de Carpetas y Tareas Fase II",
        zone: "Escritorio SITE Planta Alta",
        subtitle: "Perfiles y Quota en Folders · Consola SSH · NetBIOS y DLP",
        whatIs: "Consola operativa del SITE para gestión de usuarios/archivos, administración SSH del switch, monitoreo CCTV y ejecución de diagnósticos Fase II.",
        visuals: [
          { src: "img/cj_site_wide.jpg", cap: "Vista completa del escritorio, sillas, cuadros y rack MDF" },
          { src: "img/image19.jpeg", cap: "Escritorio de control: 2 monitores, laptop, impresora y teléfono" },
          { src: "img/image15.jpeg", cap: "3.er monitor dedicado al mosaico de cámaras en tiempo real" },
          { src: "img/image20.jpeg", cap: "Configuración de red IPv4 fija en equipo administrativo" }
        ],
        bullets: [
          "<strong>Perfiles y Quota en Folders:</strong> <strong>1 perfil Administrador</strong> + <strong>1 Solo Lectura</strong> (cambio de contraseña c/2 meses); <strong>cuota Sin Límite de MB</strong> en carpetas sobre disco de 500 GB.",
          "<strong>Telefonía Local:</strong> Línea administrativa directa en escritorio (sin Call Manager IP interno; ver conmutador y tabla IP en Hotel).",
          "<strong>Investigación Fase II (Botón CLI abajo):</strong> Incluye <strong>Tarea 1</strong> (<code>nbtstat -n</code>), <strong>Tarea 2</strong> (NetBIOS sobre TCP/IP) y <strong>Tarea 3</strong> (prevención de fuga de datos DLP)."
        ],
        specs: [
          ["Perfiles Usuario", "1 Admin / 1 Solo Lectura"],
          ["Quota Carpetas", "Sin Límite (Disco 500 GB)"],
          ["Contraseñas", "Rotación Bimestral"],
          ["Consola Fase II", "nbtstat · NetBIOS · DLP"]
        ],
        hasTerminal: true
      }
    },
    {
      id: "cj_hikvision",
      tag: "ACCESS · CCTV · ALARMS",
      photos: ["img/image25.jpeg", "img/cj_upstairs_lockers.jpg", "img/cj_stairs_real.jpg", "img/image26.jpeg"],
      camPos: [6.4, 8.6, 5.4],
      camTarget: [6.5, 7.8, 1.2],
      en: {
        badge: "ACCESS · CCTV · ALARMS",
        name: "Access Control, Hikvision CCTV & Fire Alarms",
        zone: "SITE Entrance & Stairwell",
        subtitle: "4 MP PoE Cameras · Smoke/PIR Detectors · Incident Tones",
        whatIs: "Physical security, access control, surveillance, and fire detection layer protecting the upstairs MDF room.",
        visuals: [
          { src: "img/image25.jpeg", cap: "SITE entrance sign with exterior PoE surveillance camera" },
          { src: "img/cj_upstairs_lockers.jpg", cap: "Upstairs landing outside SITE: ceiling sensors & staff lockers" },
          { src: "img/cj_stairs_real.jpg", cap: "Restricted steel staircase ascending from kitchen to SITE" },
          { src: "img/image26.jpeg", cap: "Ceiling-mounted Hikvision smoke/heat detector inside SITE" }
        ],
        bullets: [
          "<strong>Access Control:</strong> Restricted upstairs SITE door + ground-floor <strong>Steren biometric</strong> staff attendance reader.",
          "<strong>CCTV Surveillance:</strong> <strong>Hikvision 4 MP PoE</strong> cameras across SITE, stairs, counter, and dining (2–3 weeks NVR retention).",
          "<strong>Fire & Incident Alarms (Click Button Below):</strong> Ceiling detector + ABC/CO2 extinguisher + live acoustic simulator for Fire, Intrusion, Silent Panic, UPS & Voceo."
        ],
        specs: [
          ["Access Control", "Locked SITE + Biometric"],
          ["CCTV Retention", "Hikvision 4MP (2–3 Wks)"],
          ["Alarm Panel", "Hikvision AX Hybrid Pro"],
          ["Fire Protection", "Ceiling Sensor + Exting."]
        ],
        hasAlarmBtn: true
      },
      es: {
        badge: "ACCESO · CCTV · ALARMAS",
        name: "Control de Acceso, CCTV y Sistema vs. Incendios",
        zone: "Acceso al SITE y Escaleras",
        subtitle: "Cámaras Hikvision 4 MP PoE · Sensores y Timbrados",
        whatIs: "Capa de control de acceso, videovigilancia y detección de incendios/intrusión con códigos acústicos diferenciados por incidente.",
        visuals: [
          { src: "img/image25.jpeg", cap: "Acceso señalizado al SITE con cámara de vigilancia exterior" },
          { src: "img/cj_upstairs_lockers.jpg", cap: "Pasillo exterior al SITE: sensores en plafón y casilleros" },
          { src: "img/cj_stairs_real.jpg", cap: "Escalera metálica restringida desde cocina hacia Planta Alta" },
          { src: "img/image26.jpeg", cap: "Detector Hikvision en techo dentro del cuarto SITE" }
        ],
        bullets: [
          "<strong>Control de Acceso:</strong> Puerta restringida en Planta Alta + lector <strong>biométrico Steren</strong> para personal.",
          "<strong>Videovigilancia CCTV:</strong> Cámaras IP <strong>Hikvision 4 MP PoE</strong> en SITE, escaleras, cajas y comedor (retención local de 2 a 3 semanas).",
          "<strong>Alarmas por Incidente (Botón abajo):</strong> Sensor en techo + extintor + simulador sonoro en vivo (Humo Temporal-3, Intrusión, Pánico Silencioso, Batería UPS y Voceo)."
        ],
        specs: [
          ["Control Acceso", "Puerta SITE + Biométrico"],
          ["Retención CCTV", "Hikvision 4MP (2–3 Sem.)"],
          ["Panel Alarma", "Hikvision AX Hybrid Pro"],
          ["Contra Incendio", "Detector Techo + Extintor"]
        ],
        hasAlarmBtn: true
      }
    },
    {
      id: "cj_aruba_ap",
      tag: "WI-FI · MODULATION · QAM",
      photos: ["img/cj_dining_la.jpg", "img/cj_facade_night.jpg", "img/cj_wifi_diagram.svg", "img/image2.jpeg"],
      camPos: [-13.5, 5.2, 6.4],
      camTarget: [-6.2, 2.8, 0.0],
      en: {
        badge: "WI-FI · ASK/FSK/PSK/QAM",
        name: "Aruba Wi-Fi, Wireless Criteria & QAM Modulation",
        zone: "Ground Floor Dining Area",
        subtitle: "Controller · AP · Microwave · VPN · VLANs · Half-Duplex",
        whatIs: "Enterprise HPE Aruba Instant On wireless access point converting wired digital frames into modulated RF waves for dining guests.",
        visuals: [
          { src: "img/cj_dining_la.jpg", cap: "Ground-floor dining zone covered by guest Wi-Fi" },
          { src: "img/cj_facade_night.jpg", cap: "Garza Sada branch main glass storefront & entrance" },
          { src: "img/cj_wifi_diagram.svg", cap: "Wi-Fi architecture: PoE uplink, guest isolation & hidden staff SSID" },
          { src: "img/image2.jpeg", cap: "Logical connection from Grandstream Switch to AP (Wi-Fi)" }
        ],
        bullets: [
          "<strong>5 Wireless Rubric Items:</strong> <strong>Controller:</strong> Aruba Cloud Portal · <strong>AP:</strong> 1 Aruba Instant On PoE · <strong>Microwave:</strong> 0 antennas (uses FTTH fiber, not 6–38 GHz P2P) · <strong>VPN:</strong> None local (uses RustDesk) · <strong>VLANs:</strong> Guest SSID <code>CarlsJr_Invitados</code> isolated from hidden staff SSID & POS LAN.",
          "<strong>Analog vs. Digital & Modulation:</strong> Modulates digital bits onto analog 2.4/5 GHz RF carriers via <strong>OFDM + 64/256-QAM</strong> (6–8 bits/baud, superior to basic <strong>ASK, FSK & BPSK/QPSK</strong>).",
          "<strong>Half-Duplex & Shannon:</strong> Shared CSMA/CA channel; at 30 dB SNR (20 MHz), Shannon ceiling reaches ~<strong>199.3 Mbps</strong>."
        ],
        specs: [
          ["Controller & AP", "Aruba Cloud · Instant On"],
          ["SSIDs", "CarlsJr_Invitados + Hidden"],
          ["Microwave / VPN", "None (FTTH + RustDesk)"],
          ["Modulation / Mode", "64/256-QAM · Half-Duplex"]
        ]
      },
      es: {
        badge: "WI-FI · ASK/FSK/PSK/QAM",
        name: "Wi-Fi HPE Aruba, Red Inalámbrica y Modulación QAM",
        zone: "Comedor Planta Baja",
        subtitle: "Controladora · AP · Microondas · VPN · VLANs · Half-Duplex",
        whatIs: "Access Point empresarial HPE Aruba Instant On PoE que convierte tramas digitales cableadas en ondas RF moduladas para el comedor.",
        visuals: [
          { src: "img/cj_dining_la.jpg", cap: "Área de comedor en Planta Baja cubierta por la red de invitados" },
          { src: "img/cj_facade_night.jpg", cap: "Fachada principal de cristal en sucursal Garza Sada" },
          { src: "img/cj_wifi_diagram.svg", cap: "Arquitectura Wi-Fi: enlace PoE, SSID público aislado y red oculta" },
          { src: "img/image2.jpeg", cap: "Conexión directa del AP Wi-Fi hacia el Switch central" }
        ],
        bullets: [
          "<strong>Los 5 Reactivos Inalámbricos:</strong> <strong>Controladora:</strong> Aruba Cloud Portal · <strong>AP:</strong> 1 Aruba Instant On PoE · <strong>Microondas:</strong> 0 antenas (opera por fibra FTTH, no enlaces P2P 6–38 GHz) · <strong>VPN:</strong> No en sucursal (usa RustDesk) · <strong>VLANs:</strong> Aislamiento de invitados (<code>CarlsJr_Invitados</code>) frente a SSID interno oculto y LAN POS.",
          "<strong>Analógica vs. Digital y Modulación:</strong> Modula datos digitales sobre portadora analógica RF con <strong>OFDM + 64/256-QAM</strong> (6–8 bits/baudio, mayor eficiencia espectral que <strong>ASK, FSK y PSK</strong>).",
          "<strong>Half-Duplex y Shannon:</strong> Canal compartido CSMA/CA; a 30 dB SNR en 20 MHz alcanza techo teórico de ~<strong>199.3 Mbps</strong>."
        ],
        specs: [
          ["Controladora / AP", "Aruba Cloud · Instant On"],
          ["SSIDs Activos", "CarlsJr_Invitados + Oculto"],
          ["Microondas / VPN", "No (Fibra + RustDesk)"],
          ["Modulación / Flujo", "64/256-QAM · Half-Duplex"]
        ]
      }
    },
    {
      id: "cj_pos_kds",
      tag: "OSI / TCP-IP · FLOW MODES",
      photos: ["img/cj_counter_menus.jpg", "img/cj_kitchen_real.jpg", "img/image27.jpeg", "img/image28.jpeg", "img/image29.jpeg", "img/image3.jpeg"],
      camPos: [-6.5, 5.6, 7.2],
      camTarget: [1.8, 2.2, -0.4],
      en: {
        badge: "OSI / TCP-IP · SIMPLEX/DUPLEX",
        name: "POS, Kitchen KDS, Flow Modes & OSI Encapsulation",
        zone: "Ground Floor Counter & Kitchen",
        subtitle: "Simplex · Half-Duplex · Full-Duplex · OSI & TCP/IP",
        whatIs: "Front-counter POS registers, digital menu boards, and kitchen KDS screens demonstrating all three data-flow modes and OSI/TCP-IP encapsulation.",
        visuals: [
          { src: "img/cj_counter_menus.jpg", cap: "Front counter: 3 POS registers, 5 Simplex menu boards & expo KDS" },
          { src: "img/cj_kitchen_real.jpg", cap: "Stainless kitchen line with hanging Carl's Jr. KDS screens" },
          { src: "img/image27.jpeg", cap: "PAR PixelPoint touch POS registers & card payment terminals" },
          { src: "img/image28.jpeg", cap: "Full-Duplex wired Cat6 LAN port underneath POS register" },
          { src: "img/image29.jpeg", cap: "Simplex unidirectional HDMI over UTP video extender" },
          { src: "img/image3.jpeg", cap: "End-to-end order flow: POS → LAN → DB Server → Kitchen KDS" }
        ],
        bullets: [
          "<strong>3 Data Flow Modes on Hardware:</strong> <strong>Simplex</strong> (unidirectional HDMI video extender to 5 menu screens) · <strong>Half-Duplex</strong> (dining Wi-Fi AP) · <strong>Full-Duplex</strong> (simultaneous TX/RX on Cat6 POS, Switch & DB Servers).",
          "<strong>OSI & TCP/IP Encapsulation:</strong> Press <strong>▶ POS Order Flow (OSI)</strong> below to animate live 3D packets from POS to Switch, DB Server, and Kitchen KDS."
        ],
        specs: [
          ["Simplex Mode", "5 HDMI Menu Extenders"],
          ["Half-Duplex", "Dining Wi-Fi (802.11)"],
          ["Full-Duplex", "Cat6 POS ↔ Switch ↔ KDS"],
          ["Access Reader", "Steren Biometric Clock"]
        ],
        table: {
          headers: ["OSI Layer", "TCP/IP", "PDU & Branch Protocol"],
          rows: [
            ["L7–L5 App/Pres/Sess", "Application", "Data · HTTPS / JSON / TLS 1.3"],
            ["L4 Transport", "Transport", "Segment · TCP (Reliable POS/DB)"],
            ["L3 Network", "Internet", "Packet · IPv4 (192.168.1.x)"],
            ["L2 Data Link", "Net. Access", "Frame · Ethernet 802.3 MAC"],
            ["L1 Physical", "Net. Access", "Bits · Cat6 UTP (4D-PAM5)"]
          ]
        }
      },
      es: {
        badge: "OSI / TCP-IP · FLUJO DATOS",
        name: "Cajas POS, Cocina KDS, Modos de Flujo y Modelo OSI",
        zone: "Mostrador y Cocina Planta Baja",
        subtitle: "Simplex · Half-Duplex · Full-Duplex · OSI y TCP/IP",
        whatIs: "Terminales POS, pantallas de menú y monitores KDS donde operan en hardware real los 3 modos de transmisión y el encapsulamiento OSI/TCP-IP.",
        visuals: [
          { src: "img/cj_counter_menus.jpg", cap: "Mostrador: 3 cajas POS, 5 pantallas Simplex de menú y KDS" },
          { src: "img/cj_kitchen_real.jpg", cap: "Línea de cocina con pantallas KDS colgantes en tiempo real" },
          { src: "img/image27.jpeg", cap: "Pantallas táctiles PAR PixelPoint y terminales bancarias" },
          { src: "img/image28.jpeg", cap: "Puerto Cat6 LAN Full-Duplex en la base de la caja POS" },
          { src: "img/image29.jpeg", cap: "Extensor HDMI unidireccional (modo Simplex) para menús" },
          { src: "img/image3.jpeg", cap: "Flujo de orden: Caja POS → LAN → Servidor BD → Pantalla KDS" }
        ],
        bullets: [
          "<strong>Los 3 Modos de Flujo en Sitio:</strong> <strong>Simplex</strong> (extensor HDMI unidireccional hacia las 5 pantallas de menú) · <strong>Half-Duplex</strong> (Wi-Fi comedor CSMA/CA) · <strong>Full-Duplex</strong> (envío/recepción simultáneo en cajas POS, Switch y Servidores Cat6).",
          "<strong>Encapsulamiento OSI y TCP/IP:</strong> Pulsa <strong>▶ Flujo Orden POS (OSI)</strong> abajo para ver viajar los paquetes 3D en vivo."
        ],
        specs: [
          ["Modo Simplex", "5 Menús Extensor HDMI"],
          ["Half-Duplex", "Wi-Fi Comedor (802.11)"],
          ["Full-Duplex", "Cat6 POS ↔ Switch ↔ KDS"],
          ["Control Personal", "Reloj Biométrico Steren"]
        ],
        table: {
          headers: ["Capa OSI", "TCP/IP", "PDU y Protocolo en Sucursal"],
          rows: [
            ["L7–L5 Aplic/Pres/Ses", "Aplicación", "Datos · HTTPS / JSON / TLS 1.3"],
            ["L4 Transporte", "Transporte", "Segmento · TCP (Orden/Cobro)"],
            ["L3 Red", "Internet", "Paquete · IPv4 (192.168.1.x)"],
            ["L2 Enlace Datos", "Acceso Red", "Trama · Ethernet 802.3 MAC"],
            ["L1 Física", "Acceso Red", "Bits · Cobre Cat6 (4D-PAM5)"]
          ]
        }
      }
    }
  ],

  // =========================================================================
  // COMPANY 2: HOTEL ELIZABETH — CIUDAD DEPORTIVA (7 CONCISE, RUBRIC-COMPLETE NODES)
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
      camPos: [0.9, 5.2, 9.8],
      camTarget: [-0.5, 1.9, 2.5],
      en: {
        badge: "MAIN NODE · LOBBY",
        name: "Reception Desk, CCTV & Main Network Node",
        zone: "Ground Floor Lobby",
        subtitle: "14 Data Nodes · 9 Staff · No Locked SITE or UPS",
        whatIs: "Primary front-desk hub housing guest check-in PCs, payment terminals, CCTV display, and the unlocked router/luggage nook.",
        visuals: [
          { src: "img/he_reception_close.jpg", cap: "Reception desk with dual check-in monitors & rate board" },
          { src: "img/he_lobby_cctv.jpg", cap: "Live multi-camera CCTV monitor mounted behind reception" },
          { src: "img/image6.jpg", cap: "Wall-mounted Totalplay optical router with unshielded Cat6 bundle" },
          { src: "img/image9.jpg", cap: "3 wireless/wired card payment terminals (PAX S920 & smart POS)" },
          { src: "img/image4.jpg", cap: "Networked HP LaserJet MFP printer under reception counter" }
        ],
        bullets: [
          "<strong>No Dedicated SITE:</strong> Main routing/MikroTik gear shares an unlocked luggage & locker room accessible to all <strong>9 confirmed staff</strong>.",
          "<strong>ISP & Power Vulnerabilities:</strong> Natural airflow, <strong>NO UPS</strong> backup, and no automatic failover confirmed between <strong>Totalplay & Megacable</strong>.",
          "<strong>Active Endpoints:</strong> <strong>14 data nodes</strong> across the building (6 PCs, 3 printers, and 5 POS card terminals; DHCP/NAT on router)."
        ],
        specs: [
          ["Dedicated SITE", "None (Luggage Nook)"],
          ["Power / Cooling", "No UPS · Natural Air"],
          ["ISP Providers", "Totalplay & Megacable"],
          ["Nodes / Staff", "14 Data Nodes · 9 Staff"]
        ]
      },
      es: {
        badge: "NODO CENTRAL · LOBBY",
        name: "Recepción, Monitoreo CCTV y Nodo Principal",
        zone: "Lobby Planta Baja",
        subtitle: "14 Nodos de Datos · 9 Empleados · Sin SITE ni UPS",
        whatIs: "Centro operativo en recepción donde convergen las PCs de check-in, terminales bancarias, monitor CCTV y el cuarto abierto de ruteo.",
        visuals: [
          { src: "img/he_reception_close.jpg", cap: "Mostrador de recepción con 2 monitores operativos" },
          { src: "img/he_lobby_cctv.jpg", cap: "Monitor multicámara de CCTV detrás de recepción" },
          { src: "img/image6.jpg", cap: "Router óptico Totalplay en repisa con cableado Cat6 expuesto" },
          { src: "img/image9.jpg", cap: "3 terminales punto de venta bancarias (PAX S920 y Android)" },
          { src: "img/image4.jpg", cap: "Impresora multifuncional HP conectada bajo mostrador" }
        ],
        bullets: [
          "<strong>Sin SITE Exclusivo:</strong> El router principal/MikroTik comparte cuarto abierto con guarda equipaje y casilleros accesible a los <strong>9 empleados</strong>.",
          "<strong>Hallazgos Críticos:</strong> Ventilación natural, <strong>SIN respaldo UPS</strong> y sin conmutación automática confirmada entre <strong>Totalplay y Megacable</strong>.",
          "<strong>Nodos Activos:</strong> <strong>14 nodos de datos</strong> totales (6 PCs, 3 impresoras y 5 terminales TPV; DHCP/NAT en router)."
        ],
        specs: [
          ["Cuarto SITE", "No (Junto a Equipaje)"],
          ["Energía / Clima", "Sin UPS · Aire Natural"],
          ["Proveedores ISP", "Totalplay y Megacable"],
          ["Nodos / Personal", "14 Nodos · 9 Empleados"]
        ]
      }
    },
    {
      id: "he_phones_safety",
      tag: "CALL MANAGER · EXT. TABLE",
      photos: [
        "img/image10.jpg",
        "img/image8.jpg",
        "img/image11.jpg",
        "img/he_comedor_red.jpg",
        "img/he_bar_interior.jpg",
        "img/he_bar_front.jpg"
      ],
      camPos: [9.4, 6.2, 9.4],
      camTarget: [3.6, 1.8, -1.2],
      en: {
        badge: "PBX · IP TABLE · SLA",
        name: "Panasonic PBX Telephony, IP Table & Safety",
        zone: "Lobby, Restaurant & Kitchen",
        subtitle: "Extensions & VoIP IP Table · 48h SLA · Alarms",
        whatIs: "Panasonic PBX voice switching system, Dahua IP CCTV, and emergency alerting linking reception, restaurant, bar, kitchen, and rooms.",
        visuals: [
          { src: "img/image10.jpg", cap: "Panasonic KX-NT511 & KX-DT543 phones with extension directory" },
          { src: "img/image8.jpg", cap: "Ceiling-mounted Dahua IP dome camera (~3 months retention)" },
          { src: "img/image11.jpg", cap: "Manual fire alarm bell switch on lobby structural pillar" },
          { src: "img/he_comedor_red.jpg", cap: "La Fuente Restaurant & back pass-through to Kitchen (Ext. 404)" },
          { src: "img/he_bar_interior.jpg", cap: "La Cava de Zoe Café & Bar interior & TV (Ext. 164)" },
          { src: "img/he_bar_front.jpg", cap: "Exterior frontage of La Fuente Restaurant & La Cava de Zoe" }
        ],
        bullets: [
          "<strong>Call Manager / PBX:</strong> Panasonic KX system routing internal extensions (dial <code>9</code> for outside line); VoIP IP addressing table below.",
          "<strong>PA / Voceo & Safety:</strong> No overhead PA speakers (staff notify room-by-room); equipped with manual fire bell, smoke chimes, silent police panic button & Dahua CCTV (~3 months).",
          "<strong>Support SLA:</strong> Outsourced to <em>Sistemas AGS</em> with up to <strong>48-hour response SLA</strong>."
        ],
        specs: [
          ["PBX System", "Panasonic KX-NT / DT"],
          ["PA / Voceo", "None (Room-by-Room)"],
          ["CCTV & Safety", "Dahua (3 mo) + Panic Btn"],
          ["External SLA", "Up to 48h (Sistemas AGS)"]
        ],
        table: {
          headers: ["Area / Department", "Ext.", "VoIP IP Range (/24)"],
          rows: [
            ["Reception (Dial 9 out)", "0 / 403", "192.168.20.10 – .19"],
            ["Reservations / Manager", "264 / 265", "192.168.20.20 – .29"],
            ["Accounting (1st Floor)", "402", "192.168.20.30 – .39"],
            ["Rooftop Laundry", "163", "192.168.20.40 – .59"],
            ["La Fuente / Cava Zoe Bar", "164", "192.168.20.60 – .79"],
            ["North Kitchen", "404", "192.168.20.80 – .99"]
          ]
        },
        hasAlarmBtn: true
      },
      es: {
        badge: "TELEFONÍA · TABLA IP · SLA",
        name: "Conmutador Panasonic, Tabla IP/Ext. y Seguridad",
        zone: "Lobby, Restaurante y Cocina",
        subtitle: "Tabla de Rango IP y Extensiones · SLA 48 h · Alarmas",
        whatIs: "Conmutador telefónico Panasonic KX, cámaras IP Dahua y alertamiento de emergencia entre recepción, restaurante, bar, cocina y pisos.",
        visuals: [
          { src: "img/image10.jpg", cap: "Teléfonos Panasonic KX-NT511 y KX-DT543 con directorio de extensiones" },
          { src: "img/image8.jpg", cap: "Cámara domo Dahua en techo (~3 meses de grabación)" },
          { src: "img/image11.jpg", cap: "Botón manual de alarma contra incendio en columna" },
          { src: "img/he_comedor_red.jpg", cap: "Restaurante La Fuente y conexión al fondo con Cocina (Ext. 404)" },
          { src: "img/he_bar_interior.jpg", cap: "Interior y pantalla en La Cava de Zoe Café & Bar (Ext. 164)" },
          { src: "img/he_bar_front.jpg", cap: "Acceso exterior a La Fuente Restaurant y La Cava de Zoe" }
        ],
        bullets: [
          "<strong>Telefonía y Tabla IP:</strong> Central Panasonic KX (salida externa con <code>9</code>); debajo la tabla de organización de subred IP y extensiones.",
          "<strong>Voceo y Emergencias:</strong> Sin altavoces de voceo (aviso habitación por habitación); cuenta con timbre de incendio, detectores de humo, botón de pánico silencioso y CCTV Dahua (~3 meses).",
          "<strong>Nivel de SLA:</strong> Soporte tercerizado con <em>Sistemas AGS</em> (tiempo de respuesta de <strong>hasta 48 horas</strong>)."
        ],
        specs: [
          ["Conmutador", "Panasonic KX-NT / DT"],
          ["Sistema Voceo", "No (Aviso Hab. por Hab.)"],
          ["CCTV y Alarma", "Dahua (3 m) + Pánico"],
          ["SLA Soporte", "Hasta 48 h (Sistemas AGS)"]
        ],
        table: {
          headers: ["Departamento / Área", "Ext.", "Rango de IPs VoIP (/24)"],
          rows: [
            ["Recepción (Salida con 9)", "0 / 403", "192.168.20.10 – .19"],
            ["Reservaciones / Gerencia", "264 / 265", "192.168.20.20 – .29"],
            ["Contabilidad (1.er Piso)", "402", "192.168.20.30 – .39"],
            ["Lavandería (Azotea)", "163", "192.168.20.40 – .59"],
            ["Rest. La Fuente / Bar", "164", "192.168.20.60 – .79"],
            ["Cocina Principal", "404", "192.168.20.80 – .99"]
          ]
        },
        hasAlarmBtn: true
      }
    },
    {
      id: "he_wifi_room119",
      tag: "WI-FI · SHANNON · RM 119",
      photos: [
        "img/image7.jpg",
        "img/he_atrium_up.jpg",
        "img/he_upper_corridor.jpg"
      ],
      camPos: [9.6, 12.2, 11.8],
      camTarget: [0.0, 5.4, 0.0],
      en: {
        badge: "WI-FI · SHANNON · RM 119",
        name: "Upper-Floor Switches, Dual SSIDs & Shannon Diagnosis",
        zone: "1st to 3rd Guest-Room Levels",
        subtitle: "UniFi Controller · Unmanaged Switches · Room 119 Fix",
        whatIs: "Extended-star floor distribution and UniFi wireless network serving the 3 U-shaped guest levels around the 4-story atrium.",
        visuals: [
          { src: "img/image7.jpg", cap: "Exposed unmanaged desktop switches & unlabeled UTP cables" },
          { src: "img/he_atrium_up.jpg", cap: "4-story central atrium creating U-shaped propagation geometry" },
          { src: "img/he_upper_corridor.jpg", cap: "Upper guest-room corridor & concrete partition walls" }
        ],
        bullets: [
          "<strong>Controller & 2 SSIDs:</strong> <strong>UniFi Network Server</strong> broadcasting <code>HOTELES ELIZABETH</code> (guests) and <code>CONTABILIDAD</code> (1st-floor accounting; no VPN/microwave).",
          "<strong>Unmanaged Switches:</strong> Upper floors use exposed desktop unmanaged switches on wall ledges without enclosures or TIA-606-B labels.",
          "<strong>Shannon Diagnosis (Room 119):</strong> Concrete wall attenuation drops SNR to ~6 dB ($C = 20\\log_2(1+3.98) \\approx 46.3\\text{ Mbps}$), forcing 256-QAM down to BPSK/QPSK; fix with wired Cat6 PoE AP."
        ],
        specs: [
          ["AP Controller", "UniFi Network Server"],
          ["Active SSIDs", "HOTELES ELIZABETH + CONTA."],
          ["Floor Switches", "Unmanaged (Exposed)"],
          ["Shannon @ 6 dB", "46.3 Mbps (Add PoE AP)"]
        ]
      },
      es: {
        badge: "WI-FI · SHANNON · HAB 119",
        name: "Switches en Pisos, 2 SSIDs y Diagnóstico Shannon",
        zone: "Niveles 1.º al 3.º de Habitaciones",
        subtitle: "Controladora UniFi · Switches No Admin. · Falla Hab. 119",
        whatIs: "Distribución horizontal en estrella extendida y cobertura inalámbrica UniFi en los 3 pisos de habitaciones alrededor del atrio.",
        visuals: [
          { src: "img/image7.jpg", cap: "Switches no administrables expuestos sobre cornisa sin etiquetas" },
          { src: "img/he_atrium_up.jpg", cap: "Atrio central de 4 niveles rodeado por pasillos en U" },
          { src: "img/he_upper_corridor.jpg", cap: "Pasillos superiores y muros sólidos que atenúan la señal" }
        ],
        bullets: [
          "<strong>Controladora y 2 SSIDs:</strong> <strong>UniFi Network Server</strong> emitiendo <code>HOTELES ELIZABETH</code> (huéspedes) y <code>CONTABILIDAD</code> (1.er piso; sin VPN ni antenas microondas).",
          "<strong>Switches No Administrables:</strong> Repisas con switches domésticos sueltos sin gabinete ni etiquetado TIA-606-B.",
          "<strong>Teorema de Shannon (Hab. 119):</strong> La atenuación de muros cae a ~6 dB SNR ($C = 20\\log_2(1+3.98) \\approx 46.3\\text{ Mbps}$), degradando de QAM a QPSK/BPSK; solución: AP PoE Cat6."
        ],
        specs: [
          ["Controladora", "UniFi Network Server"],
          ["2 SSIDs", "HOTELES ELIZABETH + CONTA."],
          ["Switches Piso", "No Administrables Sueltos"],
          ["Shannon (6 dB)", "46.3 Mbps (Poner AP PoE)"]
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
        badge: "ELEVATOR · EMI ISOLATION",
        name: "6-Level Passenger Elevator & Vestibule",
        zone: "South-West Core (B1 to Rooftop)",
        subtitle: "Stainless Sliding Doors · Riser EMI Separation",
        whatIs: "Vertical passenger elevator core connecting Basement Parking (B1), Ground-Floor Lobby (PB), Guest Floors 1–3, and Rooftop.",
        visuals: [
          { src: "img/he_elev_doors.jpg", cap: "Stainless-steel sliding elevator doors & accessibility badge" },
          { src: "img/he_elev_table.jpg", cap: "Elevator vestibule with octagonal wood table & equipal chairs" },
          { src: "img/he_atrium_up.jpg", cap: "Upper guest-floor landings served by the vertical core" }
        ],
        bullets: [
          "<strong>Exact Layout:</strong> Positioned at the south-west corner of the Lobby beside the two restrooms, rising across all 6 levels.",
          "<strong>Cabling & EMI Criteria:</strong> UTP copper risers must route via separate stair/service conduits away from traction motors to avoid induced EMI noise.",
          "<strong>Recommended Backbone:</strong> Upgrade inter-floor vertical links to dielectric Corning fiber or shielded Panduit Cat6A."
        ],
        specs: [
          ["Levels Served", "6 (B1 → PB → 1F–3F → Roof)"],
          ["Lobby Location", "South-West Vestibule"],
          ["Door Type", "2-Panel Stainless Steel"],
          ["UTP Rule", "Separate from Motor EMI"]
        ]
      },
      es: {
        badge: "ELEVADOR · AISLAMIENTO EMI",
        name: "Ascensor / Elevador de 6 Niveles y Vestíbulo",
        zone: "Núcleo Suroeste (Sótano a Azotea)",
        subtitle: "Puertas de Acero Inoxidable · Separación de Ductos EMI",
        whatIs: "Núcleo vertical de transporte que comunica el Estacionamiento (B1), Lobby en Planta Baja, Pisos 1.º al 3.º y Azotea.",
        visuals: [
          { src: "img/he_elev_doors.jpg", cap: "Puertas corredizas de acero inoxidable del ascensor" },
          { src: "img/he_elev_table.jpg", cap: "Vestíbulo frente al elevador con mesa octagonal y equipales" },
          { src: "img/he_atrium_up.jpg", cap: "Conexión vertical hacia los 3 niveles de habitaciones" }
        ],
        bullets: [
          "<strong>Ubicación Real:</strong> Esquina suroeste del Lobby junto a los 2 baños, subiendo de forma continua por los 6 niveles.",
          "<strong>Criterio contra Ruido EMI:</strong> El cableado vertical UTP debe viajar por cubos separados de los motores del ascensor para evitar interferencia electromagnética.",
          "<strong>Mejora Recomendada:</strong> Migrar enlaces verticales entre pisos a fibra óptica Corning o Cat6A blindado Panduit."
        ],
        specs: [
          ["Niveles", "6 (Sótano a Azotea)"],
          ["Ubicación P.B.", "Vestíbulo Suroeste"],
          ["Puertas", "Acero Inoxidable 2 Hojas"],
          ["Norma Cableado", "Separado de Motores EMI"]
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
        badge: "BUILDING · B1 PARKING",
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
        name: "Secondary IDF Rack: Panasonic PBX & Voice Blocks",
        zone: "Rooftop Laundry / Service Nook",
        subtitle: "2-Post Open IDF · 2 Panasonic PBX · No UPS or Ground",
        whatIs: "Secondary Intermediate Distribution Frame (IDF) 2-post rack installed beside laundry linens, housing PBX chassis, voice blocks, and an auxiliary router.",
        visuals: [
          { src: "img/image5.jpg", cap: "Open 2-post IDF rack next to towels: 2 Panasonic PBX, 110 blocks & Linksys" },
          { src: "img/image6.jpg", cap: "Auxiliary Wi-Fi router feeding upper service & rooftop zones" },
          { src: "img/he_facade_front.jpg", cap: "Top rooftop level housing Laundry (Ext. 163) & Maintenance" }
        ],
        bullets: [
          "<strong>IDF Hardware:</strong> 2 Panasonic KX PBX units, 2 multipair 110 voice punch-down blocks, Linksys router, and Panduit vertical duct.",
          "<strong>Critical Vulnerability:</strong> Exposed to lint/humidity next to folded towels and plugged into a residential power strip with <strong>NO UPS or physical ground</strong>.",
          "<strong>Proposal:</strong> Enclose in a locked wall NEMA cabinet, add dedicated UPS + grounding, and label ports per ANSI/TIA-606-B."
        ],
        specs: [
          ["IDF Hardware", "2 Panasonic PBX + Linksys"],
          ["Voice Wiring", "2 Multipair 110 Blocks"],
          ["Power / Ground", "Power Strip · No UPS"],
          ["Location Risk", "Open Next to Laundry"]
        ]
      },
      es: {
        badge: "AZOTEA · RACK IDF",
        name: "Rack Secundario IDF: Conmutador PBX y Regletas",
        zone: "Cuarto de Lavandería / Servicio (Azotea)",
        subtitle: "IDF Abierto 2 Postes · 2 PBX Panasonic · Sin UPS ni Tierra",
        whatIs: "Bastidor de distribución intermedia (IDF) de 2 postes ubicado junto a estantes de lavandería, con centrales telefónicas, regletas de voz y router auxiliar.",
        visuals: [
          { src: "img/image5.jpg", cap: "Rack IDF junto a toallas: 2 centrales Panasonic, regletas 110 y Linksys" },
          { src: "img/image6.jpg", cap: "Router auxiliar para cobertura en zona superior de servicio" },
          { src: "img/he_facade_front.jpg", cap: "Nivel superior de azotea (Lavandería Ext. 163 y Mantenimiento)" }
        ],
        bullets: [
          "<strong>Equipo en IDF:</strong> 2 centrales Panasonic KX, 2 regletas telefónicas multipar, equipo Linksys y canaleta vertical Panduit.",
          "<strong>Riesgo Crítico:</strong> Expuesto a pelusa/humedad junto a toallas y conectado a un multicontacto doméstico <strong>SIN UPS ni tierra física</strong>.",
          "<strong>Propuesta:</strong> Migrar a gabinete cerrado de pared con llave, instalar UPS con puesta a tierra y etiquetar bajo ANSI/TIA-606-B."
        ],
        specs: [
          ["Equipos IDF", "2 PBX Panasonic + Linksys"],
          ["Cableado Voz", "2 Regletas Multipar 110"],
          ["Energía / Tierra", "Multicontacto · Sin UPS"],
          ["Riesgo Físico", "Abierto en Lavandería"]
        ]
      }
    },
    {
      id: "he_cloud_saas",
      tag: "CLOUD · MONTHLY HOSTING",
      photos: [
        "img/he_cloud_diagram.svg",
        "img/he_reception_close.jpg",
        "img/image9.jpg"
      ],
      camPos: [0.0, 21.8, 13.2],
      camTarget: [0.0, 17.8, -2.0],
      en: {
        badge: "CLOUD · MONTHLY HOSTING",
        name: "Cloud SaaS: Reservatio, GoDaddy Hosting & Zoho Mail",
        zone: "External Cloud Services (WAN)",
        subtitle: "0 Local Servers · Monthly GoDaddy Plan & Mail Protocols",
        whatIs: "External SaaS and web-hosting platforms replacing all local server roles (DB, Web, Mail, DNS, and Backups) over encrypted WAN.",
        visuals: [
          { src: "img/he_cloud_diagram.svg", cap: "Cloud SaaS architecture: Reservatio, GoDaddy & Zoho Mail over TLS" },
          { src: "img/he_reception_close.jpg", cap: "Front-desk client PCs accessing Reservatio Cloud via HTTPS" },
          { src: "img/image9.jpg", cap: "Encrypted payment gateways: Stripe, BBVA & Banregio" }
        ],
        bullets: [
          "<strong>Server Roles in Cloud:</strong> 0 physical servers on-site; <strong>DB & Prod/Backups</strong> on <em>Reservatio</em>, <strong>Web & DNS</strong> on <em>GoDaddy</em>, <strong>Mail</strong> on <em>Zoho</em> (DEV/QA handled by SaaS vendors).",
          "<strong>What Monthly GoDaddy Hosting Includes ($59–$299 MXN/mo):</strong> NVMe SSD storage, unmetered bandwidth, free HTTPS SSL certificate, cPanel, MySQL DBs, managed DNS, and 99.9% uptime.",
          "<strong>Mail & Payments:</strong> <em>Zoho Mail</em> (IMAP 993 / SMTP 465 SSL, SPF/DKIM/DMARC) + <em>Stripe, BBVA & Banregio</em> TLS payment processing."
        ],
        specs: [
          ["PMS & Cloud DB", "Reservatio SaaS (HTTPS)"],
          ["Monthly Hosting", "GoDaddy ($59–$299/mo)"],
          ["Corporate Mail", "Zoho Mail (SSL / DKIM)"],
          ["Card Gateways", "Stripe · BBVA · Banregio"]
        ],
        table: {
          headers: ["Cloud Provider", "Monthly Plan Deliverables & Protocols"],
          rows: [
            ["GoDaddy Hosting", "NVMe SSD · Unmetered BW · Free SSL · cPanel · MySQL · 99.9%"],
            ["Zoho Mail Suite", "IMAP 993 · POP3 995 · SMTP 465/587 · TLS · SPF/DKIM"],
            ["Reservatio PMS", "HTTPS / TLS 1.3 · Real-time cloud DB + auto backups"]
          ]
        }
      },
      es: {
        badge: "CLOUD · PAGO HOSTING",
        name: "Servicios Cloud: Reservatio, GoDaddy y Zoho Mail",
        zone: "Plataformas Externas en la Nube (WAN)",
        subtitle: "0 Servidores Físicos · Qué Ofrece el Hosting Mensual",
        whatIs: "Plataformas en la nube que cubren todos los roles de servidor (Base de Datos, Web, Correo, DNS y Respaldos) sin hardware de servidor en el hotel.",
        visuals: [
          { src: "img/he_cloud_diagram.svg", cap: "Arquitectura Cloud: Reservatio, GoDaddy y Zoho Mail cifrados por TLS" },
          { src: "img/he_reception_close.jpg", cap: "Terminales cliente en recepción conectadas a Reservatio por HTTPS" },
          { src: "img/image9.jpg", cap: "Pasarelas cifradas de cobro: BBVA, Banregio y Stripe" }
        ],
        bullets: [
          "<strong>Roles de Servidor en Nube:</strong> 0 servidores locales; <strong>BD, Producción y Respaldos</strong> en <em>Reservatio</em>, <strong>Web y DNS</strong> en <em>GoDaddy</em>, <strong>Correo</strong> en <em>Zoho</em> (DEV/QA gestionados por los proveedores SaaS).",
          "<strong>Qué Ofrece el Pago Mensual de GoDaddy ($59–$299 MXN/mes):</strong> Almacenamiento SSD NVMe, transferencia no medida, certificado SSL HTTPS gratis, panel cPanel, bases MySQL, DNS y 99.9% de disponibilidad.",
          "<strong>Correo y Pagos:</strong> <em>Zoho Mail</em> (IMAP 993 / SMTP 465 SSL, SPF/DKIM/DMARC) + cobros cifrados con <em>Stripe, BBVA y Banregio</em>."
        ],
        specs: [
          ["Reservas y BD", "Reservatio Cloud (HTTPS)"],
          ["Hosting Mensual", "GoDaddy ($59–$299/mes)"],
          ["Correo", "Zoho Mail (SSL / DKIM)"],
          ["Pasarelas Pago", "Stripe · BBVA · Banregio"]
        ],
        table: {
          headers: ["Proveedor Nube", "Qué Incluye el Pago Mensual y Protocolos"],
          rows: [
            ["GoDaddy Hosting", "SSD NVMe · Ancho banda ilim. · SSL gratis · cPanel · MySQL · 99.9%"],
            ["Zoho Mail Suite", "IMAP 993 · POP3 995 · SMTP 465/587 · TLS · SPF/DKIM"],
            ["Reservatio PMS", "HTTPS / TLS 1.3 · BD en tiempo real + respaldo en nube"]
          ]
        }
      }
    }
  ]
};
