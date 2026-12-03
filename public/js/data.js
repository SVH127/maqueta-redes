// Complete Floorplan-Accurate Bilingual (EN / ES) Technical Database + Real Site Photos
window.MAQUETA_DATA = {
  ui: {
    en: {
      projectBadge: "TEAM #11 · CONTROL C + CTRL V",
      titleCJ: "Carl's Jr. — Garza Sada Branch (1:1 3D MDF & Floorplan)",
      subCJ: "Primary Case · Exact Floorplan + Real Photos · 48 Wired Nodes",
      titleHotel: "Hotel Elizabeth — Ciudad Deportiva (6-Level 3D Architecture)",
      subHotel: "Complementary Case · 6 Levels (Parking to Rooftop Laundry/Routers)",
      btnSceneCJ: "🍔 Carl's Jr.",
      btnSceneHotel: "🏨 Hotel Elizabeth (6 Lvls)",
      btnCutaway: "🏢 Full Maqueta",
      btnRoomNSQK: "👁️ Inside SITE (NSQK 360°)",
      btnOrderSim: "▶ POS Order Flow (OSI)",
      btnFailover: "⚡ ISP Failover Test",
      btnAlarms: "🔔 Alarms & Voceo (I28/I53)",
      btnTerminal: "💻 SSH & Tasks 1–3 CLI",
      railTitle: "Interactive 3D Nodes",
      secNotePrefix: "Security / Field Note: ",
      photoLabel: "📸 On-Site Photographic Evidence (Click to enlarge):",
      controlsHint: "Left-drag: Orbit 360°  |  Right-drag: Pan  |  Scroll: Zoom  |  Use Floor Pills above to slice levels!",
      alarmModalTitle: "Incident Alarm & Voceo Chime Simulator (Rubric I28 & I53)",
      alarmModalSub: "Click any incident below to trigger visual 3D alerts and real acoustic signaling patterns:"
    },
    es: {
      projectBadge: "EQUIPO #11 · CONTROL C + CTRL V",
      titleCJ: "Carl's Jr. — Sucursal Garza Sada (Maqueta 3D 1:1 y Croquis)",
      subCJ: "Caso Principal · Croquis Real + Evidencia Fotográfica · 48 Nodos",
      titleHotel: "Hotel Elizabeth — Ciudad Deportiva (Maqueta 3D de 6 Niveles)",
      subHotel: "Caso Complementario · 6 Niveles (Estacionamiento a Azotea/Lavandería)",
      btnSceneCJ: "🍔 Carl's Jr.",
      btnSceneHotel: "🏨 Hotel Elizabeth (6 Pisos)",
      btnCutaway: "🏢 Maqueta Completa",
      btnRoomNSQK: "👁️ Entrar al SITE (NSQK 360°)",
      btnOrderSim: "▶ Flujo Orden POS (OSI)",
      btnFailover: "⚡ Prueba Respaldo ISP",
      btnAlarms: "🔔 Alarmas y Voceo (I28/I53)",
      btnTerminal: "💻 Consola SSH y Tareas 1–3",
      railTitle: "Nodos 3D Interactivos",
      secNotePrefix: "Nota de Seguridad / Campo: ",
      photoLabel: "📸 Evidencia Fotográfica Real en Sitio (Clic para ampliar):",
      controlsHint: "Clic izq: Girar 360°  |  Clic der: Mover  |  Rueda: Zoom  |  ¡Usa la barra de Pisos arriba para ver cada nivel!",
      alarmModalTitle: "Simulador de Alarmas y Timbrados de Voceo (Reactivos I28 e I53)",
      alarmModalSub: "Haz clic en cada incidente para activar la alerta visual en 3D y escuchar su patrón acústico real:"
    }
  },

  alarms: [
    {
      id: "fire",
      en: { name: "Code Red — Smoke / Fire Alarm (NFPA 72 Temporal-3)", desc: "3 high-decibel pulses (>85 dB) + solid red detector LED. Triggers portable extinguisher response & evacuation." },
      es: { name: "Código Rojo — Humo / Incendio (NFPA 72 Temporal-3)", desc: "3 pulsos acústicos (>85 dB) + LED rojo fijo en sensor Hikvision / hotel. Activa extintores y evacuación." }
    },
    {
      id: "intrusion",
      en: { name: "SITE Intrusion / Perimeter Breach Siren", desc: "Alternating dual-frequency Hikvision siren + push alert when upstairs SITE glass door or stairwell PIR triggers." },
      es: { name: "Sirena de Intrusión en SITE / Brecha Perimetral", desc: "Tono bitonal rápido en panel Hikvision + alerta remota ante apertura no autorizada del SITE o sensor de escaleras." }
    },
    {
      id: "panic",
      en: { name: "Silent Hold-Up Panic Button (Police Dispatch)", desc: "ZERO audible room sound (protects staff during robbery); dispatches silent IP/phone alert to police." },
      es: { name: "Botón de Pánico Silencioso (Enlace Policial)", desc: "CERO sonido en local para no alertar al intruso; envía alerta muda directa a corporación policial." }
    },
    {
      id: "ups_battery",
      en: { name: "UPS Power Outage & Low-Battery Alert (Tripp Lite / CDP)", desc: "Periodic beep on utility blackout, escalating to rapid 1 beep/s below 20% battery runtime." },
      es: { name: "Falla Eléctrica y Batería Crítica en UPS (Tripp Lite / CDP)", desc: "Pitido espaciado en modo respaldo y pitido rápido continuo cuando resta <20% de batería." }
    },
    {
      id: "dingdong",
      en: { name: "SIP IP Public Address Pre-Page Chime (Ding-Dong)", desc: "Standard ascending/descending chime (~65 dB) used in commercial VoIP PA paging (not physically installed on-site)." },
      es: { name: "Timbrado Pre-Anuncio de Voceo IP SIP (Ding-Dong)", desc: "Doble tono suave (~65 dB) estándar en altavoces IP SIP (no instalado físicamente en las sucursales)." }
    }
  ],

  carlsjr: [
    {
      id: "cj_rack",
      tag: "I21 · I22 · I23 · I27",
      photos: ["img/image13.jpeg", "img/image12.jpeg"],
      camPos: [3.6, 5.25, 0.25],
      camTarget: [3.95, 4.65, -2.15],
      en: {
        name: "2-Post Vertical MDF/IDF Rack, Floor Fan & Safe",
        zone: "Upstairs SITE (Top-Right Wall)",
        subtitle: "White Tiled Walls · Diamond-Plate Gray Floor · Annexes 1.0–1.1",
        desc: "Open black 2-post relay rack bolted to the textured gray diamond-plate floor inside the white-tiled upstairs SITE (marked by the blue 'SITE' sign & red extinguisher at the glass door). Features curved rear cable bundles, a white floor fan for airflow cooling, and a gray combination safe/locker beside it.",
        secNote: "Exact architectural blueprints restricted; cleaned deeply every 2 months.",
        specs: [
          ["SITE Walls/Floor", "White Tile / Gray Plate"],
          ["Rack Type", "2-Post Open Vertical"],
          ["Cooling", "White Floor Fan (q/2mo)"],
          ["Adjacent Gear", "Gray Safe & Lockers"]
        ]
      },
      es: {
        name: "Rack Vertical de 2 Postes (MDF/IDF), Ventilador y Caja Fuerte",
        zone: "SITE Planta Alta (Muro Superior Der.)",
        subtitle: "Loseta Blanca · Suelo Gris con Textura · Anexos 1.0–1.1",
        desc: "Rack negro abierto de 2 postes anclado al suelo gris antiderrapante dentro del SITE de loseta blanca (identificado con el letrero azul 'SITE' y extintor rojo junto a la puerta de cristal). Cuenta con mazos curvos de cables traseros, ventilador circular blanco de piso y caja fuerte/casillero gris a la derecha.",
        secNote: "Planos arquitectónicos reservados por seguridad; limpieza profunda cada 2 meses.",
        specs: [
          ["Muros / Piso", "Loseta Blanca / Gris Text."],
          ["Tipo de Rack", "Vertical Abierto 2 Postes"],
          ["Enfriamiento", "Ventilador Piso (c/2m)"],
          ["Contiguo", "Caja Fuerte y Casilleros"]
        ]
      }
    },
    {
      id: "cj_router",
      tag: "I29 · I30 · I33 · I56",
      photos: ["img/image13.jpeg", "img/image20.jpeg"],
      camPos: [3.1, 4.85, -0.55],
      camTarget: [3.85, 4.47, -2.15],
      en: {
        name: "ZTE Fiber Router/ONT & Telmex Firewall",
        zone: "Rack Mid-Shelf",
        subtitle: "Telmex 350–500 Mbps FTTH + Totalplay Backup · DNS 8.8.8.8",
        desc: "Single-mode GPON fiber-optic demarcation gateway provided by primary ISP Telmex (350–500 Mbps), backed up by Totalplay. Handles local DHCP leasing, NAT, and perimeter stateful firewalling (Corning SMF-28 fiber recommended).",
        secNote: "Master SLA withheld; complemented with Telmex Enterprise SLA (99.5–99.9% uptime, 1–4 h critical MTTR vs. 72 h SMB) + Totalplay instant failover.",
        specs: [
          ["Primary ISP", "Telmex 350–500 Mbps"],
          ["Backup ISP", "Totalplay Failover"],
          ["WAN Medium", "Single-Mode Fiber"],
          ["DHCP / DNS", "ZTE Router / 8.8.8.8"]
        ]
      },
      es: {
        name: "Router/ONT Óptico ZTE y Firewall Telmex",
        zone: "Repisa Media del Rack",
        subtitle: "Telmex Fibra 350–500 Mbps + Respaldo Totalplay · DNS 8.8.8.8",
        desc: "Terminal óptica monomodo GPON de Telmex (350–500 Mbps) con enlace secundario Totalplay. Ejecuta DHCP local, NAT y cortafuegos perimetral (se recomienda fibra Corning SMF-28 Ultra).",
        secNote: "SLA corporativo reservado; complementado con SLA oficial Telmex Empresarial (99.5–99.9%, 1–4 h crítico vs. 72 h PyME) + respaldo Totalplay.",
        specs: [
          ["ISP Dedicado", "Telmex 350–500 Mbps"],
          ["ISP Respaldo", "Totalplay"],
          ["Medio WAN", "Fibra Monomodo FTTH"],
          ["DHCP / DNS", "Router ZTE / 8.8.8.8"]
        ]
      }
    },
    {
      id: "cj_switch_patch",
      tag: "I25 · I31 · I32 · I54",
      photos: ["img/image14.jpeg", "img/image16.jpeg"],
      camPos: [3.2, 5.65, -0.55],
      camTarget: [3.85, 5.45, -2.15],
      en: {
        name: "Grandstream 48p Managed Switch & Cat6 Patch Panel",
        zone: "Rack Upper Section",
        subtitle: "Full-Duplex 1000BASE-T (4D-PAM5) · PoE · TIA-606-B Table",
        desc: "1 Grandstream 48-port Gigabit PoE managed switch (SSH via PuTTY; 0 unmanaged switches) organized with horizontal cable managers and a labeled 48-port Cat6 Patch Panel wired in Live Solid UTP Cat6 (250 MHz, T568B).",
        secNote: "Full hostname roster restricted; below is the ANSI/TIA-606-B Patch Panel ↔ Faceplate ↔ Node table (Panduit TX6000 pure 23 AWG copper recommended).",
        specs: [
          ["Managed Switch", "Grandstream 48p PoE"],
          ["Unmanaged Sw.", "0 (None on-site)"],
          ["Flow & Coding", "Full-Duplex · 4D-PAM5"],
          ["Nyquist Cap.", "1 Gbps (250 MHz Cat6)"]
        ],
        table: {
          headers: ["Patch Port", "Faceplate ID", "Zone", "Connected Node"],
          rows: [
            ["PP01-01..14", "Direct Rack", "SITE", "14 Local Prod Servers"],
            ["PP01-15..16", "FP-UF-01", "SITE Desk", "2 Admin Laptops (Win10/11)"],
            ["PP01-17..22", "FP-GF-02..04", "Counter", "Viva Connect POS (PoE)"],
            ["PP01-23..27", "FP-GF-05..07", "Kitchen", "Pixel Point KDS + HDMI"],
            ["PP01-28..31", "FP-GF-08..09", "Registers", "4 Epson/HP Printers"],
            ["PP01-32", "FP-CEIL-AP01", "Dining", "Aruba Instant On AP"],
            ["PP01-33..44", "FP-ACC / CCTV", "Branch", "Steren Bio + Hikvision 4MP"],
            ["PP01-48", "Direct Rack", "WAN", "ZTE Router Uplink"]
          ]
        }
      },
      es: {
        name: "Switch Administrable Grandstream 48p y Patch Panel Cat6",
        zone: "Parte Superior del Rack",
        subtitle: "Full-Duplex 1000BASE-T (4D-PAM5) · PoE · Tabla TIA-606-B",
        desc: "1 Switch administrable Grandstream de 48 puertos Gigabit PoE (SSH vía PuTTY; 0 switches no administrables) con organizadores horizontales negros y Patch Panel Cat6 de 48 puertos etiquetado con UTP Cat6 Live Solid (250 MHz, T568B).",
        secNote: "Hostnames reservados; debajo el mapeo ANSI/TIA-606-B Patch Panel ↔ Faceplate ↔ Nodo (se recomienda Panduit TX6000 100% cobre 23 AWG).",
        specs: [
          ["Switch Admin.", "Grandstream 48p PoE"],
          ["No Admin.", "0 en sucursal"],
          ["Flujo / Línea", "Full-Duplex · 4D-PAM5"],
          ["Techo Nyquist", "1 Gbps (250 MHz Cat6)"]
        ],
        table: {
          headers: ["Patch Panel", "Faceplate", "Área", "Nodo Conectado"],
          rows: [
            ["PP01-01..14", "Directo Rack", "SITE", "14 Servidores Producción"],
            ["PP01-15..16", "FP-PA-01", "Escritorio", "2 Laptops Cliente Win10/11"],
            ["PP01-17..22", "FP-PB-02..04", "Mostrador", "Terminales POS Viva Connect"],
            ["PP01-23..27", "FP-PB-05..07", "Cocina", "Pantallas Pixel Point + HDMI"],
            ["PP01-28..31", "FP-PB-08..09", "Cajas", "4 Impresoras"],
            ["PP01-32", "FP-TECHO-AP1", "Comedor", "1 AP HPE Aruba Instant On"],
            ["PP01-33..44", "FP-ACC / CCTV", "Sucursal", "Biométrico Steren + Cámaras"],
            ["PP01-48", "Directo Rack", "WAN", "Uplink Router ZTE Telmex"]
          ]
        }
      }
    },
    {
      id: "cj_servers",
      tag: "I42 · I45–I50",
      photos: ["img/image15.jpeg", "img/image17.jpeg"],
      camPos: [3.1, 5.05, -0.55],
      camTarget: [3.85, 4.85, -2.15],
      en: {
        name: "14 Production Servers (Vertical Nodes), DVR & 6 TB Cloud",
        zone: "Rack Center & Lower Rails",
        subtitle: "13 DB + 1 Admin · SBE Tech DVR · Grupo Asesores 6 TB Cloud",
        desc: "Vertical server units with blue status LEDs running 14 Production instances (13 Databases + 1 Admin; DEV & QA centralized at corporate HQ), plus SBE Tech DDBR DVR, blue/white security control boxes, and 6 TB cloud hosting/backup with Grupo Asesores.",
        secNote: "DBMS schemas & corporate cloud email withheld against SQLi and phishing.",
        specs: [
          ["Total Servers", "14 (13 DB + 1 Admin)"],
          ["Lifecycle Env.", "Production Only (I47)"],
          ["Cloud Hosting", "Grupo Asesores (6 TB)"],
          ["Remote Access", "RustDesk Encrypted"]
        ]
      },
      es: {
        name: "14 Servidores en Producción, DVR y Respaldo Nube 6 TB",
        zone: "Centro y Parte Media-Baja del Rack",
        subtitle: "13 Base de Datos + 1 Admin · DVR SBE Tech · Nube 6 TB",
        desc: "Módulos verticales con LEDs azules que alojan 14 instancias en Producción (13 BD + 1 Admin; DEV y QA centralizados en corporativo), grabador SBE Tech DDBR, gabinetes azul/blanco de seguridad y 6 TB en la nube con Grupo Asesores.",
        secNote: "Esquemas SQL y cuentas de correo corporativo reservados contra inyección SQL y phishing.",
        specs: [
          ["Servidores", "14 (13 BD + 1 Admin)"],
          ["Ambiente", "Producción (I47)"],
          ["Hosting Nube", "Grupo Asesores (6 TB)"],
          ["Soporte Remoto", "RustDesk"]
        ]
      }
    },
    {
      id: "cj_ups_power",
      tag: "I26 · I41 · I28",
      photos: ["img/image22.jpeg", "img/image24.jpeg", "img/image18.jpeg", "img/image21.jpeg"],
      camPos: [0.2, 6.2, 7.2],
      camTarget: [0.1, 4.3, 3.6],
      en: {
        name: "Electrical Room (Physical Ground + AMCR) & Rack UPS",
        zone: "Separate Upstairs Electrical Room & Rack Base",
        subtitle: "3 Grounded Panels · AMCR Regulator · Star Figure ⭐ · Orange Outlets",
        desc: "Across the upstairs hall (next to the iconic yellow Carl's Jr. Star figure ⭐ and stairs) sits the dedicated Electrical Room featuring 3 grounded breaker panels with metallic conduits, electrical hazard & evacuation signage, and the AMCR voltage regulator — paired with orange isolated-ground outlets and Tripp Lite/CDP UPS units inside the SITE.",
        secNote: "Isolated-ground orange receptacles shield Cat6 pairs from induced EMI noise, preserving high Shannon SNR.",
        specs: [
          ["UPS Units", "Tripp Lite & CDP"],
          ["Regulator", "AMCR (Electrical Room)"],
          ["Wall Outlets", "Orange Isolated Ground"],
          ["Panels", "3 Grounded Conduits"]
        ]
      },
      es: {
        name: "Cuarto Eléctrico (Tierra Física y Regulador AMCR) + UPS",
        zone: "Cuarto Eléctrico Contiguo y Base del Rack",
        subtitle: "3 Tableros Tierra Física · Regulador AMCR · Figura Estrella ⭐",
        desc: "Frente al SITE (junto a la Figura Estrella amarilla ⭐ y las escaleras) se ubica el cuarto eléctrico dedicado con 3 tableros metálicos de puesta a tierra física, señalética de riesgo eléctrico y evacuación, y el regulador AMCR — complementados dentro del SITE con contactos naranjas de tierra aislada y UPS Tripp Lite/CDP.",
        secNote: "La tierra aislada elimina ruido electromagnético inducido (EMI), protegiendo la capacidad de Shannon en Cat6.",
        specs: [
          ["Unidades UPS", "Tripp Lite y CDP"],
          ["Regulador", "AMCR en Cuarto Eléc."],
          ["Contactos", "Naranja Tierra Aislada"],
          ["Tableros", "3 con Tubería Metálica"]
        ]
      }
    },
    {
      id: "cj_desk",
      tag: "I43 · I59 · Tasks 1–3",
      photos: ["img/image19.jpeg", "img/image20.jpeg"],
      camPos: [0.6, 5.15, 0.15],
      camTarget: [0.65, 4.45, -2.35],
      en: {
        name: "Black Monitoring Desk: 2 Admin Screens + 3rd CCTV Screen",
        zone: "Upstairs SITE (Top-Left Wall)",
        subtitle: "Router · Phone · Keyboards · White Printer · Silver Laptop · Annex 1.7",
        desc: "Exact layout from your sketch & Annex 1.7: black desk holding a small router & phone/labeler on the left, 2 monitors with keyboards/mice in the center, a white printer & closed silver laptop, and a right-hand PC tower supporting the angled 3rd monitor displaying the live 9-camera Hikvision CCTV grid.",
        secNote: "1 Admin profile + 1 Read-Only profile (password change q/2 mo), Unlimited MB folder quotas, 48 wired nodes, and 20–35 estimated rotating QSR staff.",
        specs: [
          ["Desk Screens", "2 Admin + 1 CCTV Grid"],
          ["User Profiles", "1 Admin / 1 Read-Only"],
          ["Folder Quota", "Unlimited (500 GB)"],
          ["Nodes / Staff", "48 Nodes / 20–35 Staff"]
        ],
        hasTerminal: true
      },
      es: {
        name: "Escritorio Negro: 2 Pantallas Admin + 3.ª Pantalla CCTV",
        zone: "SITE Planta Alta (Muro Superior Izq.)",
        subtitle: "Router · Teléfono · Teclados · Impresora Blanca · Laptop · Anexo 1.7",
        desc: "Calcado de tu croquis y del Anexo 1.7: escritorio negro con pequeño router y teléfono a la izquierda, 2 pantallas centrales con teclado y mouse, impresora blanca y laptop gris con estrella amarilla, más el módulo derecho con gabinete PC sosteniendo la 3.ª pantalla inclinada con las cámaras Hikvision.",
        secNote: "1 perfil Admin + 1 Solo Lectura (cambio de contraseña c/2 meses), carpetas Sin Límite de cuota, 48 nodos cableados y 20–35 empleados estimados.",
        specs: [
          ["Pantallas", "2 Admin + 1 Grid CCTV"],
          ["Perfiles", "1 Admin / 1 Lectura"],
          ["Cuota Carpetas", "Sin límite (500 GB)"],
          ["Nodos / Personal", "48 Nodos / 20–35 Emp."]
        ],
        hasTerminal: true
      }
    },
    {
      id: "cj_hikvision",
      tag: "I28 · I40 · I53",
      photos: ["img/image25.jpeg", "img/image26.jpeg"],
      camPos: [3.8, 5.45, 2.55],
      camTarget: [3.95, 5.45, 0.35],
      en: {
        name: "Blue 'SITE' Doorway, Hikvision Cameras & Smoke/PIR Sensors",
        zone: "SITE Entrance, Corner & Stairwell",
        subtitle: "2 Cameras + Stairwell Sensor + Ceiling Detector · Annexes 1.13–1.14",
        desc: "Matches your sketch: 1 camera in the bottom-left inside corner of the SITE, 1 camera outside upper-right beside the blue 'SITE' sign, 1 ceiling Hikvision smoke/PIR sensor inside the SITE, and 1 motion sensor in the stairwell landing.",
        secNote: "Alarm disarm codes withheld. Click the Alarm Simulator below to play real NFPA-72 smoke and Hikvision intrusion tones.",
        specs: [
          ["Cameras", "Hikvision 4 MP PoE"],
          ["Retention", "2–3 Weeks (SBE DVR)"],
          ["Sensors", "SITE Ceiling + Stairs"],
          ["Fire Ext.", "Mounted Inside Door"]
        ],
        hasAlarmBtn: true
      },
      es: {
        name: "Acceso Azul 'SITE', Cámaras Hikvision y Sensores Humo/PIR",
        zone: "Puerta del SITE, Esquina y Escaleras",
        subtitle: "2 Cámaras + Sensor Escaleras + Detector Techo · Anexos 1.13–1.14",
        desc: "Tal cual tu croquis: 1 cámara en la esquina inferior izquierda dentro del SITE, 1 cámara exterior junto al letrero azul 'SITE', sensor Hikvision en techo, extintor rojo entrando a mano izquierda y sensor en el descanso de las escaleras.",
        secNote: "Códigos reservados por seguridad. Abre el Simulador de Alarmas abajo para escuchar los tonos reales de incendio e intrusión.",
        specs: [
          ["Cámaras", "Hikvision 4 MP PoE"],
          ["Retención", "2–3 Semanas (DVR)"],
          ["Sensores", "Techo SITE + Escaleras"],
          ["Extintor", "Rojo al entrar al SITE"]
        ],
        hasAlarmBtn: true
      }
    },
    {
      id: "cj_aruba_ap",
      tag: "I34 · I35 · I37 · I38 · I57",
      photos: ["img/image14.jpeg"],
      camPos: [-6.2, 2.8, 3.2],
      camTarget: [-3.8, 2.6, 0.0],
      en: {
        name: "Dining Area, Double Glass Doors & HPE Aruba Instant On AP",
        zone: "Ground Floor Left (Dining Room)",
        subtitle: "Half-Duplex Wi-Fi (QAM) · Aruba Cloud Controller · Guest SSID",
        desc: "Double glass entrance doors opening into two parallel rows of dining booths covered by the ceiling HPE Aruba Instant On PoE Access Point (managed via Aruba Cloud Portal; ~199.3 Mbps theoretical single-stream ceiling at 30 dB SNR).",
        secNote: "Internal SSID hidden for security; guest SSID ('CarlsJr_Invitados') isolated. Primary ISP: Telmex; Backup: Totalplay.",
        specs: [
          ["Controller", "Aruba Cloud Portal"],
          ["Guest SSID", "CarlsJr_Invitados"],
          ["Duplex / Mod.", "Half-Duplex · QAM"],
          ["VPN / VLANs", "None (Guest isolated)"]
        ]
      },
      es: {
        name: "Comedor, Doble Puerta de Cristal y AP Aruba Instant On",
        zone: "Planta Baja Izquierda (Comedor)",
        subtitle: "Wi-Fi Half-Duplex (QAM) · Controladora Nube · SSID Invitados",
        desc: "Doble puerta de cristal al frente que da paso a los dos bloques paralelos de mesas cubiertos por el AP HPE Aruba Instant On PoE (administrado en Aruba Cloud Portal; ~199.3 Mbps techo Shannon a 30 dB SNR).",
        secNote: "SSID interno oculto por seguridad; SSID público ('CarlsJr_Invitados') aislado. ISP dedicado: Telmex; Respaldo: Totalplay.",
        specs: [
          ["Controladora", "Aruba Cloud Portal"],
          ["SSID Público", "CarlsJr_Invitados"],
          ["Modo / Mod.", "Half-Duplex · QAM"],
          ["VPN / VLANs", "No (Invitados aislado)"]
        ]
      }
    },
    {
      id: "cj_pos_kds",
      tag: "OSI · Simplex/Duplex · I39",
      photos: ["img/image27.jpeg", "img/image28.jpeg", "img/image29.jpeg"],
      camPos: [-3.6, 3.1, 3.8],
      camTarget: [0.8, 1.3, -0.3],
      en: {
        name: "Transverse Counter (Viva Connect POS), Menus & 3-Isle Kitchen",
        zone: "Ground Floor Center & Right",
        subtitle: "Pixel Point KDS · Simplex HDMI Menus · Steren Biometric · Annexes 1.15–1.17",
        desc: "Matches your ground-floor plan: transverse counter alternating brown counter bays and gray Viva Connect POS registers, overhead Simplex HDMI digital menu screens behind it, 3 stainless-steel kitchen preparation lines with Pixel Point KDS displays, and the U-shaped stairs at bottom-right.",
        secNote: "Orders encapsulate L7→L1 over Cat6 PoE up to the SITE Grandstream switch & 13 DB servers and back down to Kitchen KDS.",
        specs: [
          ["Counter POS", "Viva Connect (PoE)"],
          ["Kitchen KDS", "Pixel Point (3 Isles)"],
          ["Menu Screens", "HDMI Extender (Simplex)"],
          ["Staff Clock", "Steren Biometric"]
        ]
      },
      es: {
        name: "Mostrador Transversal (POS), Pantallas y Cocina de 3 Islas",
        zone: "Planta Baja Centro y Derecha",
        subtitle: "Pixel Point KDS · Menú HDMI Simplex · Biométrico · Anexos 1.15–1.17",
        desc: "Idéntico a tu croquis de planta baja: barra transversal de mostrador alternando módulos café y cajas grises Viva Connect POS, fila de pantallas de menú HDMI Simplex detrás, cocina con 3 barras paralelas y pantallas Pixel Point KDS, y escaleras en esquina abajo a la derecha.",
        secNote: "Cada orden viaja encapsulada (Capas 7→1) por Cat6 PoE al switch Grandstream y los 13 servidores BD antes de mostrarse en cocina.",
        specs: [
          ["Cajas POS", "Viva Connect (PoE)"],
          ["Cocina KDS", "Pixel Point (3 Islas)"],
          ["Menú Digital", "Extensor HDMI (Simplex)"],
          ["Asistencia", "Biométrico Steren"]
        ]
      }
    }
  ],

  hotel: [
    {
      id: "he_reception",
      tag: "I21 · I26 · I29 · I59",
      photos: [
        "img/he_reception_close.jpg",
        "img/he_lobby_cctv.jpg",
        "img/he_lobby_tree.jpg",
        "img/image4.jpg",
        "img/image6.jpg",
        "img/image9.jpg"
      ],
      camPos: [0.5, 3.0, 5.6],
      camTarget: [-0.3, 1.2, 1.5],
      en: {
        name: "Lobby, Curved Reception Soffit, CCTV Wall & Open Rack Nook",
        zone: "Ground Floor Lobby (Sketch 2/2 + Site Photos)",
        subtitle: "Blue/Gold/White Curved Soffit · 2 Monitors + CCTV · No UPS",
        desc: "Exact match to your Lobby photos & floorplan: gray palladiana stone floor, Christmas tree, wood-slat right wall with TV & black armchairs, curved mahogany reception counter crowned by the 3-tier blue/gold/white oval soffit & wreath, 2 monitors + white HP MFP printer underneath, glass room-rates board, CCTV monitor on the royal-blue back wall, and the open right-side nook holding the Rack/MikroTik, luggage storage & lockers.",
        secNote: "Network gear sits accessible to all 9 staff with natural ventilation and NO UPS battery backup.",
        specs: [
          ["Dedicated SITE", "None (Luggage/Rec Nook)"],
          ["UPS / Cooling", "None / Natural Air"],
          ["Staff Count", "9 Confirmed Staff"],
          ["Data Nodes", "14 (6 PC, 3 Prn, 5 POS)"]
        ]
      },
      es: {
        name: "Lobby, Plafón Curvo de Recepción, CCTV y Cuarto Abierto de Rack",
        zone: "Planta Baja Lobby (Croquis 2/2 + Fotos Reales)",
        subtitle: "Plafón Azul/Amarillo/Blanco · 2 Monitores + CCTV · Sin UPS",
        desc: "Idéntico a tus nuevas fotos y croquis: piso gris de laja/terrazo, árbol navideño, muro derecho de lambrín de madera con TV y sillones negros, mostrador curvo de caoba bajo el plafón ovalado azul, amarillo y blanco con corona navideña, 2 monitores, impresora HP blanca abajo, tablero de tarifas en cristal, monitor CCTV en pared azul rey trasera y a la derecha el cuarto abierto con Rack/MikroTik, guarda equipaje y casilleros.",
        secNote: "El equipo de red está al alcance de los 9 empleados con ventilación natural y SIN respaldo UPS.",
        specs: [
          ["Cuarto SITE", "No (Junto a Equipaje)"],
          ["UPS / Clima", "Sin UPS / Natural"],
          ["Empleados", "9 Confirmados"],
          ["Nodos Datos", "14 (6 PC, 3 Imp, 5 TPV)"]
        ]
      }
    },
    {
      id: "he_phones_safety",
      tag: "I28 · I52 · I53 · I56",
      photos: [
        "img/he_comedor_red.jpg",
        "img/he_bar_interior.jpg",
        "img/he_bar_front.jpg",
        "img/image10.jpg",
        "img/image11.jpg",
        "img/image8.jpg"
      ],
      camPos: [5.4, 3.8, 5.4],
      camTarget: [2.2, 1.1, -0.8],
      en: {
        name: "'La Fuente' Restaurant, 'La Cava de Zoe' Bar (Ext 164) & Telephony",
        zone: "Ground Floor Right Wing & North Kitchen (Ext 404)",
        subtitle: "Extensions 0, 264, 163, 164, 404 · Silent Panic · 48h SLA",
        desc: "Modeled directly from your dining & bar photos: 'La Fuente Restaurant' (royal-blue wall, dark wood columns with white sconces, red/orange tablecloth tables, stainless-steel buffet & North Kitchen pass-through Ext. 404) and 'La Cava de Zoe Café & Bar' (mahogany bar, backlit bottle rack, curved yellow ceiling cove, Stingray TV & round marble tables, Ext. 164), plus Reception Ext. 0, smoke alarm & silent police panic button.",
        secNote: "External IT support by Sistemas AGS (up to 48h SLA). Reference VoIP VLAN subnetting table:",
        specs: [
          ["Support SLA", "Up to 48h (Sistemas AGS)"],
          ["CCTV Retention", "~3 Months"],
          ["Panic Button", "Silent Police Dispatch"],
          ["PA System", "None (Room-by-Room)"]
        ],
        table: {
          headers: ["Department (Floor)", "Ext.", "Ref. VoIP Subnet (/24)"],
          rows: [
            ["Reception (GF · Out 9)", "0", "192.168.20.10 – .19"],
            ["Reservations / Admin", "264", "192.168.20.20 – .39"],
            ["Rooftop Laundry (Roof)", "163", "192.168.20.40 – .59"],
            ["La Fuente / Cava Zoe (GF)", "164", "192.168.20.60 – .79"],
            ["North Kitchen (GF)", "404", "192.168.20.80 – .99"]
          ]
        },
        hasAlarmBtn: true
      },
      es: {
        name: "Restaurante 'La Fuente', 'La Cava de Zoe' Bar (Ext 164) y Telefonía",
        zone: "Ala Derecha P.B. y Cocina Norte (Ext 404)",
        subtitle: "Extensiones 0, 264, 163, 164, 404 · Botón Pánico · SLA 48 h",
        desc: "Recreado de tus fotos reales: 'La Fuente Restaurant' (pared azul rey, columnas oscuras con arbotantes blancos, mesas con mantel rojo y cubremantel naranja, barra buffet de acero inoxidable y ventana a Cocina Ext. 404) y 'La Cava de Zoe Café & Bar' (barra de madera, cava iluminada, plafón curvo amarillo, pantalla TV y mesas redondas, Ext. 164), junto con Recepción Ext. 0, alarma de humo y botón de pánico policial.",
        secNote: "Soporte externo Sistemas AGS (SLA hasta 48 h). Tabla de extensiones y rango IP VoIP de referencia:",
        specs: [
          ["SLA Soporte", "Hasta 48 h (Sistemas AGS)"],
          ["Retención CCTV", "~3 Meses"],
          ["Botón Pánico", "Silencioso a Policía"],
          ["Voceo", "No (Aviso hab. por hab.)"]
        ],
        table: {
          headers: ["Departamento (Nivel)", "Ext.", "Rango IP VoIP Ref. (/24)"],
          rows: [
            ["Recepción (P.B. · Sal 9)", "0", "192.168.20.10 – .19"],
            ["Reservaciones / Ventas", "264", "192.168.20.20 – .39"],
            ["Lavandería (Azotea)", "163", "192.168.20.40 – .59"],
            ["La Fuente / Cava Zoe (PB)", "164", "192.168.20.60 – .79"],
            ["Cocina Norte (P.B.)", "404", "192.168.20.80 – .99"]
          ]
        },
        hasAlarmBtn: true
      }
    },
    {
      id: "he_wifi_room119",
      tag: "I34 · I57 · Shannon",
      photos: [
        "img/he_atrium_up.jpg",
        "img/he_upper_corridor.jpg",
        "img/image7.jpg"
      ],
      camPos: [5.5, 7.6, 6.8],
      camTarget: [0.0, 3.4, 0.0],
      en: {
        name: "4-Story Wrought-Iron Atrium, 'CONTABILIDAD' Office & Room 119",
        zone: "Central Lounge Atrium & 1st–3rd Floors (Sketches 3/7–5/7)",
        subtitle: "White Atrium Balconies · UniFi Dual SSIDs · Weak Room 119 Wi-Fi",
        desc: "Matches your upward atrium & corridor photos: indoor ground-floor lounge with white leather armchairs & abstract painting, surrounded by 3 upper levels of U-shaped cream balconies with white wrought-iron railings, mahogany handrails, pillar fire extinguishers & illuminated paintings. 1st Floor bottom-left houses the Accountant ('CONTABILIDAD' SSID), while far Room 119 suffers weak Wi-Fi; 3rd Floor holds secondary network gear.",
        secNote: "By Shannon's Theorem, concrete wall attenuation dropping Room 119 SNR to ~6 dB cuts 20 MHz capacity to ~46.3 Mbps (forcing QAM → BPSK fallback).",
        specs: [
          ["AP Controller", "UniFi Network Server"],
          ["Guest SSID", "HOTELES ELIZABETH"],
          ["Accountant SSID", "CONTABILIDAD (1st Fl.)"],
          ["Room 119 Fix", "Add Wired Cat6 PoE AP"]
        ]
      },
      es: {
        name: "Atrio Central de 4 Niveles, Oficina 'CONTABILIDAD' y Hab. 119",
        zone: "Atrio Techado y Pisos 1.º al 3.º (Croquis 3/7–5/7)",
        subtitle: "Barandales Blancos · Controladora UniFi · Señal Débil Hab. 119",
        desc: "Idéntico a tus fotos del atrio central y pasillos superiores: sala lounge blanca en planta baja rodeada por 3 pisos de pasillos en U color crema con barandales de herrería blanca y pasamanos caoba, extintores en columnas y cuadros iluminados al fondo. En 1.er piso está la oficina de la Contadora (red 'CONTABILIDAD'), al extremo opuesto la Habitación 119 con señal débil, y en 3.er piso gabinete secundario.",
        secNote: "Por el Teorema de Shannon, caer a ~6 dB de SNR por muros reduce el canal de 20 MHz a ~46.3 Mbps y degrada la modulación de QAM a BPSK.",
        specs: [
          ["Controladora", "UniFi Network Server"],
          ["SSID Huéspedes", "HOTELES ELIZABETH"],
          ["SSID Contadora", "CONTABILIDAD (1.er Piso)"],
          ["Solución Hab 119", "Agregar AP PoE Cat6"]
        ]
      }
    },
    {
      id: "he_parking_facade",
      tag: "Facade · B1 Parking · Elevator",
      photos: [
        "img/he_facade_front.jpg",
        "img/he_facade_angle.jpg",
        "img/he_parking_bay.jpg",
        "img/he_parking_tank.jpg",
        "img/he_rear_parking.jpg",
        "img/he_elev_table.jpg",
        "img/he_elev_doors.jpg"
      ],
      camPos: [-5.8, 3.8, 9.6],
      camTarget: [-0.8, 0.8, 1.5],
      en: {
        name: "Main Facade, Rooftop Steel Pergola, Elevator & Basement Parking",
        zone: "Exterior Facade, Elevator Vestibule & Level -1 (Sketch 7/7)",
        subtitle: "Salón Estefanía · Underground Handicap Bay · Stationary Gas Tank",
        desc: "Captures your exterior, elevator & basement photos: 4-story white front facade ('Salón Estefanía', 'Hotel Elizabeth', 'La Fuente' & string-lit 'La Cava de Zoe') topped by the white steel rooftop truss pergola & illuminated 'HOTEL ELIZABETH' tower sign; brown-tiled stainless elevator vestibule with octagonal table & equipal chairs; and Basement Parking (white columns with yellow/black stripes, linear LED tubes, blue handicap bay + zebra crosswalk, yellow-guarded stationary gas tank & parked pickup trucks).",
        secNote: "Vertical backbone cabling and AC power rise alongside the service/stair shafts from lower floors up to the rooftop rooms.",
        specs: [
          ["Basement (B1)", "Ramp · Boilers · Gas Tank"],
          ["Parking Columns", "Yellow/Black Safety Stripes"],
          ["Frontage", "Estefanía · Hotel · Cava Zoe"],
          ["Rooftop Crown", "White Steel Truss + Sign"]
        ]
      },
      es: {
        name: "Fachada Principal, Pérgola Metálica, Elevador y Estacionamiento (B1)",
        zone: "Fachada Exterior, Vestíbulo Elevador y Sótano (Croquis 7/7)",
        subtitle: "Salón Estefanía · Cajón Azul y Cebra · Tanque Estacionario",
        desc: "Integra tus fotos exteriores, de elevador y sótano: fachada blanca de 4 niveles ('Salón Estefanía', 'Hotel Elizabeth', 'La Fuente' y 'La Cava de Zoe' con focos cálidos) coronada por la estructura metálica blanca en azotea y el anuncio luminoso 'HOTEL ELIZABETH'; vestíbulo del ascensor con puertas de acero, mesa octagonal y equipales; y el estacionamiento subterráneo (columnas blancas con franjas amarillas/negras, tubos LED, cajón azul con paso peatonal, tanque estacionario con barandal amarillo y camionetas).",
        secNote: "Las canalizaciones verticales y servicios suben desde niveles inferiores hasta los cuartos operativos en azotea.",
        specs: [
          ["Sótano (B1)", "Rampa · Calderas · Tanque Gas"],
          ["Columnas", "Franjas Amarillas y Negras"],
          ["Fachada P.B.", "Estefanía · Hotel · Cava Zoe"],
          ["Azotea", "Estructura Blanca + Anuncio"]
        ]
      }
    },
    {
      id: "he_laundry_routers",
      tag: "I21 · I22 · Sketch 6/7",
      photos: [
        "img/image5.jpg",
        "img/image6.jpg",
        "img/he_facade_front.jpg"
      ],
      camPos: [5.2, 13.5, 4.5],
      camTarget: [1.8, 9.5, -2.0],
      en: {
        name: "Rooftop Level: Laundry 'Routers' Corner, Skylight & Maintenance",
        zone: "Rooftop / Azotea (Sketch 6/7)",
        subtitle: "Laundry Cabinet + Routers Nook · Housekeeping Dining · Skylight",
        desc: "Exact match to your Rooftop sketch (6/7): North row divided into Maintenance (left), Housekeeping Dining ('Comedor camaristas', center), and Laundry (right, Ext. 163) containing the dedicated corner 'Routers' enclosure — overlooking the central glass Skylight ('Tragaluz') and Upper Terrace.",
        secNote: "Distributed enclosures lack port labels, locked access control, and UPS protection.",
        specs: [
          ["Rooftop Zones", "Maint · Staff · Laundry"],
          ["Network Nook", "'Routers' inside Laundry"],
          ["Laundry Phone", "Extension 163"],
          ["Center Void", "Glass Skylight (Tragaluz)"]
        ]
      },
      es: {
        name: "Azotea: Lavandería con Rincón de 'Routers', Tragaluz y Mantto.",
        zone: "Nivel Azotea (Croquis 6/7)",
        subtitle: "Gabinete de Red en Lavandería · Comedor Camaristas · Tragaluz",
        desc: "Calcado de tu croquis 6/7 de Azotea: franja norte con Mantenimiento (izq.), Comedor de camaristas (centro) y Lavandería (der., Ext. 163) con el cuarto esquina marcado como 'Routers' (fotografiado en campo), frente al Tragaluz central sobre la terraza y la Terraza Planta Alta.",
        secNote: "Gabinetes secundarios sin etiquetado ANSI/TIA-606-B, sin control de acceso ni respaldo UPS.",
        specs: [
          ["Áreas Azotea", "Mantto · Comedor · Lavand."],
          ["Rincón de Red", "'Routers' en Lavandería"],
          ["Extensión", "Lavandería Ext. 163"],
          ["Centro", "Tragaluz sobre Terraza"]
        ]
      }
    },
    {
      id: "he_cloud_saas",
      tag: "I48 · I49 · I50 · I51",
      photos: ["img/image4.jpg"],
      camPos: [0.0, 13.8, 7.6],
      camTarget: [0.0, 11.4, -1.2],
      en: {
        name: "Cloud SaaS Layer: Reservatio DB, GoDaddy Hosting & Zoho Mail",
        zone: "External Cloud Services (WAN)",
        subtitle: "hoteleselizabeth.com · Monthly Hosting Deliverables & Mail Protocols",
        desc: "Operating above the 6 physical floors: Reservatio manages bookings & cloud DB backups; GoDaddy hosts the website & DNS; Zoho Mail runs enterprise email.",
        secNote: "Official monthly GoDaddy hosting deliverables & Zoho Mail security specs:",
        specs: [
          ["Bookings & DB", "Reservatio Cloud SaaS"],
          ["Web & DNS", "GoDaddy (99.9% Uptime)"],
          ["Email Suite", "Zoho Mail (SPF/DKIM)"],
          ["Payments", "Stripe · BBVA · Banregio"]
        ],
        table: {
          headers: ["Service", "Technical Deliverables / Protocols"],
          rows: [
            ["GoDaddy Hosting", "NVMe SSD, Unmetered BW, Free HTTPS SSL, cPanel, MySQL, 99.9% Uptime ($59–$299 MXN/mo)"],
            ["Zoho Mail", "IMAP SSL 993, POP3 995, SMTP SSL 465/587, TLS + S/MIME, SPF/DKIM/DMARC"],
            ["Reservatio DB", "Real-time local + provider cloud backups (restore untested)"]
          ]
        }
      },
      es: {
        name: "Capa Cloud SaaS: Reservatio BD, GoDaddy Hosting y Zoho Mail",
        zone: "Servicios en la Nube (WAN)",
        subtitle: "hoteleselizabeth.com · Paquete Mensual Hosting y Correo Zoho",
        desc: "Por encima de los 6 niveles físicos operan sus servicios en nube: Reservatio (reservas y BD), GoDaddy (Web Hosting y DNS) y Zoho Mail (correo empresarial).",
        secNote: "Prestaciones incluidas en el pago mensual de GoDaddy y protocolos Zoho Mail:",
        specs: [
          ["Reservas y BD", "Reservatio Cloud SaaS"],
          ["Web y DNS", "GoDaddy (99.9% Uptime)"],
          ["Correo", "Zoho Mail (SPF/DKIM)"],
          ["Pagos", "Stripe · BBVA · Banregio"]
        ],
        table: {
          headers: ["Proveedor", "Qué incluye / Protocolos técnicos"],
          rows: [
            ["GoDaddy Hosting", "SSD NVMe, ancho de banda no medido, SSL gratis HTTPS, cPanel, MySQL, 99.9% uptime ($59–$299/mes)"],
            ["Zoho Mail", "IMAP SSL 993, POP3 995, SMTP SSL 465/587, cifrado TLS/S-MIME, SPF/DKIM/DMARC"],
            ["Reservatio BD", "Guardado continuo local + respaldo en nube del proveedor (sin prueba de restauración)"]
          ]
        }
      }
    }
  ]
};
