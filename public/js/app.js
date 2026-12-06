// Main Interactive 3D Application Controller (Three.js r128 · Offline-Ready)
(function () {
  const container = document.getElementById('canvas-container');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0b0e);
  scene.fog = new THREE.FogExp2(0x0b0b0e, 0.0075);

  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 240);
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);

  // Atmospheric NSQK-inspired Studio Lighting
  const ambLight = new THREE.AmbientLight(0xdbeafe, 0.65);
  scene.add(ambLight);

  const keyLight = new THREE.DirectionalLight(0xfff3e0, 0.98);
  keyLight.position.set(14, 24, 16);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xd91e2b, 1.15, 34);
  rimLight.position.set(-7.5, 9.2, 2.8);
  scene.add(rimLight);

  const siteLight = new THREE.PointLight(0x38bdf8, 0.95, 22);
  siteLight.position.set(3.8, 8.8, -2.0);
  scene.add(siteLight);

  const alarmStrobe = new THREE.PointLight(0xff1e1e, 0, 28);
  alarmStrobe.position.set(2.5, 8.5, 0);
  scene.add(alarmStrobe);

  // Subtle Ground Grid
  const grid = new THREE.GridHelper(56, 36, 0x2a2d3a, 0x161821);
  grid.position.y = -0.29;
  scene.add(grid);

  // Build both 3D worlds
  const cjWorld = window.BuildCarlsJrScene(THREE);
  const heWorld = window.BuildHotelScene(THREE);
  scene.add(cjWorld.root);
  heWorld.root.visible = false;
  scene.add(heWorld.root);

  // Add floating glowing 3D Beacon Pins above each hotspot (handles scaled worlds cleanly)
  function attachBeacons(world, list, hexColor) {
    world.root.updateMatrixWorld(true);
    list.forEach(item => {
      const grp = world.interactables.find(g => g.userData.hotspotId === item.id);
      if (!grp) return;
      const box = new THREE.Box3().setFromObject(grp);
      const center = new THREE.Vector3();
      box.getCenter(center);
      const worldPos = new THREE.Vector3(center.x, box.max.y + 0.42, center.z);
      world.root.worldToLocal(worldPos);
      const pin = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.16 / world.root.scale.x, 0),
        new THREE.MeshBasicMaterial({ color: hexColor })
      );
      pin.position.copy(worldPos);
      pin.userData.hotspotId = item.id;
      pin.userData.isBeacon = true;
      world.root.add(pin);
      world.interactables.push(pin);
    });
  }
  attachBeacons(cjWorld, window.MAQUETA_DATA.carlsjr, 0xfec521);
  attachBeacons(heWorld, window.MAQUETA_DATA.hotel, 0xb89555);

  // =========================================================================
  // SMOOTH ORBIT / PAN / ZOOM + NSQK CAMERA FLIGHT CONTROLLER
  // =========================================================================
  const camState = {
    target: new THREE.Vector3(-0.4, 3.1, -0.6),
    desiredTarget: new THREE.Vector3(-0.4, 3.1, -0.6),
    spherical: new THREE.Spherical(12.2, 1.05, 0.72),
    desiredSpherical: new THREE.Spherical(12.2, 1.05, 0.72),
    isDragging: false,
    dragButton: 0,
    prevMouse: { x: 0, y: 0 },
    movedDist: 0
  };

  const keysDown = {};
  window.addEventListener('keydown', e => { keysDown[e.code] = true; });
  window.addEventListener('keyup',   e => { keysDown[e.code] = false; });

  function flyCameraTo(posArr, targetArr, forceRoomPivot) {
    const tgt = new THREE.Vector3(targetArr[0], targetArr[1], targetArr[2]);
    const pos = new THREE.Vector3(posArr[0], posArr[1], posArr[2]);
    if (forceRoomPivot) {
      // True eye-level 360° pivot right from posArr looking toward targetArr (zero wall-clipping!)
      const lookDir = tgt.clone().sub(pos).normalize();
      const sph = new THREE.Spherical().setFromVector3(lookDir.clone().negate().multiplyScalar(0.22));
      camState.desiredTarget.copy(pos);
      camState.desiredSpherical.radius = 0.22;
      camState.desiredSpherical.phi = Math.max(0.25, Math.min(Math.PI - 0.25, sph.phi));
      camState.desiredSpherical.theta = sph.theta;
      return;
    }
    const offset = pos.clone().sub(tgt);
    const sph = new THREE.Spherical().setFromVector3(offset);
    camState.desiredTarget.copy(tgt);
    camState.desiredSpherical.radius = Math.max(0.22, Math.min(72, sph.radius));
    camState.desiredSpherical.phi = Math.max(0.18, Math.min(Math.PI / 2 + 0.14, sph.phi));
    camState.desiredSpherical.theta = sph.theta;
  }

  flyCameraTo(cjWorld.defaultCam.pos, cjWorld.defaultCam.target);
  camState.target.copy(camState.desiredTarget);
  camState.spherical.copy(camState.desiredSpherical);

  renderer.domElement.addEventListener('contextmenu', e => e.preventDefault());
  renderer.domElement.addEventListener('pointerdown', e => {
    camState.isDragging = true;
    camState.dragButton = e.button;
    camState.prevMouse.x = e.clientX;
    camState.prevMouse.y = e.clientY;
    camState.movedDist = 0;
  });

  window.addEventListener('pointermove', e => {
    updateHoverRaycast(e);
    if (!camState.isDragging) return;
    const dx = e.clientX - camState.prevMouse.x;
    const dy = e.clientY - camState.prevMouse.y;
    camState.prevMouse.x = e.clientX;
    camState.prevMouse.y = e.clientY;
    camState.movedDist += Math.hypot(dx, dy);

    if (camState.dragButton === 0) {
      const rotDir = isRoomMode ? -1 : 1;
      camState.desiredSpherical.theta -= dx * 0.0055 * rotDir;
      const maxPhi = isRoomMode ? (Math.PI - 0.25) : (Math.PI / 2 + 0.12);
      camState.desiredSpherical.phi = Math.max(0.16, Math.min(maxPhi, camState.desiredSpherical.phi - dy * 0.0055 * rotDir));
    } else {
      const panSpeed = Math.max(2.5, camState.desiredSpherical.radius) * 0.0014;
      const forward = new THREE.Vector3();
      camera.getWorldDirection(forward);
      const right = new THREE.Vector3().crossVectors(forward, camera.up).normalize();
      const up = new THREE.Vector3().crossVectors(right, forward).normalize();
      camState.desiredTarget.addScaledVector(right, -dx * panSpeed);
      camState.desiredTarget.addScaledVector(up, dy * panSpeed);
    }
  });

  window.addEventListener('pointerup', e => {
    if (camState.isDragging && camState.movedDist < 6 && e.button === 0) {
      handleSceneClick(e);
    }
    camState.isDragging = false;
  });

  renderer.domElement.addEventListener('wheel', e => {
    e.preventDefault();
    if (isRoomMode && e.deltaY > 0) {
      isRoomMode = false;
      document.getElementById('btn-view-cutaway').classList.add('active');
      document.getElementById('btn-view-room').classList.remove('active');
    }
    camState.desiredSpherical.radius = Math.max(0.22, Math.min(72, camState.desiredSpherical.radius + e.deltaY * 0.016));
  }, { passive: false });

  // =========================================================================
  // APPLICATION STATE, BILINGUAL UI & INTERACTION
  // =========================================================================
  let lang = 'en'; // Starts in English for presentation!
  let activeSceneKey = 'carlsjr';
  let activeHotspotId = null;
  let hoveredHotspotId = null;
  let isRoomMode = false;
  let ispOutageActive = false;
  let activeStrobeKind = null;
  let strobeUntil = 0;
  const activePackets = [];

  const raycaster = new THREE.Raycaster();
  const mouseNDC = new THREE.Vector2();
  const tooltipEl = document.getElementById('hover-tooltip');

  function getActiveWorld() {
    return activeSceneKey === 'carlsjr' ? cjWorld : heWorld;
  }

  function getHotspotList() {
    return window.MAQUETA_DATA[activeSceneKey];
  }

  function findHotspotData(id) {
    return getHotspotList().find(h => h.id === id);
  }

  function setEmissiveHighlight(world, targetId) {
    world.root.traverse(obj => {
      if (obj.isMesh && obj.material && obj.material.emissive && obj !== world.animated.telmexTube && obj !== world.animated.totalplayTube) {
        if (obj.userData.origEmissive === undefined) {
          obj.userData.origEmissive = obj.material.emissive.getHex();
          obj.userData.origEmissiveInt = obj.material.emissiveIntensity || 0;
        }
        if (targetId && obj.userData.hotspotId === targetId) {
          obj.material.emissive.setHex(activeSceneKey === 'carlsjr' ? 0xd91e2b : 0xb89555);
          obj.material.emissiveIntensity = 0.45;
        } else {
          obj.material.emissive.setHex(obj.userData.origEmissive);
          obj.material.emissiveIntensity = obj.userData.origEmissiveInt;
        }
      }
    });
  }

  function updateHoverRaycast(e) {
    if (camState.isDragging) {
      tooltipEl.classList.add('hidden');
      return;
    }
    const rect = renderer.domElement.getBoundingClientRect();
    mouseNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(mouseNDC, camera);

    const world = getActiveWorld();
    const hits = raycaster.intersectObjects(world.interactables, true);
    let hitId = null;
    for (let i = 0; i < hits.length; i++) {
      if (hits[i].object.userData.hotspotId) {
        hitId = hits[i].object.userData.hotspotId;
        break;
      }
    }

    if (hitId !== hoveredHotspotId) {
      hoveredHotspotId = hitId;
      setEmissiveHighlight(world, hitId || activeHotspotId);
      if (hitId) window.NetAudio.playHover();
    }

    if (hitId) {
      const hs = findHotspotData(hitId);
      if (hs) {
        container.style.cursor = 'pointer';
        tooltipEl.innerHTML = `<span>${hs[lang].badge || hs.tag}</span>${hs[lang].name}`;
        tooltipEl.style.left = `${e.clientX}px`;
        tooltipEl.style.top = `${e.clientY}px`;
        tooltipEl.classList.remove('hidden');
        return;
      }
    }
    container.style.cursor = 'grab';
    tooltipEl.classList.add('hidden');
  }

  function handleSceneClick(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    mouseNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(mouseNDC, camera);
    const hits = raycaster.intersectObjects(getActiveWorld().interactables, true);
    for (let i = 0; i < hits.length; i++) {
      const id = hits[i].object.userData.hotspotId;
      if (id) {
        selectHotspot(id);
        return;
      }
    }
  }

  let activeFloorId = 'all';

  function renderFloorBar() {
    const bar = document.getElementById('floor-bar');
    if (!bar) return;
    bar.innerHTML = '';
    const w = getActiveWorld();
    if (!w.floors) return;
    w.floors.forEach(fl => {
      const b = document.createElement('button');
      b.className = 'floor-btn' + (fl.id === activeFloorId ? ' active' : '');
      b.textContent = fl[lang];
      b.onclick = () => {
        activeFloorId = fl.id;
        window.NetAudio.playSelect();
        fl.apply();
        if (fl.cam) flyCameraTo(fl.cam.pos, fl.cam.target);
        renderFloorBar();
      };
      bar.appendChild(b);
    });
  }

  function selectHotspot(id) {
    const hs = findHotspotData(id);
    if (!hs) return;
    isRoomMode = false;
    document.getElementById('btn-view-cutaway').classList.add('active');
    document.getElementById('btn-view-room').classList.remove('active');
    const w = getActiveWorld();
    if (w.floors && activeFloorId !== 'all') {
      activeFloorId = 'all';
      w.floors[0].apply();
      renderFloorBar();
    }
    activeHotspotId = id;
    window.NetAudio.playSelect();
    flyCameraTo(hs.camPos, hs.camTarget);
    setEmissiveHighlight(w, id);
    renderFloorBar();
    renderRail();
    renderInspector();
  }

  window.openPhotoLightbox = function (src, cap) {
    const m = document.getElementById('photo-modal');
    const im = document.getElementById('lightbox-img');
    const cp = document.getElementById('lightbox-cap');
    if (m && im) {
      im.src = src;
      if (cp) {
        cp.textContent = cap || '';
        cp.style.display = cap ? 'block' : 'none';
      }
      m.classList.remove('hidden');
    }
  };

  function renderInspector() {
    const card = document.getElementById('inspector-card');
    if (!activeHotspotId) {
      card.classList.add('hidden');
      return;
    }
    const hs = findHotspotData(activeHotspotId);
    if (!hs) return;
    const t = hs[lang];
    const ui = window.MAQUETA_DATA.ui[lang];

    document.getElementById('insp-tag').textContent = t.badge || hs.tag;
    document.getElementById('insp-title').textContent = t.name;
    document.getElementById('insp-sub').textContent = t.subtitle;

    let html = '';
    if (t.whatIs) {
      html += `<div class="what-is-box"><strong>${ui.whatIsPrefix}</strong>${t.whatIs}</div>`;
    }

    const visuals = t.visuals || (hs.photos || []).map(p => ({ src: p, cap: '' }));
    if (visuals.length) {
      html += `<div style="font-size:10.5px;font-weight:700;color:var(--brand-accent);margin-bottom:6px">${ui.photoLabel}</div>`;
      html += `<div class="visual-grid">` + visuals.map((v, idx) => {
        const isHero = (visuals.length === 1) || (visuals.length % 2 === 1 && idx === 0);
        const safeCap = (v.cap || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
        return `<div class="visual-card${isHero ? ' hero' : ''}" onclick="window.openPhotoLightbox('${v.src}', '${safeCap}')">` +
          `<img src="${v.src}" alt="${safeCap}" />` +
          (v.cap ? `<div class="visual-cap">${v.cap}</div>` : '') +
          `</div>`;
      }).join('') + `</div>`;
    }

    if (t.bullets && t.bullets.length) {
      html += `<ul class="key-bullets">` + t.bullets.map(b => `<li>${b}</li>`).join('') + `</ul>`;
    }
    if (t.specs && t.specs.length) {
      html += `<div class="specs-grid">` + t.specs.map(([k, v]) =>
        `<div class="spec-box"><div class="spec-label">${k}</div><div class="spec-val">${v}</div></div>`
      ).join('') + `</div>`;
    }
    if (t.table) {
      html += `<table class="mini-table"><thead><tr>` +
        t.table.headers.map(h => `<th>${h}</th>`).join('') +
        `</tr></thead><tbody>` +
        t.table.rows.map(r => `<tr>` + r.map(c => `<td>${c}</td>`).join('') + `</tr>`).join('') +
        `</tbody></table>`;
    }
    document.getElementById('insp-body').innerHTML = html;

    const actionsEl = document.getElementById('insp-actions');
    actionsEl.innerHTML = '';
    if (t.hasTerminal) {
      const b = document.createElement('button');
      b.className = 'btn btn-accent';
      b.textContent = ui.btnTerminal;
      b.onclick = openTerminalModal;
      actionsEl.appendChild(b);
    }
    if (t.hasAlarmBtn) {
      const b = document.createElement('button');
      b.className = 'btn active';
      b.textContent = ui.btnAlarms;
      b.onclick = openAlarmModal;
      actionsEl.appendChild(b);
    }

    card.classList.remove('hidden');
  }

  function renderRail() {
    const listEl = document.getElementById('hotspot-list');
    listEl.innerHTML = '';
    getHotspotList().forEach(hs => {
      const btn = document.createElement('button');
      btn.className = 'hotspot-item' + (hs.id === activeHotspotId ? ' selected' : '');
      const bTag = (hs[lang].badge || hs.tag).split('·')[0].trim();
      btn.innerHTML = `<div><span class="hs-name">${hs[lang].name}</span><span class="hs-zone">${hs[lang].zone}</span></div><span class="hs-tag">${bTag}</span>`;
      btn.onclick = () => selectHotspot(hs.id);
      listEl.appendChild(btn);
    });
  }

  function renderUIText() {
    const ui = window.MAQUETA_DATA.ui[lang];
    document.getElementById('brand-badge').textContent = ui.projectBadge;
    document.getElementById('brand-title').textContent = activeSceneKey === 'carlsjr' ? ui.titleCJ : ui.titleHotel;
    document.getElementById('brand-sub').textContent = activeSceneKey === 'carlsjr' ? ui.subCJ : ui.subHotel;
    document.getElementById('btn-scene-cj').textContent = ui.btnSceneCJ;
    document.getElementById('btn-scene-he').textContent = ui.btnSceneHotel;
    document.getElementById('btn-view-cutaway').textContent = ui.btnCutaway;
    document.getElementById('btn-view-room').textContent = ui.btnRoomNSQK;
    document.getElementById('btn-sim-order').textContent = ui.btnOrderSim;
    document.getElementById('btn-sim-failover').textContent = ui.btnFailover;
    document.getElementById('btn-sim-alarms').textContent = ui.btnAlarms;
    document.getElementById('btn-sim-term').textContent = ui.btnTerminal;
    document.getElementById('rail-title').textContent = ui.railTitle;
    document.getElementById('controls-hint').textContent = ui.controlsHint;
    document.getElementById('alarm-modal-title').textContent = ui.alarmModalTitle;
    document.getElementById('alarm-modal-sub').textContent = ui.alarmModalSub;

    // Rebuild alarm buttons
    const sGrid = document.getElementById('sound-grid');
    sGrid.innerHTML = '';
    window.MAQUETA_DATA.alarms.forEach(al => {
      const b = document.createElement('button');
      b.className = 'sound-btn';
      b.innerHTML = `<div><div style="font-weight:700;font-size:13px;color:var(--brand-accent)">🔊 ${al[lang].name}</div><div style="font-size:11.5px;color:#ccc;margin-top:3px">${al[lang].desc}</div></div><span class="hs-tag">PLAY</span>`;
      b.onclick = () => {
        window.NetAudio.playIncidentPattern(al.id);
        activeStrobeKind = al.id;
        strobeUntil = performance.now() + 3600;
        showBanner(al[lang].name);
      };
      sGrid.appendChild(b);
    });

    renderFloorBar();
    renderRail();
    renderInspector();
  }

  // =========================================================================
  // SIMULATIONS: 3D PACKET OSI FLOW, ISP FAILOVER, ALARMS & SSH/CMD TERMINAL
  // =========================================================================
  let bannerTimer = null;
  function showBanner(msg, durationMs) {
    const el = document.getElementById('sim-banner');
    document.getElementById('sim-banner-text').textContent = msg;
    el.classList.remove('hidden');
    if (bannerTimer) clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => el.classList.add('hidden'), durationMs || 4500);
  }

  function triggerOrderFlow() {
    window.NetAudio.playSelect();
    const world = getActiveWorld();
    const paths = world.animated.orderPaths;
    if (!paths || !paths.length) return;

    const stages = activeSceneKey === 'carlsjr'
      ? (lang === 'en'
        ? [
            "OSI L7–L6: Viva Connect POS formats order JSON + TLS encryption...",
            "OSI L4–L2: TCP Segment → IPv4 Packet → Cat6 Frame (4D-PAM5 Full-Duplex) → Grandstream Switch!",
            "DB Commit (13 Prod Servers) → Frame forwarded to Kitchen Pixel Point KDS!"
          ]
        : [
            "OSI Capas 7–6: POS Viva Connect genera orden y cifra con TLS...",
            "OSI Capas 4–1: Segmento TCP → Paquete IPv4 → Trama Cat6 (4D-PAM5 Full-Duplex) → Switch Grandstream!",
            "Registro en los 13 Servidores BD → Orden enviada a pantalla Pixel Point en Cocina!"
          ])
      : (lang === 'en'
        ? [
            "OSI L7–L6: Front Desk Reservatio encrypts booking via HTTPS / TLS 1.3...",
            "OSI L4–L1: MikroTik NAT routes packet over fiber WAN to Reservatio Cloud DB & Zoho Mail!"
          ]
        : [
            "OSI Capas 7–6: Recepción cifra reservación con HTTPS / TLS 1.3...",
            "OSI Capas 4–1: Router MikroTik enruta hacia Reservatio Cloud DB y correo Zoho Mail!"
          ]);

    stages.forEach((st, idx) => {
      setTimeout(() => showBanner(st, 2800), idx * 1850);
    });

    paths.forEach((curve, idx) => {
      setTimeout(() => {
        for (let p = 0; p < 3; p++) {
          const orb = new THREE.Mesh(
            new THREE.SphereGeometry(0.085, 12, 12),
            new THREE.MeshBasicMaterial({ color: idx === 0 ? 0xfec521 : 0x22c55e })
          );
          world.root.add(orb);
          activePackets.push({ mesh: orb, curve, t: -p * 0.14, speed: 0.52, worldRoot: world.root });
        }
      }, idx * 1700);
    });
  }

  function toggleIspFailover() {
    window.NetAudio.playSelect();
    if (activeSceneKey === 'hotel') {
      showBanner(lang === 'en'
        ? "⚠️ Hotel Elizabeth: Totalplay & Megacable named, but NO automatic backup failover is configured!"
        : "⚠️ Hotel Elizabeth: Totalplay y Megacable reportados, ¡pero NO cuenta con failover automático confirmado!", 4800);
      selectHotspot('he_reception');
      return;
    }
    ispOutageActive = !ispOutageActive;
    const tTube = cjWorld.animated.telmexTube;
    const bTube = cjWorld.animated.totalplayTube;
    if (ispOutageActive) {
      tTube.material.color.setHex(0xd91e2b);
      tTube.material.emissive.setHex(0x991b1b);
      bTube.material.color.setHex(0x22c55e);
      bTube.material.emissive.setHex(0x15803d);
      bTube.material.emissiveIntensity = 0.9;
      flyCameraTo([5.2, 7.3, -0.5], [6.85, 6.7, -3.55]);
      showBanner(lang === 'en'
        ? "⚡ TELMEX PRIMARY FIBER CUT! → Automatic Failover to TOTALPLAY Backup Link ACTIVE (0s POS Downtime)"
        : "⚡ ¡CAÍDA EN FIBRA TELMEX! → Respaldo TOTALPLAY ACTIVO (Continuidad operativa sin caída en cajas)", 5200);
    } else {
      tTube.material.color.setHex(0x0ea5e9);
      tTube.material.emissive.setHex(0x0284c7);
      bTube.material.color.setHex(0xa855f7);
      bTube.material.emissive.setHex(0x6b21a8);
      bTube.material.emissiveIntensity = 0.25;
      showBanner(lang === 'en'
        ? "✅ Telmex Primary FTTH Link (350–500 Mbps) Restored · Totalplay back on Standby"
        : "✅ Enlace dedicado/primario Telmex (350–500 Mbps) restaurado · Totalplay en espera", 4000);
    }
  }

  // Interactive Terminal Commands (Phase II Tasks 1, 2, 3 + PuTTY SSH)
  const CLI_OUTPUTS = {
    nbtstat: `C:\\Users\\Admin-SITE> nbtstat -n

Ethernet Adapter LAN-MDF:
Node IpAddress: [192.168.1.40] Scope Id: []

                NetBIOS Local Name Table (Phase II — Task 1)
       Name               Type         Status       Service Meaning
    -----------------------------------------------------------------------
    DESKTOP-SITE01 <00>  UNIQUE      Registered   Workstation Service (lanmanworkstation)
    CARLSJR-AGS    <00>  GROUP       Registered   Workgroup / Domain Discovery Name
    DESKTOP-SITE01 <20>  UNIQUE      Registered   File & Print Server Service (lanmanserver)
    CARLSJR-AGS    <1E>  GROUP       Registered   Browser Service Elections`,

    netbios_wins: `C:\\Users\\Admin-SITE> powershell Get-NetAdapterNetBiosOptions

[Phase II — Task 2: Windows NetBIOS over TCP/IP Settings]
Path: Control Panel -> Network Connections -> TCP/IPv4 -> Advanced -> WINS Tab
Ports: UDP 137 (Name Service), UDP 138 (Datagram), TCP 139 (Session)

  [1] Default                    : Uses DHCP option; enables NetBIOS on static IPs ( NBT-NS risk )
  [2] Enable NetBIOS over TCP/IP : Forces legacy NetBIOS active
  [3] Disable NetBIOS over TCP/IP: [RECOMMENDED HARDENING] Closes UDP 137/138 & TCP 139,
                                   relying strictly on DNS (8.8.8.8) + Direct SMB (TCP 445)
                                   to prevent NBT-NS Spoofing / NTLMv2 credential capture.`,

    dlp: `C:\\Users\\Admin-SITE> dlp-audit --verify-policies

[Phase II — Task 3: Data Loss Prevention (DLP) Architecture]
  • Data in Use (Endpoint DLP)  : Blocks unauthorized USB mass-storage copies, screen-scraping,
                                  and unapproved printing on Win10/Win11 admin laptops.
  • Data in Motion (Network DLP): Inspects outbound SMTP/HTTPS streams for 16-digit PCI-DSS
                                  payment card patterns & customer/guest PII records.
  • Data at Rest (Storage/Cloud): Protects Grupo Asesores (6 TB Cloud), Reservatio DB, and
                                  Zoho Mail with TLS/S-MIME encryption & least-privilege access.`,

    ipconfig: `C:\\Users\\Admin-SITE> ipconfig /all

Ethernet adapter LAN-MDF (Captured in Annex 1.8):
   Connection-specific DNS Suffix  . : carlsjr.com.mx
   DHCP Enabled. . . . . . . . . . . : No (Static IPv4 on Admin/Server Nodes; ZTE DHCP for Guests)
   IPv4 Address. . . . . . . . . . . : 192.168.1.40 (Preferred)
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.1.254 (ZTE Optical Router — Telmex)
   DNS Servers . . . . . . . . . . . : 8.8.8.8 (Google Public DNS — Rubric I51)`,

    ssh_switch: `login as: admin
admin@gs-sw01's password: ********
Grandstream GWN Managed 48-Port PoE Switch — SSH CLI (PuTTY)
GS-SW01# show interfaces status

Port        Label (TIA-606-B)    Status     Duplex       Speed    PoE      Connected Endpoint
------------------------------------------------------------------------------------------------
GE 0/1-14   MDF-PP01-01..14      connected  Full-Duplex  1000M    Off      14 Prod Servers (13 DB + 1 Adm)
GE 0/15-16  UF-ADM-FP01-A/B      connected  Full-Duplex  1000M    Off      2 Laptops (Win 10 / Win 11)
GE 0/17-22  GF-CNTR-FP02..04     connected  Full-Duplex  1000M    PoE ON   Viva Connect POS Registers
GE 0/23-27  GF-KTCH-FP05..07     connected  Full-Duplex  1000M    PoE ON   Pixel Point KDS + HDMI Menu
GE 0/28-31  GF-PRN-FP08..09      connected  Full-Duplex  1000M    Off      4 Epson Printers
GE 0/32     GF-WIFI-AP01         connected  Full-Duplex  1000M    PoE ON   HPE Aruba Instant On AP
GE 0/33     GF-ACC-BIO01         connected  Full-Duplex  100M     Off      Steren Biometric Clock
GE 0/34-44  CCTV-CAM-01..11      connected  Full-Duplex  100M     PoE ON   Hikvision 4MP + SBE DVR
GE 0/45-47  SPARE-NODE           notconnect Auto         Auto     Off      3 Labeled Spare Ports
GE 0/48     MDF-WAN-RTR01        connected  Full-Duplex  1000M    Off      ZTE Router Uplink (Telmex)`
  };

  function openTerminalModal() {
    window.NetAudio.playSelect();
    document.getElementById('term-modal').classList.remove('hidden');
    runCliCommand('nbtstat');
  }

  function runCliCommand(key) {
    window.NetAudio.playHover();
    const out = document.getElementById('term-output');
    out.textContent = CLI_OUTPUTS[key] || '';
  }

  function openAlarmModal() {
    window.NetAudio.playSelect();
    document.getElementById('alarm-modal').classList.remove('hidden');
  }

  // =========================================================================
  // UI BUTTON BINDINGS
  // =========================================================================
  document.getElementById('btn-lang-en').onclick = () => {
    lang = 'en';
    document.getElementById('btn-lang-en').classList.add('active');
    document.getElementById('btn-lang-es').classList.remove('active');
    renderUIText();
  };
  document.getElementById('btn-lang-es').onclick = () => {
    lang = 'es';
    document.getElementById('btn-lang-es').classList.add('active');
    document.getElementById('btn-lang-en').classList.remove('active');
    renderUIText();
  };

  function switchScene(sceneKey) {
    activeSceneKey = sceneKey;
    activeHotspotId = null;
    activeFloorId = 'all';
    isRoomMode = false;
    document.getElementById('btn-view-cutaway').classList.add('active');
    document.getElementById('btn-view-room').classList.remove('active');

    if (sceneKey === 'carlsjr') {
      document.body.classList.remove('theme-hotel');
      cjWorld.root.visible = true;
      heWorld.root.visible = false;
      if (cjWorld.floors) cjWorld.floors[0].apply();
      rimLight.color.setHex(0xd91e2b);
      document.getElementById('btn-scene-cj').classList.add('active');
      document.getElementById('btn-scene-he').classList.remove('active');
      flyCameraTo(cjWorld.defaultCam.pos, cjWorld.defaultCam.target);
    } else {
      document.body.classList.add('theme-hotel');
      cjWorld.root.visible = false;
      heWorld.root.visible = true;
      if (heWorld.floors) heWorld.floors[0].apply();
      rimLight.color.setHex(0xb89555);
      document.getElementById('btn-scene-he').classList.add('active');
      document.getElementById('btn-scene-cj').classList.remove('active');
      flyCameraTo(heWorld.defaultCam.pos, heWorld.defaultCam.target);
    }
    window.NetAudio.playSelect();
    renderUIText();
  }

  document.getElementById('btn-scene-cj').onclick = () => switchScene('carlsjr');
  document.getElementById('btn-scene-he').onclick = () => switchScene('hotel');

  document.getElementById('btn-view-cutaway').onclick = () => {
    isRoomMode = false;
    activeHotspotId = null;
    activeFloorId = 'all';
    document.getElementById('btn-view-cutaway').classList.add('active');
    document.getElementById('btn-view-room').classList.remove('active');
    const w = getActiveWorld();
    if (w.floors) w.floors[0].apply();
    flyCameraTo(w.defaultCam.pos, w.defaultCam.target);
    renderFloorBar();
    renderInspector();
    renderRail();
  };

  document.getElementById('btn-view-room').onclick = () => {
    isRoomMode = true;
    activeFloorId = 'all';
    document.getElementById('btn-view-room').classList.add('active');
    document.getElementById('btn-view-cutaway').classList.remove('active');
    const w = getActiveWorld();
    if (w.floors) w.floors[0].apply();
    renderFloorBar();
    flyCameraTo(w.nsqkRoomCam.pos, w.nsqkRoomCam.target, true);
    showBanner(lang === 'en'
      ? "👁️ 360° Room Mode (65° Wide Lens): Drag to look around, WASD / Arrows to walk, click any device!"
      : "👁️ Modo Interior 360° (Gran Angular): Arrastra para mirar, usa WASD / Flechas para caminar y haz clic en equipos!");
  };

  document.getElementById('insp-close').onclick = () => {
    activeHotspotId = null;
    setEmissiveHighlight(getActiveWorld(), null);
    renderFloorBar();
    renderRail();
    renderInspector();
  };

  document.getElementById('btn-sim-order').onclick = triggerOrderFlow;
  document.getElementById('btn-sim-failover').onclick = toggleIspFailover;
  document.getElementById('btn-sim-alarms').onclick = openAlarmModal;
  document.getElementById('btn-sim-term').onclick = openTerminalModal;

  document.getElementById('term-close').onclick = () => document.getElementById('term-modal').classList.add('hidden');
  document.getElementById('alarm-close').onclick = () => {
    window.NetAudio.stopAll();
    document.getElementById('alarm-modal').classList.add('hidden');
  };

  document.querySelectorAll('[data-cmd]').forEach(btn => {
    btn.onclick = () => runCliCommand(btn.getAttribute('data-cmd'));
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Initial UI render
  renderUIText();

  // =========================================================================
  // MAIN ANIMATION LOOP
  // =========================================================================
  let lastTime = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    const tSec = now * 0.001;

    // Smooth WASD / Arrow-key walking on horizontal plane!
    const walkSpeed = (isRoomMode ? 4.8 : 7.5) * dt;
    const fwd = new THREE.Vector3();
    camera.getWorldDirection(fwd);
    fwd.y = 0;
    if (fwd.lengthSq() > 0.0001) fwd.normalize();
    const rgt = new THREE.Vector3().crossVectors(fwd, camera.up).normalize();
    if (keysDown['KeyW'] || keysDown['ArrowUp'])    camState.desiredTarget.addScaledVector(fwd, walkSpeed);
    if (keysDown['KeyS'] || keysDown['ArrowDown'])  camState.desiredTarget.addScaledVector(fwd, -walkSpeed);
    if (keysDown['KeyD'] || keysDown['ArrowRight']) camState.desiredTarget.addScaledVector(rgt, walkSpeed);
    if (keysDown['KeyA'] || keysDown['ArrowLeft'])  camState.desiredTarget.addScaledVector(rgt, -walkSpeed);

    // Smooth wide-angle FOV inside rooms (65°) vs crisp architectural perspective outside (48°)
    const targetFov = (isRoomMode || camState.spherical.radius < 7.0) ? 65 : 48;
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov += (targetFov - camera.fov) * 0.1;
      camera.updateProjectionMatrix();
    }

    // Smooth camera damping
    camState.target.lerp(camState.desiredTarget, 0.085);
    camState.spherical.radius += (camState.desiredSpherical.radius - camState.spherical.radius) * 0.085;
    camState.spherical.phi += (camState.desiredSpherical.phi - camState.spherical.phi) * 0.085;
    camState.spherical.theta += (camState.desiredSpherical.theta - camState.spherical.theta) * 0.085;

    const offset = new THREE.Vector3().setFromSpherical(camState.spherical);
    camera.position.copy(camState.target).add(offset);
    camera.lookAt(camState.target);

    const world = getActiveWorld();

    // Rotate rack cooling fan
    if (world.animated.fan) {
      world.animated.fan.rotation.y += dt * 9.5;
    }

    // Smoothly travel the 6-level Elevator Cab between Basement (-3.6) and Rooftop (+14.8)
    if (world.animated.elevatorCab) {
      const wave = 0.5 - 0.5 * Math.cos(tSec * 0.42);
      world.animated.elevatorCab.position.y = -3.6 + wave * 18.4;
    }

    // Blink switch / server LEDs organically
    world.animated.leds.forEach((led, idx) => {
      led.visible = Math.sin(tSec * (6 + (idx % 5) * 2.3) + idx) > -0.65;
    });

    // Pulse Wi-Fi rings
    world.animated.wifiRings.forEach((ring, idx) => {
      const s = 1 + 0.12 * Math.sin(tSec * 2.6 - idx * 0.9);
      ring.scale.set(s, s, 1);
    });

    // Float 3D hotspot beacons
    world.interactables.forEach((obj, idx) => {
      if (obj.userData.isBeacon) {
        obj.rotation.y += dt * 1.8;
        obj.position.y += Math.sin(tSec * 3 + idx) * 0.0018;
      }
    });

    // Room 119 weak Wi-Fi warning pulse
    if (world.animated.weakSignalBeacon) {
      world.animated.weakSignalBeacon.scale.setScalar(1 + 0.28 * Math.sin(tSec * 5));
    }

    // Emergency alarm strobe effect
    if (now < strobeUntil && activeStrobeKind !== 'panic') {
      alarmStrobe.intensity = Math.sin(tSec * 22) > 0 ? 2.4 : 0.1;
      alarmStrobe.color.setHex(activeStrobeKind === 'ups_battery' ? 0xf59e0b : 0xff1e1e);
    } else {
      alarmStrobe.intensity = 0;
    }

    // Move live 3D OSI data packets along Cat6 / WAN curves
    for (let i = activePackets.length - 1; i >= 0; i--) {
      const pkt = activePackets[i];
      pkt.t += dt * pkt.speed;
      if (pkt.t >= 1) {
        pkt.worldRoot.remove(pkt.mesh);
        activePackets.splice(i, 1);
      } else if (pkt.t >= 0) {
        pkt.mesh.visible = true;
        pkt.mesh.position.copy(pkt.curve.getPointAt(pkt.t));
      } else {
        pkt.mesh.visible = false;
      }
    }

    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
})();
