// Realistic 1:1 Floorplan-Accurate 3D Scene: Carl's Jr. — Garza Sada Branch
// Built directly from Team #11's architectural sketches + on-site photographs (Annexes 1.0–1.17)
window.BuildCarlsJrScene = function (THREE) {
  const root = new THREE.Group();
  const groundFloorGroup = new THREE.Group();
  const upperFloorGroup = new THREE.Group();
  root.add(groundFloorGroup, upperFloorGroup);

  const interactables = [];
  const animated = {
    leds: [],
    wifiRings: [],
    fan: null,
    alarmLight: null,
    telmexTube: null,
    totalplayTube: null,
    orderPaths: []
  };

  // =========================================================================
  // PROCEDURAL REALISTIC TEXTURES (White Ceramic Tile, Gray Diamond-Plate Floor, Restaurant Floor, Screens, Signs)
  // =========================================================================
  function makeWhiteTileTex(repeatX, repeatY) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#eaedf0';
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#b6bcc4';
    g.lineWidth = 3;
    for (let x = 0; x <= 256; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); }
    for (let y = 0; y <= 256; y += 85) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX || 4, repeatY || 2);
    return tex;
  }

  function makeDiamondPlateTex(repeatX, repeatY) {
    // Matches "Suelo gris con textura" seen in Annex 1.0 & 1.1!
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#5f6368';
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = '#7d8288';
    g.lineWidth = 3;
    for (let y = 16; y < 128; y += 32) {
      for (let x = 16; x < 128; x += 32) {
        g.beginPath();
        g.moveTo(x - 6, y - 6); g.lineTo(x + 6, y + 6);
        g.moveTo(x + 22, y - 6); g.lineTo(x + 10, y + 6);
        g.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX || 8, repeatY || 6);
    return tex;
  }

  function makeRestaurantTileTex() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#36302a';
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#26211c';
    g.lineWidth = 2;
    for (let i = 0; i <= 256; i += 64) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(10, 6);
    return tex;
  }

  function makeScreenTex(bg, headerBg, title, lines) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 160;
    const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, 256, 160);
    g.fillStyle = headerBg; g.fillRect(0, 0, 256, 26);
    g.fillStyle = '#ffffff'; g.font = 'bold 12px Consolas, Arial, sans-serif';
    g.fillText(title, 8, 17);
    g.font = '11px Consolas, monospace';
    lines.forEach((ln, idx) => {
      g.fillStyle = ln.startsWith('>') ? '#4ade80' : '#f1f5f9';
      g.fillText(ln, 8, 46 + idx * 19);
    });
    return new THREE.CanvasTexture(c);
  }

  function makeLabelSignTex(bg, border, text, sub, textColor) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 96;
    const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, 256, 96);
    g.strokeStyle = border; g.lineWidth = 6; g.strokeRect(5, 5, 246, 86);
    g.fillStyle = textColor || '#ffffff';
    g.textAlign = 'center';
    g.font = 'bold 34px Arial, sans-serif';
    g.fillText(text, 128, sub ? 50 : 60);
    if (sub) {
      g.font = 'bold 16px Arial, sans-serif';
      g.fillText(sub, 128, 76);
    }
    return new THREE.CanvasTexture(c);
  }

  function makeStarShapeMesh(scale, thickness, colorHex) {
    const shape = new THREE.Shape();
    for (let i = 0; i < 5; i++) {
      const a1 = (i * 72 - 90) * Math.PI / 180;
      const a2 = ((i * 72 + 36) - 90) * Math.PI / 180;
      const x1 = Math.cos(a1) * scale, y1 = -Math.sin(a1) * scale;
      const x2 = Math.cos(a2) * scale * 0.42, y2 = -Math.sin(a2) * scale * 0.42;
      if (i === 0) shape.moveTo(x1, y1); else shape.lineTo(x1, y1);
      shape.lineTo(x2, y2);
    }
    shape.closePath();
    const geom = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
    return new THREE.Mesh(geom, new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.28, roughness: 0.3 }));
  }

  function tagGroup(grp, hotspotId) {
    grp.userData.hotspotId = hotspotId;
    grp.traverse(ch => { if (ch.isMesh) ch.userData.hotspotId = hotspotId; });
    interactables.push(grp);
    return grp;
  }

  // Materials
  const matRestFloor = new THREE.MeshStandardMaterial({ map: makeRestaurantTileTex(), roughness: 0.55 });
  const matSiteFloor = new THREE.MeshStandardMaterial({ map: makeDiamondPlateTex(7, 5), roughness: 0.48, metalness: 0.35 });
  const matWhiteTile = new THREE.MeshStandardMaterial({ map: makeWhiteTileTex(5, 2), roughness: 0.28, metalness: 0.05 });
  const matExtWall   = new THREE.MeshStandardMaterial({ color: 0x242220, roughness: 0.78 });
  const matCrimson   = new THREE.MeshStandardMaterial({ color: 0xd91e2b, roughness: 0.38 });
  const matWoodBooth = new THREE.MeshStandardMaterial({ color: 0x6b442a, roughness: 0.6 });
  const matBlackDesk = new THREE.MeshStandardMaterial({ color: 0x16171b, roughness: 0.42, metalness: 0.2 });
  const matRackMetal = new THREE.MeshStandardMaterial({ color: 0x121418, roughness: 0.35, metalness: 0.75 });
  const matSteel     = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.28, metalness: 0.82 });
  const matGlass     = new THREE.MeshStandardMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.32, roughness: 0.1 });

  // =========================================================================
  // PART A — GROUND FLOOR (Exact Match to Sketch #2: Rectangular Restaurant)
  // Layout X: -7.0 (Left Double Glass Door) -> -1.2 (Counter/Registers) -> +5.5 (Kitchen) + Stairs Alcove at Bottom-Right (+4.2..+6.2, Z: +2.6..+4.5)
  // =========================================================================
  const gfSlab = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.26, 6.2), matRestFloor);
  gfSlab.position.set(-0.4, -0.13, 0);
  gfSlab.receiveShadow = true;
  groundFloorGroup.add(gfSlab);

  // Stairs alcove slab at bottom-right (matching Sketch #2!)
  const stairsAlcoveSlab = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.26, 2.4), matRestFloor);
  stairsAlcoveSlab.position.set(4.9, -0.13, 4.1);
  groundFloorGroup.add(stairsAlcoveSlab);

  // Back wall (Z = -3.0) & Right wall (X = +6.1) & Left wall with Double Glass Entrance (X = -6.9)
  const gfBackWall = new THREE.Mesh(new THREE.BoxGeometry(13.2, 3.2, 0.2), matExtWall);
  gfBackWall.position.set(-0.4, 1.6, -3.0);
  groundFloorGroup.add(gfBackWall);

  const gfRightWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.2, 8.4), matExtWall);
  gfRightWall.position.set(6.1, 1.6, 1.1);
  groundFloorGroup.add(gfRightWall);

  // Left Wall + "Doble puerta de cristal" (Sketch #2 left side!)
  const gfLeftWallTop = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.2, 1.9), matExtWall);
  gfLeftWallTop.position.set(-6.9, 1.6, -2.05);
  const gfLeftWallBot = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.2, 1.9), matExtWall);
  gfLeftWallBot.position.set(-6.9, 1.6, 2.05);
  const glassDoorL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.5, 1.15), matGlass);
  glassDoorL.position.set(-6.9, 1.25, -0.58);
  const glassDoorR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.5, 1.15), matGlass);
  glassDoorR.position.set(-6.9, 1.25, 0.58);
  const doorHeader = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.65, 2.4), matCrimson);
  doorHeader.position.set(-6.9, 2.85, 0);
  groundFloorGroup.add(gfLeftWallTop, gfLeftWallBot, glassDoorL, glassDoorR, doorHeader);

  // Dining Area: Two long parallel banks of "Mesas" flanking central walkway (X: -6.2 to -1.8)
  [-2.0, 2.0].forEach(rowZ => {
    for (let mx = -5.8; mx <= -2.3; mx += 1.15) {
      const tableTop = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.06, 1.15), matWoodBooth);
      tableTop.position.set(mx, 0.74, rowZ);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 0.72, 10), matBlackDesk);
      ped.position.set(mx, 0.36, rowZ);
      // Red/charcoal booth benches on each side of table
      const bench1 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.82, 1.15), matCrimson);
      bench1.position.set(mx - 0.44, 0.41, rowZ);
      const bench2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.82, 1.15), matBlackDesk);
      bench2.position.set(mx + 0.44, 0.41, rowZ);
      groundFloorGroup.add(tableTop, ped, bench1, bench2);
    }
  });

  // Ground Floor HPE Aruba Instant On AP on Dining Ceiling (with pulsing Wi-Fi rings!)
  const arubaGrp = new THREE.Group();
  arubaGrp.position.set(-3.8, 3.08, 0);
  const apBody = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 20), new THREE.MeshStandardMaterial({ color: 0xffffff }));
  const apLed = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
  apLed.position.y = -0.04;
  arubaGrp.add(apBody, apLed);
  [1, 2, 3].forEach(r => {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.38 * r, 0.38 * r + 0.045, 32),
      new THREE.MeshBasicMaterial({ color: 0xfec521, side: THREE.DoubleSide, transparent: true, opacity: 0.42 / r })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.06 * r;
    arubaGrp.add(ring);
    animated.wifiRings.push(ring);
  });
  tagGroup(arubaGrp, 'cj_aruba_ap');
  groundFloorGroup.add(arubaGrp);

  // Transverse "Mostrador / Cajas reg." + "pantallas" + 3-Isle "Cocina" + Steren Biometric (Sketch #2!)
  const posKdsGrp = new THREE.Group();

  // Transverse Counter spanning Z: -2.8 to +1.8 at X = -0.9 (alternating wood & gray register bays!)
  const mainCounter = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.96, 4.6), matWoodBooth);
  mainCounter.position.set(-0.9, 0.48, -0.5);
  posKdsGrp.add(mainCounter);

  [-1.9, -0.5, 0.9].forEach((cz, idx) => {
    const grayBay = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.22, 0.72), matSteel);
    grayBay.position.set(-0.9, 0.98, cz);
    const posMon = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.36, 0.46),
      new THREE.MeshBasicMaterial({ map: makeScreenTex('#1a1215', '#d91e2b', 'VIVA CONNECT POS #' + (idx + 1), ['Famous Star Combo $189', 'Western Bacon     $229', '> Send to Kitchen KDS', 'Cat6 PoE: 1000M UP']) })
    );
    posMon.position.set(-0.95, 1.24, cz);
    posMon.rotation.z = 0.22;
    posKdsGrp.add(grayBay, posMon);
  });

  // Overhead "pantallas" row right behind Counter at X = +0.15 (HDMI Simplex Digital Menu Boards!)
  [-1.6, 0.2].forEach((mz, idx) => {
    const menuScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.62, 1.65),
      new THREE.MeshBasicMaterial({ map: makeScreenTex('#111111', '#fec521', 'DIGITAL MENU · HDMI SIMPLEX #' + (idx + 1), ['★ FAMOUS STAR  ★ DOUBLE WESTERN', '★ HAND-BREADED CHICKEN TENDERS', '1080p Unidirectional HDMI Extender']) })
    );
    menuScreen.position.set(0.15, 2.38, mz);
    posKdsGrp.add(menuScreen);
  });

  // 3 Parallel Stainless-Steel "Cocina" Islands (X: +1.6 to +5.2, matching Sketch #2's 3 black bars!)
  [-2.35, -0.35, 2.25].forEach((kz, idx) => {
    const kLen = idx === 2 ? 2.6 : 3.6;
    const kX = idx === 2 ? 2.6 : 3.3;
    const island = new THREE.Mesh(new THREE.BoxGeometry(kLen, 0.92, 0.78), matSteel);
    island.position.set(kX, 0.46, kz);
    posKdsGrp.add(island);
  });

  // Pixel Point Kitchen Order KDS Screens above Kitchen Line
  [2.1, 3.9].forEach((kx, idx) => {
    const kds = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.42, 0.06),
      new THREE.MeshBasicMaterial({ map: makeScreenTex('#071a12', '#16a34a', 'PIXEL POINT KDS #' + (idx + 1), ['ORDER #412 - 00:38s', '2x Western Bacon', '1x CrissCut Fries', '> STATUS: ON GRILL']) })
    );
    kds.position.set(kx, 1.82, -0.35);
    posKdsGrp.add(kds);
  });

  // Steren Biometric Fingerprint Clock near Staff/Stairs Entrance
  const bioClock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.08), matBlackDesk);
  bioClock.position.set(3.45, 1.45, 2.9);
  const bioPad = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.09), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
  bioPad.position.set(3.45, 1.38, 2.91);
  posKdsGrp.add(bioClock, bioPad);

  tagGroup(posKdsGrp, 'cj_pos_kds');
  groundFloorGroup.add(posKdsGrp);

  // U-Shaped Stairs in Bottom-Right Alcove + Corner "Sensor" (Sketch #2!)
  const stairsGrp = new THREE.Group();
  for (let s = 0; s < 6; s++) {
    const step1 = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.24, 0.32), new THREE.MeshStandardMaterial({ color: 0x4b5563 }));
    step1.position.set(4.25, 0.15 + s * 0.26, 3.15 + s * 0.3);
    const step2 = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.24, 0.32), new THREE.MeshStandardMaterial({ color: 0x64748b }));
    step2.position.set(5.45, 1.85 + s * 0.26, 4.65 - s * 0.3);
    stairsGrp.add(step1, step2);
  }
  const landing = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.2, 0.75), new THREE.MeshStandardMaterial({ color: 0x475569 }));
  landing.position.set(4.85, 1.72, 4.95);
  stairsGrp.add(landing);

  // Corner Motion Sensor in stairwell ("Sensor" in Sketch #2!)
  const stairSensor = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), new THREE.MeshStandardMaterial({ color: 0xf8fafc, emissive: 0xef4444, emissiveIntensity: 0.4 }));
  stairSensor.position.set(5.85, 2.45, 5.1);
  stairsGrp.add(stairSensor);
  groundFloorGroup.add(stairsGrp);

  // =========================================================================
  // PART B — UPPER FLOOR (1:1 Exact Match to Sketch #1 + Annex Photos!)
  //   Top Room (Z: -3.2 to +0.2, X: -1.8 to +5.8): LOCKED SITE
  //     - White Ceramic Tile Walls + Textured Gray Diamond-Plate Floor ("Suelo gris con textura")
  //     - Top-Left/Center: Black Desk with Router, Telefono, 2 Pantallas + Teclado + Mouse, and 3rd CCTV Pantalla on PC tower + White Printer!
  //     - Top-Right: 2-Post Black Rack (5 vertical server blades, Grandstream 48p, Patch Panel 48p, blue/white lower boxes, UPS) + curved rear Cables + White Circular Floor Fan ("Ventilador") + Gray Safe/Lockers ("Casilleros")!
  //     - Bottom Wall of SITE: Corner Camera (left) + Long Shelf ("Estante") + Gray Lockers ("Casilleros") + Black-Framed Glass Door ("Una puerta") + Blue "SITE" Sign ("Letrero Azul SITE") + Red Fire Extinguisher + Perimeter Camera!
  //   Bottom-Left Room (Z: +1.6 to +4.6, X: -1.8 to +1.2): ELECTRICAL ROOM ("Tierra Física" + "Regulador")
  //   Between Electrical Room & Stairs (X: +1.4 to +3.6, Z: +3.2 to +4.6): "Estante" + Iconic Yellow "Figura Estrella" ⭐!
  // =========================================================================
  upperFloorGroup.position.y = 3.35;

  // Upper Hallway & SITE Textured Gray Diamond-Plate Floor ("Suelo gris con textura")
  const ufSiteSlab = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.22, 5.2), matSiteFloor);
  ufSiteSlab.position.set(2.1, -0.11, -0.6);
  ufSiteSlab.receiveShadow = true;
  upperFloorGroup.add(ufSiteSlab);

  const ufElecSlab = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.22, 3.4), matSiteFloor);
  ufElecSlab.position.set(0.9, -0.11, 3.4);
  upperFloorGroup.add(ufElecSlab);

  // White Ceramic Tiled Walls of the SITE (Annexes 1.0, 1.1, 1.7!)
  const siteBackWall = new THREE.Mesh(new THREE.BoxGeometry(8.0, 2.75, 0.18), matWhiteTile);
  siteBackWall.position.set(2.1, 1.375, -3.1);
  const siteLeftWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.75, 3.6), matWhiteTile);
  siteLeftWall.position.set(-1.85, 1.375, -1.3);
  const siteRightWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.75, 3.6), matWhiteTile);
  siteRightWall.position.set(6.05, 1.375, -1.3);
  // Front wall of SITE (Z = +0.45) with doorway opening at X = +3.55..+4.45
  const siteFrontWallL = new THREE.Mesh(new THREE.BoxGeometry(5.3, 2.75, 0.18), matWhiteTile);
  siteFrontWallL.position.set(0.8, 1.375, 0.45);
  const siteFrontWallR = new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.75, 0.18), matWhiteTile);
  siteFrontWallR.position.set(5.3, 1.375, 0.45);
  upperFloorGroup.add(siteBackWall, siteLeftWall, siteRightWall, siteFrontWallL, siteFrontWallR);

  // Open Black-Framed Glass SITE Door ("Una puerta" in Sketch #1 & Annex 1.0!)
  const siteDoorFrame = new THREE.Group();
  siteDoorFrame.position.set(4.42, 1.1, 0.48);
  siteDoorFrame.rotation.y = -0.95; // Slightly swung open just like Annex 1.0 photo!
  const doorBorder = new THREE.Mesh(new THREE.BoxGeometry(0.92, 2.15, 0.06), matRackMetal);
  const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(0.74, 1.85, 0.08), matGlass);
  siteDoorFrame.add(doorBorder, doorGlass);
  upperFloorGroup.add(siteDoorFrame);

  // Iconic Blue "SITE" Sign above doorway ("Letrero Azul (SITE)" in Sketch #1 & Annex 1.0!)
  const blueSiteSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.34, 0.05),
    new THREE.MeshBasicMaterial({ map: makeLabelSignTex('#1d4ed8', '#ffffff', 'SITE', '', '#ffffff') })
  );
  blueSiteSign.position.set(4.0, 2.42, 0.56);
  upperFloorGroup.add(blueSiteSign);

  // Red Fire Extinguisher mounted just inside the SITE entrance (seen in Annex 1.0!)
  const extCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.46, 14), matCrimson);
  extCyl.position.set(3.25, 1.15, 0.31);
  upperFloorGroup.add(extCyl);

  // Bottom wall inside SITE: Long "Estante" + Gray "Casilleros" (Sketch #1!)
  const siteShelf = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.95, 0.42), new THREE.MeshStandardMaterial({ color: 0x334155 }));
  siteShelf.position.set(0.2, 0.48, 0.18);
  const siteLocker1 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.35, 0.48), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.4 }));
  siteLocker1.position.set(2.35, 0.68, 0.15);
  upperFloorGroup.add(siteShelf, siteLocker1);

  // =========================================================================
  // B1. SITE DESK: Router + Telefono + 2 Pantallas + Teclado/Mouse + 3rd CCTV Pantalla + White Printer (Sketch #1 + Annex 1.7!)
  // =========================================================================
  const deskGrp = new THREE.Group();
  deskGrp.position.set(0.45, 0, -2.35);

  // Main black desk + right extension module for 3rd screen
  const mainDeskTop = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 0.95), matBlackDesk);
  mainDeskTop.position.set(-0.2, 0.78, 0);
  const extDeskTop = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 1.05), matBlackDesk);
  extDeskTop.position.set(1.9, 0.78, 0.05);
  deskGrp.add(mainDeskTop, extDeskTop);

  [[-1.7, -0.4], [1.3, -0.4], [-1.7, 0.4], [2.3, 0.45]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.78, 0.08), matBlackDesk);
    leg.position.set(lx, 0.39, lz);
    deskGrp.add(leg);
  });

  // Small "Router" & "Telefono" on far-left of desk (Sketch #1!)
  const deskRouter = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.2), matRackMetal);
  deskRouter.position.set(-1.45, 0.86, -0.25);
  const deskPhone = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.22), new THREE.MeshStandardMaterial({ color: 0xf1f5f9 }));
  deskPhone.position.set(-1.45, 0.86, 0.18);
  deskGrp.add(deskRouter, deskPhone);

  // 2 Side-by-Side "Pantallas" + "Teclado" + "mouse" (Sketch #1 & Annex 1.7!)
  const mon1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.46, 0.04),
    new THREE.MeshBasicMaterial({ map: makeScreenTex('#fdf2f8', '#eab308', 'SHIFT & INVENTORY LOG', ['Schedule / Branch Ops', 'Profile: Read-Only / Adm', 'Folder Quota: Unlimited', '> Annex 1.7 Left Screen']) })
  );
  mon1.position.set(-0.62, 1.12, -0.22);
  const mon2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.48, 0.04),
    new THREE.MeshBasicMaterial({ map: makeScreenTex('#0c192c', '#2563eb', 'WIN 11 · SSH & RUSTDESK', ['> DNS: 8.8.8.8 (Google)', '> ssh admin@gs-sw01', '> nbtstat -n (Task 1)', '> Click for Live CLI!']) })
  );
  mon2.position.set(0.26, 1.13, -0.22);
  deskGrp.add(mon1, mon2);

  [-0.62, 0.26].forEach(kx => {
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.025, 0.16), matRackMetal);
    kb.position.set(kx, 0.835, 0.14);
    const ms = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 0.12), matRackMetal);
    ms.position.set(kx + 0.32, 0.835, 0.14);
    deskGrp.add(kb, ms);
  });

  // White Printer + Closed Silver Laptop with Tiny Yellow Star on Desk (exact match to Annex 1.7!)
  const whitePrinter = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.24, 0.36), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
  whitePrinter.position.set(1.05, 0.94, -0.15);
  const silverLaptop = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.025, 0.26), matSteel);
  silverLaptop.position.set(1.05, 0.835, 0.26);
  deskGrp.add(whitePrinter, silverLaptop);

  // Right Module: Black PC Tower + 3rd Angled "pantalla" showing 9-Camera Hikvision CCTV Grid (Annex 1.1 & 1.7!)
  const pcTower = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.48, 0.46), matRackMetal);
  pcTower.position.set(1.9, 1.06, -0.05);
  const mon3Cctv = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.46, 0.04),
    new THREE.MeshBasicMaterial({ map: makeScreenTex('#090d14', '#d91e2b', 'HIKVISION 4MP · 9-CAM LIVE', ['[CAM1 SITE] [CAM2 CNTR]', '[CAM3 KDS ] [CAM4 DRIV]', '[CAM5 DIN ] [CAM6 DOOR]', 'SBE Tech DDBR · 2–3 Wks']) })
  );
  mon3Cctv.position.set(1.9, 1.56, -0.05);
  mon3Cctv.rotation.y = -0.32;
  deskGrp.add(pcTower, mon3Cctv);

  tagGroup(deskGrp, 'cj_desk');
  upperFloorGroup.add(deskGrp);

  // =========================================================================
  // B2. 2-POST OPEN VERTICAL RACK + CURVED REAR CABLES + FLOOR FAN + SAFE/LOCKERS (Sketch #1 + Annex 1.1!)
  // =========================================================================
  const rackX = 3.85, rackZ = -2.15;
  const rackGrp = new THREE.Group();
  rackGrp.position.set(rackX, 0, rackZ);

  // 2-Post Relay Frame bolted to gray diamond-plate floor + right vertical cable duct
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.04, 0.56), matRackMetal);
  basePlate.position.y = 0.02;
  const leftPost = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.48, 0.09), matRackMetal);
  leftPost.position.set(-0.46, 1.24, 0);
  const rightPost = new THREE.Mesh(new THREE.BoxGeometry(0.13, 2.48, 0.12), matRackMetal);
  rightPost.position.set(0.48, 1.24, 0);
  rackGrp.add(basePlate, leftPost, rightPost);

  // Curved Rear "Cables" sweeping from back of Rack into the top wall (Sketch #1!)
  [-0.15, 0.15].forEach((cx, idx) => {
    const rearCableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(cx, 2.35, -0.05),
      new THREE.Vector3(cx + (idx === 0 ? -0.14 : 0.14), 2.15, -0.48),
      new THREE.Vector3(cx, 2.45, -0.92)
    ]);
    const bundle = new THREE.Mesh(new THREE.TubeGeometry(rearCableCurve, 16, 0.032, 8, false), new THREE.MeshStandardMaterial({ color: 0x1d4ed8 }));
    rackGrp.add(bundle);
  });

  // White Circular Pedestal/Floor Fan ("Ventilador" in Sketch #1 & bottom-left of Annex 1.1!)
  const fanHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 24), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.4 }));
  fanHousing.rotation.x = Math.PI / 2 - 0.25;
  fanHousing.position.set(0.62, 0.36, 0.72);
  const fanBlades = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.14, 6), new THREE.MeshStandardMaterial({ color: 0x94a3b8, wireframe: true }));
  fanBlades.rotation.x = Math.PI / 2 - 0.25;
  fanBlades.position.set(0.62, 0.36, 0.72);
  rackGrp.add(fanHousing, fanBlades);
  animated.fan = fanBlades;

  // Gray Metal Safe / Locker to the right of the Rack ("Casilleros" in Sketch #1 & gray safe in Annex 1.1!)
  const graySafe = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.86, 0.62), new THREE.MeshStandardMaterial({ color: 0x9ca3af, metalness: 0.5, roughness: 0.4 }));
  graySafe.position.set(1.32, 0.43, 0.05);
  const safeDial = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 14), matRackMetal);
  safeDial.rotation.x = Math.PI / 2;
  safeDial.position.set(1.42, 0.35, 0.37);
  rackGrp.add(graySafe, safeDial);

  tagGroup(rackGrp, 'cj_rack');
  upperFloorGroup.add(rackGrp);

  // B2a. ZTE Optical Router/ONT + Telmex/Totalplay Fiber Drops
  const routerGrp = new THREE.Group();
  routerGrp.position.set(rackX, 1.12, rackZ);
  const shelfMid = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.03, 0.42), matRackMetal);
  const zteUnit = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.26), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
  zteUnit.position.set(-0.18, 0.055, 0.04);
  const blackModem = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.07, 0.26), matRackMetal);
  blackModem.position.set(0.22, 0.05, 0.04);
  routerGrp.add(shelfMid, zteUnit, blackModem);
  for (let i = 0; i < 5; i++) {
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
    led.position.set(0.09 + i * 0.055, 0.05, 0.18);
    routerGrp.add(led);
    animated.leds.push(led);
  }
  tagGroup(routerGrp, 'cj_router');
  upperFloorGroup.add(routerGrp);

  // Telmex Primary Fiber Drop (Cyan) & Totalplay Backup Drop (Purple)
  const telmexCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(rackX - 0.22, 2.65, -3.02),
    new THREE.Vector3(rackX - 0.22, 1.85, -2.65),
    new THREE.Vector3(rackX - 0.18, 1.18, rackZ - 0.08)
  ]);
  const telmexTube = new THREE.Mesh(new THREE.TubeGeometry(telmexCurve, 20, 0.024, 8, false), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.6 }));
  upperFloorGroup.add(telmexTube);
  animated.telmexTube = telmexTube;

  const totalplayCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(rackX + 0.22, 2.65, -3.02),
    new THREE.Vector3(rackX + 0.22, 1.85, -2.65),
    new THREE.Vector3(rackX + 0.22, 1.18, rackZ - 0.08)
  ]);
  const totalplayTube = new THREE.Mesh(new THREE.TubeGeometry(totalplayCurve, 20, 0.022, 8, false), new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x6b21a8, emissiveIntensity: 0.25 }));
  upperFloorGroup.add(totalplayTube);
  animated.totalplayTube = totalplayTube;

  // B2b. Top of Rack: Horizontal Cable Managers + 48p Patch Panel + 48p Grandstream PoE Switch (exact match to Annex 1.1 & 1.2!)
  const swPatchGrp = new THREE.Group();
  swPatchGrp.position.set(rackX, 2.12, rackZ);
  [0.26, 0.02, -0.22].forEach(cy => {
    const mgr = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.1, 0.18), matRackMetal);
    mgr.position.set(0, cy, 0.08);
    swPatchGrp.add(mgr);
  });
  const patch48 = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.11, 0.14), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  patch48.position.set(0, 0.14, 0.04);
  const gsSwitch48 = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.11, 0.36), new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7 }));
  gsSwitch48.position.set(0, -0.1, 0);
  swPatchGrp.add(patch48, gsSwitch48);

  for (let col = 0; col < 16; col++) {
    const px = -0.37 + col * 0.049;
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.02), new THREE.MeshBasicMaterial({ color: col % 3 === 0 ? 0xfec521 : 0x22c55e }));
    led.position.set(px, -0.1, 0.19);
    swPatchGrp.add(led);
    animated.leds.push(led);

    const cordCrv = new THREE.CatmullRomCurve3([
      new THREE.Vector3(px, 0.14, 0.12),
      new THREE.Vector3(px, 0.02, 0.22),
      new THREE.Vector3(px, -0.09, 0.18)
    ]);
    swPatchGrp.add(new THREE.Mesh(new THREE.TubeGeometry(cordCrv, 6, 0.007, 5, false), new THREE.MeshStandardMaterial({ color: 0x2563eb })));
  }
  tagGroup(swPatchGrp, 'cj_switch_patch');
  upperFloorGroup.add(swPatchGrp);

  // B2c. 5 Vertical Side-by-Side Server Units with Blue LEDs + SBE Tech DVR (exact match to Annex 1.1 & 1.3!)
  const srvGrp = new THREE.Group();
  srvGrp.position.set(rackX, 1.58, rackZ);
  const srvShelf = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.04, 0.42), matRackMetal);
  srvShelf.position.y = -0.16;
  srvGrp.add(srvShelf);
  for (let s = 0; s < 5; s++) {
    const sx = -0.34 + s * 0.17;
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.3, 0.36), matRackMetal);
    tower.position.set(sx, 0.01, 0);
    const blueLed = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    blueLed.position.set(sx, -0.06, 0.19);
    srvGrp.add(tower, blueLed);
    animated.leds.push(blueLed);
  }
  // SBE Tech DVR/NVR + Blue & White Security Boxes below shelf (seen in Annex 1.1 & 1.5!)
  const dvrUnit = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.09, 0.36), matRackMetal);
  dvrUnit.position.set(0, -0.78, 0);
  const blueKeyBox = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.38, 0.12), new THREE.MeshStandardMaterial({ color: 0x1d4ed8 }));
  blueKeyBox.position.set(-0.22, -1.08, 0.16);
  const whiteHikBox = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.38, 0.14), new THREE.MeshStandardMaterial({ color: 0xf1f5f9 }));
  whiteHikBox.position.set(0.18, -1.08, 0.16);
  srvGrp.add(dvrUnit, blueKeyBox, whiteHikBox);

  tagGroup(srvGrp, 'cj_servers');
  upperFloorGroup.add(srvGrp);

  // =========================================================================
  // B3. RACK BASE UPS + SEPARATE ELECTRICAL ROOM ("Tierra Física" + "Regulador" + Yellow "Figura Estrella" ⭐!)
  // =========================================================================
  const upsElecGrp = new THREE.Group();

  // Rack Base Tripp Lite / CDP UPS with glowing blue LCD (Annex 1.1 & 1.6!)
  const baseUps = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.24, 0.44), matRackMetal);
  baseUps.position.set(rackX, 0.16, rackZ);
  const upsBlueLcd = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.02), new THREE.MeshBasicMaterial({ color: 0x3b82f6 }));
  upsBlueLcd.position.set(rackX + 0.12, 0.16, rackZ + 0.23);
  upsElecGrp.add(baseUps, upsBlueLcd);

  // Orange Isolated-Ground Duplex Receptacles + White RJ45 Faceplate on SITE wall (Annex 1.9!)
  const orangeOutlet = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.26, 0.04), new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xc2410c, emissiveIntensity: 0.35 }));
  orangeOutlet.position.set(4.85, 0.65, -2.99);
  const whiteFaceplate = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.04), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
  whiteFaceplate.position.set(4.85, 1.02, -2.99);
  upsElecGrp.add(orangeOutlet, whiteFaceplate);

  // Separate Electrical Room across the hall (Sketch #1 bottom-left: "Entrada con puerta", "Tierra Física", "Regulador", Annexes 1.10–1.12!)
  const elecWallBack = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.6, 0.16), matWhiteTile);
  elecWallBack.position.set(-0.3, 1.3, 4.95);
  const elecWallLeft = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.6, 3.1), matWhiteTile);
  elecWallLeft.position.set(-1.75, 1.3, 3.45);
  const elecWallRight = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.6, 3.1), matWhiteTile);
  elecWallRight.position.set(1.15, 1.3, 3.45);
  upperFloorGroup.add(elecWallBack, elecWallLeft, elecWallRight);

  // Yellow "PRECAUCIÓN RIESGO ELÉCTRICO" & Green "RUTA DE EVACUACIÓN" signs over Electrical Room entrance (Annex 1.10!)
  const warnElecSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.62, 0.04),
    new THREE.MeshBasicMaterial({ map: makeLabelSignTex('#eab308', '#111111', '⚡ RIESGO', 'ELÉCTRICO', '#111111') })
  );
  warnElecSign.position.set(-0.7, 2.25, 1.95);
  const evacSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.42, 0.04),
    new THREE.MeshBasicMaterial({ map: makeLabelSignTex('#15803d', '#ffffff', 'EVACUACIÓN', '← RUTA SEGURA', '#ffffff') })
  );
  evacSign.position.set(0.35, 2.28, 1.95);
  upsElecGrp.add(warnElecSign, evacSign);

  // 3 Gray Electrical / Grounding Breaker Panels + Vertical Metallic Conduits ("Tierra Física" in Sketch #1 & Annex 1.10–1.11!)
  [2.6, 3.45, 4.3].forEach(pz => {
    const breakerBox = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.15, 0.62), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6 }));
    breakerBox.position.set(0.95, 1.25, pz);
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 8), matSteel);
    pipe.position.set(0.95, 2.2, pz);
    upsElecGrp.add(breakerBox, pipe);
  });

  // AMCR Industrial Voltage Regulator in bottom-left of Electrical Room ("Regulador" in Sketch #1 & Annex 1.12!)
  const amcrReg = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.72, 0.48), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.55 }));
  amcrReg.position.set(-1.15, 0.42, 4.45);
  upsElecGrp.add(amcrReg);

  // Iconic Yellow "Figura Estrella" ⭐ + "Estante" right between Electrical Room and Stairs (Sketch #1!)
  const starShelf = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.95, 0.65), matBlackDesk);
  starShelf.position.set(1.85, 0.48, 4.35);
  const bigYellowStar = makeStarShapeMesh(0.62, 0.16, 0xfec521);
  bigYellowStar.position.set(2.95, 0.95, 4.45);
  upperFloorGroup.add(starShelf, bigYellowStar);

  tagGroup(upsElecGrp, 'cj_ups_power');
  upperFloorGroup.add(upsElecGrp);

  // =========================================================================
  // B4. HIKVISION CAMERAS (Corner inside SITE + Outside by Blue SITE Sign) & CEILING SMOKE/PIR SENSOR
  // =========================================================================
  const hikGrp = new THREE.Group();
  // Camera #1: Bottom-Left corner inside SITE ("Camara" in Sketch #1!)
  const camInside = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
  camInside.position.set(-1.62, 2.42, 0.25);
  // Camera #2: Upper-Right outside SITE door next to Blue SITE sign ("Camara" in Sketch #1 & Annex 1.0/1.13!)
  const camDoor = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.16, 14), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
  camDoor.position.set(4.85, 2.48, 0.62);
  // Ceiling Smoke/PIR Detector inside SITE (Annex 1.14)
  const smokeDet = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.08, 16), new THREE.MeshStandardMaterial({ color: 0xffffff }));
  smokeDet.position.set(2.2, 2.65, -1.2);
  const alarmLed = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), new THREE.MeshBasicMaterial({ color: 0xd91e2b }));
  alarmLed.position.set(2.2, 2.58, -1.2);
  animated.alarmLight = alarmLed;
  hikGrp.add(camInside, camDoor, smokeDet, alarmLed);

  tagGroup(hikGrp, 'cj_hikvision');
  upperFloorGroup.add(hikGrp);

  // =========================================================================
  // C. CAT6 STRUCTURED CABLING TRUNKS FOR LIVE 3D OSI PACKET SIMULATION
  // =========================================================================
  const posToSwitchCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.9, 1.24, -0.5),
    new THREE.Vector3(-0.9, 2.95, -2.85),
    new THREE.Vector3(rackX, 3.45, -2.85),
    new THREE.Vector3(rackX, 5.42, rackZ)
  ]);
  const switchToKdsCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(rackX, 5.35, rackZ),
    new THREE.Vector3(rackX, 4.92, rackZ),
    new THREE.Vector3(rackX, 5.35, rackZ),
    new THREE.Vector3(3.0, 3.3, -2.6),
    new THREE.Vector3(2.1, 1.82, -0.35)
  ]);
  [posToSwitchCurve, switchToKdsCurve].forEach(crv => {
    root.add(new THREE.Mesh(new THREE.TubeGeometry(crv, 36, 0.02, 6, false), new THREE.MeshStandardMaterial({ color: 0x2563eb, transparent: true, opacity: 0.55 })));
  });
  animated.orderPaths = [posToSwitchCurve, switchToKdsCurve];

  return {
    root,
    interactables,
    animated,
    floors: [
      { id: 'all', en: 'All Floors', es: 'Todos los Pisos', apply: () => { groundFloorGroup.visible = true; upperFloorGroup.visible = true; } },
      { id: 'gf',  en: 'Ground Floor (Restaurant)', es: 'Planta Baja (Restaurante)', apply: () => { groundFloorGroup.visible = true; upperFloorGroup.visible = false; }, cam: { pos: [-10.5, 6.2, 7.2], target: [0.0, 1.2, 0.2] } },
      { id: 'uf',  en: 'Upper Floor (SITE & Elec.)', es: 'Planta Alta (SITE y Elec.)', apply: () => { groundFloorGroup.visible = true; upperFloorGroup.visible = true; }, cam: { pos: [2.2, 9.8, 7.8], target: [2.0, 4.4, 0.6] } }
    ],
    defaultCam: { pos: [-8.2, 8.8, 11.4], target: [0.8, 2.8, 0.4] },
    nsqkRoomCam: { pos: [2.35, 5.05, 0.15], target: [2.15, 4.65, -2.25] }
  };
};
