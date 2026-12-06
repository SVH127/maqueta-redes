// Spacious, Walkable 1:1 Architectural 3D Scene: Carl's Jr. — Garza Sada Branch
// Built from Team #11's floorplans + 27 Real On-Site Photos (Exterior Storefront, LA Dining Room, 5-Screen Counter, Terracotta Kitchen, Gray Stairs, Storage Racks & Wide SITE MDF)
// Zero Christmas decorations per user specification; expanded 1.75x scale for roomy interior walkthroughs!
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
  // PROCEDURAL REALISTIC TEXTURES (100% Offline CanvasTextures)
  // =========================================================================
  function makeWhiteTileTex(repeatX, repeatY) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#eef1f4';
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#c2c8d0';
    g.lineWidth = 3;
    for (let x = 0; x <= 256; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); }
    for (let y = 0; y <= 256; y += 85) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX || 6, repeatY || 3);
    return tex;
  }

  function makeDiamondPlateTex(repeatX, repeatY) {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#5c6066';
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = '#7c8188';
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
    tex.repeat.set(repeatX || 12, repeatY || 9);
    return tex;
  }

  function makeDiningTileTex() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#48413a';
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#332d28';
    g.lineWidth = 2;
    for (let i = 0; i <= 256; i += 64) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(8, 7);
    return tex;
  }

  function makeTerracottaTileTex() {
    // Red terracotta quarry-tile kitchen floor seen in cj_kitchen_real.jpg & cj_stairs_real.jpg!
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#7c3626';
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#4e2015';
    g.lineWidth = 3;
    for (let i = 0; i <= 256; i += 64) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(7, 6);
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
    if (border) {
      g.strokeStyle = border; g.lineWidth = 6; g.strokeRect(5, 5, 246, 86);
    }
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

  // Helper: Green Epoxy Wire Metro Rack ("anaqueles verdes" seen in cj_site_wide.jpg, cj_upstairs_lockers.jpg & cj_storage_racks.jpg!)
  function makeMetroRack(w, h, d, addBoxes) {
    const g = new THREE.Group();
    const matGreen = new THREE.MeshStandardMaterial({ color: 0x2f6f5e, roughness: 0.45, metalness: 0.35 });
    const matBox   = new THREE.MeshStandardMaterial({ color: 0xb0895a, roughness: 0.8 });
    [[-w/2, -d/2], [w/2, -d/2], [-w/2, d/2], [w/2, d/2]].forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, h, 8), matGreen);
      post.position.set(px, h / 2, pz);
      g.add(post);
    });
    [0.18, h * 0.42, h * 0.72, h - 0.08].forEach((sy, idx) => {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(w, 0.035, d), matGreen);
      shelf.position.y = sy;
      g.add(shelf);
      if (addBoxes && idx > 0 && idx < 3) {
        const bx = new THREE.Mesh(new THREE.BoxGeometry(w * 0.42, 0.34, d * 0.72), matBox);
        bx.position.set(-w * 0.18, sy + 0.19, 0);
        g.add(bx);
      }
    });
    return g;
  }

  // Helper: Black Mesh Rolling Office Chair (seen in cj_site_wide.jpg!)
  function makeOfficeChair() {
    const g = new THREE.Group();
    const matBlk = new THREE.MeshStandardMaterial({ color: 0x181a20, roughness: 0.5 });
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.58), matBlk);
    seat.position.y = 0.52;
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.68, 0.06), matBlk);
    back.position.set(0, 0.9, -0.26);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.48, 8), matBlk);
    stem.position.y = 0.26;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.04, 5), matBlk);
    base.position.y = 0.04;
    g.add(seat, back, stem, base);
    return g;
  }

  function tagGroup(grp, hotspotId) {
    grp.userData.hotspotId = hotspotId;
    grp.traverse(ch => { if (ch.isMesh) ch.userData.hotspotId = hotspotId; });
    interactables.push(grp);
    return grp;
  }

  // Materials
  const matDiningFloor = new THREE.MeshStandardMaterial({ map: makeDiningTileTex(), roughness: 0.52 });
  const matKitchenFloor= new THREE.MeshStandardMaterial({ map: makeTerracottaTileTex(), roughness: 0.58 });
  const matSiteFloor   = new THREE.MeshStandardMaterial({ map: makeDiamondPlateTex(14, 10), roughness: 0.48, metalness: 0.32 });
  const matWhiteTile   = new THREE.MeshStandardMaterial({ map: makeWhiteTileTex(7, 3), roughness: 0.26, metalness: 0.05 });
  const matExtBlack    = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.72 });
  const matCrimson     = new THREE.MeshStandardMaterial({ color: 0xd91e2b, roughness: 0.38 });
  const matLightWood   = new THREE.MeshStandardMaterial({ color: 0xc59b6d, roughness: 0.55 });
  const matCounterWood = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.5 });
  const matBlackDesk   = new THREE.MeshStandardMaterial({ color: 0x16171b, roughness: 0.4, metalness: 0.2 });
  const matRackMetal   = new THREE.MeshStandardMaterial({ color: 0x121418, roughness: 0.35, metalness: 0.75 });
  const matSteel       = new THREE.MeshStandardMaterial({ color: 0xbac4d0, roughness: 0.26, metalness: 0.8 });
  const matGlass       = new THREE.MeshStandardMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.28, roughness: 0.1 });
  const matYellowFrame = new THREE.MeshBasicMaterial({ color: 0xfec521 });

  // =========================================================================
  // PART A — SPACIOUS GROUND FLOOR (22.4 x 11.2 units · Ceiling y = 4.6)
  //   Left X: -11.4 (Storefront Glass & Carl's Jr. Sign) -> Dining Room (-11.0..-2.2)
  //   Center X: -1.6 (Wood/White Counter + ORDER HERE + 5 Menu Screens)
  //   Right X: -0.6..+10.6 (Terracotta-Tile Kitchen + Charbroiler + 3 Isles + KDS)
  //   Bottom-Right Alcove (X: +7.2..+10.8, Z: +5.2..+8.6): Gray Diamond-Plate Stairs
  // =========================================================================
  const diningSlab = new THREE.Mesh(new THREE.BoxGeometry(10.4, 0.28, 10.8), matDiningFloor);
  diningSlab.position.set(-6.2, -0.14, 0);
  const kitchenSlab = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.28, 10.8), matKitchenFloor);
  kitchenSlab.position.set(4.8, -0.14, 0);
  const stairsAlcoveSlab = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.28, 3.8), matKitchenFloor);
  stairsAlcoveSlab.position.set(8.5, -0.14, 7.2);
  groundFloorGroup.add(diningSlab, kitchenSlab, stairsAlcoveSlab);

  // Back Wall (Z = -5.3) with California Palm Mural & Illuminated Yellow "LA" Sign (cj_dining_la.jpg!)
  const gfBackWallDining = new THREE.Mesh(new THREE.BoxGeometry(10.4, 4.5, 0.22), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.65 }));
  gfBackWallDining.position.set(-6.2, 2.25, -5.3);
  const gfWainscot = new THREE.Mesh(new THREE.BoxGeometry(10.3, 1.25, 0.25), new THREE.MeshStandardMaterial({ color: 0x64748b }));
  gfWainscot.position.set(-6.2, 0.65, -5.28);
  const laSign = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 1.45, 0.08),
    new THREE.MeshBasicMaterial({ map: makeLabelSignTex('#18181b', '#fec521', 'LA', 'EST. 1941', '#fec521') })
  );
  laSign.position.set(-6.0, 2.75, -5.15);
  [-8.6, -7.4, -4.5, -3.3].forEach((px, i) => {
    const trunk = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.8 + (i % 2) * 0.4, 0.04), matExtBlack);
    trunk.position.set(px, 1.9, -5.16);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 7), matExtBlack);
    crown.rotation.x = Math.PI / 2;
    crown.position.set(px, 2.9 + (i % 2) * 0.35, -5.15);
    groundFloorGroup.add(trunk, crown);
  });

  const gfBackWallKitchen = new THREE.Mesh(new THREE.BoxGeometry(11.6, 4.5, 0.22), matWhiteTile);
  gfBackWallKitchen.position.set(4.8, 2.25, -5.3);
  const gfRightWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.5, 14.5), matWhiteTile);
  gfRightWall.position.set(10.5, 2.25, 1.85);
  groundFloorGroup.add(gfBackWallDining, gfWainscot, laSign, gfBackWallKitchen, gfRightWall);

  // Left Storefront Facade: Black Fascia + Glowing "Carl's Jr." Sign + Yellow Star + Glass Wall & 4 Round Icons (cj_facade_night.jpg!)
  const fasciaHeader = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.35, 10.8), matExtBlack);
  fasciaHeader.position.set(-11.35, 3.85, 0);
  const cjFacadeSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 1.05, 5.2),
    new THREE.MeshBasicMaterial({ map: makeLabelSignTex('#111115', '#d91e2b', "Carl's Jr.", 'CHARBROILED BURGERS', '#ffffff') })
  );
  cjFacadeSign.position.set(-11.54, 3.85, 0.3);
  const facadeStar = makeStarShapeMesh(0.62, 0.12, 0xfec521);
  facadeStar.rotation.y = -Math.PI / 2;
  facadeStar.position.set(-11.52, 3.85, -2.8);
  const storeGlassL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.15, 4.2), matGlass);
  storeGlassL.position.set(-11.35, 1.58, -3.2);
  const storeGlassR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.15, 4.2), matGlass);
  storeGlassR.position.set(-11.35, 1.58, 3.2);
  const dblDoorL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.9, 1.1), matGlass);
  dblDoorL.position.set(-11.35, 1.45, -0.56);
  const dblDoorR = dblDoorL.clone();
  dblDoorR.position.set(-11.35, 1.45, 0.56);
  [-3.8, -2.2, 2.2, 3.8].forEach(iz => {
    const iconDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 20), new THREE.MeshStandardMaterial({ color: 0xd4d4d8 }));
    iconDisc.rotation.z = Math.PI / 2;
    iconDisc.position.set(-11.38, 2.65, iz);
    groundFloorGroup.add(iconDisc);
  });
  groundFloorGroup.add(fasciaHeader, cjFacadeSign, facadeStar, storeGlassL, storeGlassR, dblDoorL, dblDoorR);

  // Dining Room Booths, Light-Wood Tables, White Stools & Suspended Yellow Geometric LED Frames (cj_dining_la.jpg — zero garlands!)
  [-3.3, 3.3].forEach(rowZ => {
    for (let mx = -9.4; mx <= -3.8; mx += 1.85) {
      const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.07, 1.75), matLightWood);
      tableTop.position.set(mx, 0.78, rowZ);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.76, 10), matBlackDesk);
      ped.position.set(mx, 0.38, rowZ);
      const bench1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.95, 1.75), matLightWood);
      bench1.position.set(mx - 0.68, 0.48, rowZ);
      const bench2 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.95, 1.75), new THREE.MeshStandardMaterial({ color: 0x3f3f46 }));
      bench2.position.set(mx + 0.68, 0.48, rowZ);
      groundFloorGroup.add(tableTop, ped, bench1, bench2);
    }
  });
  [[-8.2, 0], [-4.8, 0]].forEach(([fx, fz]) => {
    const frameRing = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.07, 2.4), matYellowFrame);
    frameRing.position.set(fx, 4.15, fz);
    const frameVoid = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.09, 2.2), new THREE.MeshBasicMaterial({ color: 0x0b0b0e }));
    frameVoid.position.set(fx, 4.15, fz);
    groundFloorGroup.add(frameRing);
  });

  // Ground Floor HPE Aruba Instant On AP on Dining Ceiling
  const arubaGrp = new THREE.Group();
  arubaGrp.position.set(-6.4, 4.35, 0);
  const apBody = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.07, 20), new THREE.MeshStandardMaterial({ color: 0xffffff }));
  const apLed = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
  apLed.position.y = -0.05;
  arubaGrp.add(apBody, apLed);
  [1, 2, 3].forEach(r => {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.55 * r, 0.55 * r + 0.06, 32),
      new THREE.MeshBasicMaterial({ color: 0xfec521, side: THREE.DoubleSide, transparent: true, opacity: 0.42 / r })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.08 * r;
    arubaGrp.add(ring);
    animated.wifiRings.push(ring);
  });
  tagGroup(arubaGrp, 'cj_aruba_ap');
  groundFloorGroup.add(arubaGrp);

  // =========================================================================
  // COUNTER ("ORDER HERE" + 3 PAR PixelPoint POS + 5 Digital Menu Screens) & TERRACOTTA KITCHEN (cj_counter_menus.jpg & cj_kitchen_real.jpg!)
  // =========================================================================
  const posKdsGrp = new THREE.Group();

  // Wood-Grain Counter with White Top & "ORDER HERE" Neon Header (zero tinsel!)
  const counterBase = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.02, 7.6), matCounterWood);
  counterBase.position.set(-1.5, 0.51, -0.6);
  const counterWhiteTop = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.08, 7.7), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 }));
  counterWhiteTop.position.set(-1.5, 1.06, -0.6);
  const orderHereSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.58, 3.2),
    new THREE.MeshBasicMaterial({ map: makeLabelSignTex('#18181b', '#fec521', 'ORDER HERE', 'TAKE AWAY', '#ffffff') })
  );
  orderHereSign.position.set(-1.6, 3.95, -0.6);
  posKdsGrp.add(counterBase, counterWhiteTop, orderHereSign);

  // 3 Touchscreen PAR PixelPoint POS Registers
  [-2.8, -0.6, 1.6].forEach((cz, idx) => {
    const posStand = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.36), matSteel);
    posStand.position.set(-1.5, 1.2, cz);
    const posMon = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.48, 0.62),
      new THREE.MeshBasicMaterial({ map: makeScreenTex('#14141c', '#2563eb', 'PAR PIXELPOINT POS #' + (idx + 1), ['Famous Star Combo $189', 'Western Bacon     $229', '> Send to Kitchen KDS', 'Cat6 LAN: 1000M UP']) })
    );
    posMon.position.set(-1.56, 1.48, cz);
    posMon.rotation.z = 0.2;
    posKdsGrp.add(posStand, posMon);
  });

  // 5 Flush Digital Menu Boards above Kitchen Pass-Through (exact match to cj_counter_menus.jpg!)
  [-3.0, -1.8, -0.6, 0.6, 1.8].forEach((mz, idx) => {
    const menuBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 1.15, 1.08),
      new THREE.MeshBasicMaterial({ map: makeScreenTex('#f8fafc', '#d91e2b', 'MENU #' + (idx + 1), ['★ FAMOUS STAR', '★ CARL\'S PACKS $349', '★ CHICKEN TENDERS', 'HDMI Simplex Extender']) })
    );
    menuBoard.position.set(0.25, 3.25, mz);
    posKdsGrp.add(menuBoard);
  });

  // 3 Wide Stainless-Steel Kitchen Islands + Charbroiler Hood + Dual Fryers + Hanging KDS Screens (cj_kitchen_real.jpg!)
  [-3.3, -0.4, 2.8].forEach((kz, idx) => {
    const kLen = idx === 2 ? 4.8 : 6.8;
    const kX = idx === 2 ? 3.8 : 5.2;
    const island = new THREE.Mesh(new THREE.BoxGeometry(kLen, 0.96, 1.15), matSteel);
    island.position.set(kX, 0.48, kz);
    posKdsGrp.add(island);
  });
  const hood = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.25, 1.6), matSteel);
  hood.position.set(3.4, 3.25, -3.3);
  const reachInFridge = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.35, 1.3), matSteel);
  reachInFridge.position.set(9.2, 1.18, -2.4);
  const doubleSink = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.92, 0.85), matSteel);
  doubleSink.position.set(6.2, 0.46, 4.7);
  posKdsGrp.add(hood, reachInFridge, doubleSink);

  [2.6, 5.6, 7.8].forEach((kx, idx) => {
    const kds = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 0.54, 0.06),
      new THREE.MeshBasicMaterial({ map: makeScreenTex('#071a12', '#16a34a', 'CARL\'S JR. KDS #' + (idx + 1), ['ORDER #1025 - 00:38s', '1x Famous Star', '1x Large Fries', '> PREPARING']) })
    );
    kds.position.set(kx, 2.35, -0.4);
    posKdsGrp.add(kds);
  });

  // Steren Biometric Clock near Kitchen/Stairs
  const bioClock = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.08), matBlackDesk);
  bioClock.position.set(0.35, 1.65, 3.6);
  const bioPad = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.09), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
  bioPad.position.set(0.35, 1.56, 3.62);
  posKdsGrp.add(bioClock, bioPad);

  tagGroup(posKdsGrp, 'cj_pos_kds');
  groundFloorGroup.add(posKdsGrp);

  // Wide Gray Diamond-Plate Steel Staircase + White Handrail + Corner Sensor (cj_stairs_real.jpg!)
  const stairsGrp = new THREE.Group();
  for (let s = 0; s < 8; s++) {
    const step1 = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.28, 0.42), matSiteFloor);
    step1.position.set(7.65, 0.16 + s * 0.31, 5.4 + s * 0.4);
    const step2 = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.28, 0.42), matSiteFloor);
    step2.position.set(9.45, 2.75 + s * 0.31, 8.2 - s * 0.4);
    stairsGrp.add(step1, step2);
  }
  const landing = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.24, 1.15), matSiteFloor);
  landing.position.set(8.55, 2.62, 8.65);
  const whiteRail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.95, 3.4), new THREE.MeshStandardMaterial({ color: 0xf1f5f9 }));
  whiteRail.position.set(6.8, 1.55, 6.8);
  whiteRail.rotation.x = -0.62;
  const stairSensor = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), new THREE.MeshStandardMaterial({ color: 0xf8fafc, emissive: 0xef4444, emissiveIntensity: 0.4 }));
  stairSensor.position.set(10.1, 3.65, 8.85);
  stairsGrp.add(landing, whiteRail, stairSensor);
  groundFloorGroup.add(stairsGrp);

  // =========================================================================
  // PART B — SPACIOUS UPPER FLOOR (y = 5.2 · Roomy 11.8 x 6.8 SITE Interior!)
  //   Matches cj_site_wide.jpg, cj_upstairs_lockers.jpg, cj_storage_racks.jpg & Sketch #1!
  // =========================================================================
  upperFloorGroup.position.y = 5.2;

  // Wide Upper Floor Diamond-Plate Slabs
  const ufMainSlab = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.26, 13.8), matSiteFloor);
  ufMainSlab.position.set(2.6, -0.13, 1.4);
  upperFloorGroup.add(ufMainSlab);

  // --- SPACIOUS LOCKED SITE ROOM (X: -2.2..+9.6, Z: -5.2..+1.4 -> 11.8 wide x 6.6 deep x 3.6 tall!) ---
  const siteBackWall = new THREE.Mesh(new THREE.BoxGeometry(11.8, 3.6, 0.22), matWhiteTile);
  siteBackWall.position.set(3.7, 1.8, -5.2);
  const siteLeftWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.6, 6.6), matWhiteTile);
  siteLeftWall.position.set(-2.2, 1.8, -1.9);
  const siteRightWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.6, 6.6), matWhiteTile);
  siteRightWall.position.set(9.6, 1.8, -1.9);
  // Front wall of SITE (Z = +1.4) with wide doorway at X = +5.8..+7.3
  const siteFrontWallL = new THREE.Mesh(new THREE.BoxGeometry(8.0, 3.6, 0.22), matWhiteTile);
  siteFrontWallL.position.set(1.8, 1.8, 1.4);
  const siteFrontWallR = new THREE.Mesh(new THREE.BoxGeometry(2.3, 3.6, 0.22), matWhiteTile);
  siteFrontWallR.position.set(8.45, 1.8, 1.4);
  upperFloorGroup.add(siteBackWall, siteLeftWall, siteRightWall, siteFrontWallL, siteFrontWallR);

  // Bright Overhead Square LED Ceiling Panels (open floating grid so cutaway view stays clear, yet looks authentic from inside 360°!)
  [[0.8, -2.2], [4.2, -2.2], [7.2, -2.2]].forEach(([lx, lz]) => {
    const ledPanel = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.04, 1.35), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
    ledPanel.position.set(lx, 3.55, lz);
    upperFloorGroup.add(ledPanel);
  });

  // Open Black-Framed Glass SITE Door + Blue "SITE" Sign + Red Fire Extinguisher
  const siteDoorFrame = new THREE.Group();
  siteDoorFrame.position.set(7.25, 1.35, 1.45);
  siteDoorFrame.rotation.y = -0.95;
  const doorBorder = new THREE.Mesh(new THREE.BoxGeometry(1.38, 2.7, 0.07), matRackMetal);
  const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.35, 0.09), matGlass);
  siteDoorFrame.add(doorBorder, doorGlass);
  const blueSiteSign = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.44, 0.06),
    new THREE.MeshBasicMaterial({ map: makeLabelSignTex('#1d4ed8', '#ffffff', 'SITE', '', '#ffffff') })
  );
  blueSiteSign.position.set(6.55, 3.05, 1.56);
  const extCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.58, 14), matCrimson);
  extCyl.position.set(5.35, 1.35, 1.22);
  upperFloorGroup.add(siteDoorFrame, blueSiteSign, extCyl);

  // Inside SITE Left & Front Walls: Green Wire Metro Racks + Gray Lockers (cj_site_wide.jpg!)
  const siteLeftMetro = makeMetroRack(0.85, 2.15, 2.4, true);
  siteLeftMetro.position.set(-1.55, 0, -2.2);
  const siteFrontMetro = makeMetroRack(3.2, 1.85, 0.75, true);
  siteFrontMetro.position.set(0.6, 0, 0.85);
  const siteLocker1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.95, 0.65), new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.4 }));
  siteLocker1.position.set(3.6, 0.98, 0.92);
  upperFloorGroup.add(siteLeftMetro, siteFrontMetro, siteLocker1);

  // Outside SITE Landing & Dry Storage Alley: Black 2-Column Staff Lockers + Green Metro Racks + White "BOTIQUÍN" Box (cj_upstairs_lockers.jpg & cj_storage_racks.jpg!)
  const blackStaffLockers = new THREE.Mesh(new THREE.BoxGeometry(1.65, 2.15, 0.65), matBlackDesk);
  blackStaffLockers.position.set(8.35, 1.08, 3.8);
  const landingMetro = makeMetroRack(1.55, 2.1, 0.68, true);
  landingMetro.position.set(6.55, 0, 3.8);
  const dryStorageMetro1 = makeMetroRack(3.4, 2.1, 0.75, true);
  dryStorageMetro1.position.set(-2.9, 0, 3.2);
  const botiquinBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.56, 0.18),
    new THREE.MeshBasicMaterial({ map: makeLabelSignTex('#ffffff', '#16a34a', '+', 'BOTIQUÍN', '#dc2626') })
  );
  botiquinBox.position.set(-4.65, 1.85, 2.2);
  upperFloorGroup.add(blackStaffLockers, landingMetro, dryStorageMetro1, botiquinBox);

  // =========================================================================
  // B1. WIDE SITE EXECUTIVE DESK + 2 ROLLING CHAIRS + 4 FRAMED CERTIFICATES + WALL QUOTE (cj_site_wide.jpg!)
  // =========================================================================
  const deskGrp = new THREE.Group();
  deskGrp.position.set(2.15, 0, -4.15);

  // Long Black Executive Desk with Drawer Pedestals (exact match to cj_site_wide.jpg!)
  const mainDeskTop = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.09, 1.25), matBlackDesk);
  mainDeskTop.position.set(0, 0.88, 0);
  const leftPedestal = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.86, 1.15), matBlackDesk);
  leftPedestal.position.set(-2.15, 0.43, 0);
  const rightPedestal = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.86, 1.15), matBlackDesk);
  rightPedestal.position.set(2.05, 0.43, 0);
  deskGrp.add(mainDeskTop, leftPedestal, rightPedestal);

  // 2 Black Mesh Rolling Office Chairs in front of Desk (cj_site_wide.jpg!)
  const chair1 = makeOfficeChair();
  chair1.position.set(-1.35, 0, 1.25);
  chair1.rotation.y = 0.35;
  const chair2 = makeOfficeChair();
  chair2.position.set(0.45, 0, 1.18);
  chair2.rotation.y = -0.2;
  deskGrp.add(chair1, chair2);

  // Cash Box, Router & White Phone on Left of Desk
  const cashBox = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.18, 0.42), matRackMetal);
  cashBox.position.set(-1.85, 1.02, 0.15);
  const deskPhone = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.11, 0.26), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
  deskPhone.position.set(-1.25, 0.98, -0.18);
  deskGrp.add(cashBox, deskPhone);

  // 2 Side-by-Side Admin Monitors + Keyboards/Mice
  const mon1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.58, 0.05),
    new THREE.MeshBasicMaterial({ map: makeScreenTex('#fdf2f8', '#eab308', 'SHIFT & INVENTORY LOG', ['Schedule / Branch Ops', 'Profile: Read-Only / Adm', 'Folder Quota: Unlimited', '> Live SITE Workstation']) })
  );
  mon1.position.set(-0.55, 1.32, -0.25);
  const mon2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, 0.60, 0.05),
    new THREE.MeshBasicMaterial({ map: makeScreenTex('#0c192c', '#2563eb', 'WIN 11 · SSH & RUSTDESK', ['> DNS: 8.8.8.8 (Google)', '> ssh admin@gs-sw01', '> nbtstat -n (Task 1)', '> Click for Live CLI!']) })
  );
  mon2.position.set(0.55, 1.33, -0.25);
  deskGrp.add(mon1, mon2);

  [-0.55, 0.55].forEach(kx => {
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.03, 0.2), matRackMetal);
    kb.position.set(kx, 0.94, 0.22);
    const ms = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.14), matRackMetal);
    ms.position.set(kx + 0.38, 0.94, 0.22);
    deskGrp.add(kb, ms);
  });

  // White Printer + Acteck Black PC Tower + Angled 3rd CCTV Monitor (cj_site_wide.jpg!)
  const whitePrinter = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.28, 0.44), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
  whitePrinter.position.set(1.42, 1.06, -0.12);
  const pcTower = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.62, 0.56), matRackMetal);
  pcTower.position.set(2.15, 1.24, 0.05);
  const mon3Cctv = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.60, 0.05),
    new THREE.MeshBasicMaterial({ map: makeScreenTex('#090d14', '#d91e2b', 'HIKVISION 4MP · 9-CAM LIVE', ['[CAM1 SITE] [CAM2 CNTR]', '[CAM3 KDS ] [CAM4 DRIV]', '[CAM5 DIN ] [CAM6 DOOR]', '2–3 Weeks Retention']) })
  );
  mon3Cctv.position.set(2.15, 1.88, 0.05);
  mon3Cctv.rotation.y = -0.35;
  deskGrp.add(whitePrinter, pcTower, mon3Cctv);

  // 4 Framed Certificates + Wall Vinyl Quote + Sticky Notes on White Tiled Back Wall (cj_site_wide.jpg!)
  [-1.1, -0.35, 0.4, 1.15].forEach(fx => {
    const cert = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.38, 0.03), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
    cert.position.set(fx, 2.25, -0.92);
    const border = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.42, 0.02), matRackMetal);
    border.position.set(fx, 2.25, -0.93);
    deskGrp.add(border, cert);
  });
  const wallQuote = new THREE.Mesh(
    new THREE.PlaneGeometry(1.65, 0.48),
    new THREE.MeshBasicMaterial({ map: makeLabelSignTex('#eef1f4', '', 'AMA · SUEÑA', 'LUCHA · VIVE', '#334155') })
  );
  wallQuote.position.set(0.35, 2.82, -0.92);
  [[1.1, 1.78], [1.32, 1.82], [1.18, 1.58]].forEach(([nx, ny]) => {
    const note = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.02), matYellowFrame);
    note.position.set(nx, ny, -0.92);
    deskGrp.add(note);
  });
  deskGrp.add(wallQuote);

  tagGroup(deskGrp, 'cj_desk');
  upperFloorGroup.add(deskGrp);

  // =========================================================================
  // B2. TALL 2-POST OPEN VERTICAL MDF RACK + FLOOR FAN + SAFE (cj_site_wide.jpg & Annex 1.1!)
  // =========================================================================
  const rackX = 6.85, rackZ = -3.55;
  const rackGrp = new THREE.Group();
  rackGrp.position.set(rackX, 0, rackZ);

  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.05, 0.72), matRackMetal);
  basePlate.position.y = 0.025;
  const leftPost = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.15, 0.12), matRackMetal);
  leftPost.position.set(-0.58, 1.58, 0);
  const rightPost = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.15, 0.16), matRackMetal);
  rightPost.position.set(0.62, 1.58, 0);
  rackGrp.add(basePlate, leftPost, rightPost);

  // Curved Rear Cat6 Bundles
  [-0.2, 0.2].forEach((cx, idx) => {
    const rearCableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(cx, 2.95, -0.06),
      new THREE.Vector3(cx + (idx === 0 ? -0.18 : 0.18), 2.7, -0.68),
      new THREE.Vector3(cx, 3.05, -1.45)
    ]);
    rackGrp.add(new THREE.Mesh(new THREE.TubeGeometry(rearCableCurve, 16, 0.04, 8, false), new THREE.MeshStandardMaterial({ color: 0x1d4ed8 })));
  });

  // White Circular Floor Fan + Gray Safe
  const fanHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.15, 24), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.4 }));
  fanHousing.rotation.x = Math.PI / 2 - 0.25;
  fanHousing.position.set(0.85, 0.46, 0.95);
  const fanBlades = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.17, 6), new THREE.MeshStandardMaterial({ color: 0x94a3b8, wireframe: true }));
  fanBlades.rotation.x = Math.PI / 2 - 0.25;
  fanBlades.position.set(0.85, 0.46, 0.95);
  rackGrp.add(fanHousing, fanBlades);
  animated.fan = fanBlades;

  const graySafe = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.1, 0.78), new THREE.MeshStandardMaterial({ color: 0x9ca3af, metalness: 0.5, roughness: 0.4 }));
  graySafe.position.set(1.75, 0.55, 0.05);
  rackGrp.add(graySafe);

  tagGroup(rackGrp, 'cj_rack');
  upperFloorGroup.add(rackGrp);

  // B2a. ZTE Optical Router/ONT + Telmex/Totalplay Fiber Drops
  const routerGrp = new THREE.Group();
  routerGrp.position.set(rackX, 1.42, rackZ);
  const shelfMid = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.04, 0.52), matRackMetal);
  const zteUnit = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.1, 0.34), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
  zteUnit.position.set(-0.22, 0.07, 0.05);
  const blackModem = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.09, 0.34), matRackMetal);
  blackModem.position.set(0.26, 0.065, 0.05);
  routerGrp.add(shelfMid, zteUnit, blackModem);
  for (let i = 0; i < 5; i++) {
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
    led.position.set(0.11 + i * 0.068, 0.065, 0.23);
    routerGrp.add(led);
    animated.leds.push(led);
  }
  tagGroup(routerGrp, 'cj_router');
  upperFloorGroup.add(routerGrp);

  const telmexCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(rackX - 0.26, 3.35, -5.05),
    new THREE.Vector3(rackX - 0.26, 2.35, -4.3),
    new THREE.Vector3(rackX - 0.22, 1.5, rackZ - 0.1)
  ]);
  const telmexTube = new THREE.Mesh(new THREE.TubeGeometry(telmexCurve, 20, 0.03, 8, false), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.6 }));
  upperFloorGroup.add(telmexTube);
  animated.telmexTube = telmexTube;

  const totalplayCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(rackX + 0.26, 3.35, -5.05),
    new THREE.Vector3(rackX + 0.26, 2.35, -4.3),
    new THREE.Vector3(rackX + 0.26, 1.5, rackZ - 0.1)
  ]);
  const totalplayTube = new THREE.Mesh(new THREE.TubeGeometry(totalplayCurve, 20, 0.028, 8, false), new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x6b21a8, emissiveIntensity: 0.25 }));
  upperFloorGroup.add(totalplayTube);
  animated.totalplayTube = totalplayTube;

  // B2b. Top of Rack: 4 Black Horizontal Cable Managers + 48p Patch Panel + 48p Grandstream PoE Switch (cj_site_wide.jpg!)
  const swPatchGrp = new THREE.Group();
  swPatchGrp.position.set(rackX, 2.68, rackZ);
  [0.34, 0.04, -0.26, -0.44].forEach(cy => {
    const mgr = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.13, 0.22), matRackMetal);
    mgr.position.set(0, cy, 0.1);
    swPatchGrp.add(mgr);
  });
  const patch48 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.14, 0.18), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  patch48.position.set(0, 0.19, 0.05);
  const gsSwitch48 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.14, 0.44), new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7 }));
  gsSwitch48.position.set(0, -0.11, 0);
  swPatchGrp.add(patch48, gsSwitch48);

  for (let col = 0; col < 16; col++) {
    const px = -0.46 + col * 0.061;
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.026, 0.024), new THREE.MeshBasicMaterial({ color: col % 3 === 0 ? 0xfec521 : 0x22c55e }));
    led.position.set(px, -0.11, 0.23);
    swPatchGrp.add(led);
    animated.leds.push(led);

    const cordCrv = new THREE.CatmullRomCurve3([
      new THREE.Vector3(px, 0.19, 0.15),
      new THREE.Vector3(px, 0.04, 0.28),
      new THREE.Vector3(px, -0.1, 0.22)
    ]);
    swPatchGrp.add(new THREE.Mesh(new THREE.TubeGeometry(cordCrv, 6, 0.009, 5, false), new THREE.MeshStandardMaterial({ color: 0x2563eb })));
  }
  tagGroup(swPatchGrp, 'cj_switch_patch');
  upperFloorGroup.add(swPatchGrp);

  // B2c. 5 Vertical Server Units with Blue LEDs + Hikvision NVR + Epcom & AX Hybrid Pro Boxes
  const srvGrp = new THREE.Group();
  srvGrp.position.set(rackX, 1.98, rackZ);
  const srvShelf = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.05, 0.52), matRackMetal);
  srvShelf.position.y = -0.2;
  srvGrp.add(srvShelf);
  for (let s = 0; s < 5; s++) {
    const sx = -0.42 + s * 0.21;
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.38, 0.44), matRackMetal);
    tower.position.set(sx, 0.02, 0);
    const blueLed = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    blueLed.position.set(sx, -0.08, 0.24);
    srvGrp.add(tower, blueLed);
    animated.leds.push(blueLed);
  }
  const dvrUnit = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.11, 0.44), matRackMetal);
  dvrUnit.position.set(0, -0.96, 0);
  const blueKeyBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.15), new THREE.MeshStandardMaterial({ color: 0x1d4ed8 }));
  blueKeyBox.position.set(-0.26, -1.35, 0.2);
  const whiteHikBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.17), new THREE.MeshStandardMaterial({ color: 0xf1f5f9 }));
  whiteHikBox.position.set(0.24, -1.35, 0.2);
  srvGrp.add(dvrUnit, blueKeyBox, whiteHikBox);

  tagGroup(srvGrp, 'cj_servers');
  upperFloorGroup.add(srvGrp);

  // =========================================================================
  // B3. RACK BASE UPS + SPACIOUS ELECTRICAL ROOM ("Tierra Física" + "Regulador" + Figura Estrella ⭐)
  // =========================================================================
  const upsElecGrp = new THREE.Group();
  const baseUps = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.3, 0.54), matRackMetal);
  baseUps.position.set(rackX, 0.2, rackZ);
  const upsBlueLcd = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.02), new THREE.MeshBasicMaterial({ color: 0x3b82f6 }));
  upsBlueLcd.position.set(rackX + 0.16, 0.2, rackZ + 0.28);
  upsElecGrp.add(baseUps, upsBlueLcd);

  const orangeOutlet = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, 0.05), new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xc2410c, emissiveIntensity: 0.35 }));
  orangeOutlet.position.set(8.2, 0.85, -5.05);
  const whiteFaceplate = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.05), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
  whiteFaceplate.position.set(8.2, 1.32, -5.05);
  upsElecGrp.add(orangeOutlet, whiteFaceplate);

  // Separate Electrical Room across the hall (X: -2.2..+2.2, Z: +3.6..+8.0)
  const elecWallBack = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.3, 0.2), matWhiteTile);
  elecWallBack.position.set(0.0, 1.65, 8.0);
  const elecWallLeft = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.3, 4.4), matWhiteTile);
  elecWallLeft.position.set(-2.2, 1.65, 5.8);
  const elecWallRight = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.3, 4.4), matWhiteTile);
  elecWallRight.position.set(2.2, 1.65, 5.8);
  upperFloorGroup.add(elecWallBack, elecWallLeft, elecWallRight);

  const warnElecSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.78, 0.05),
    new THREE.MeshBasicMaterial({ map: makeLabelSignTex('#eab308', '#111111', '⚡ RIESGO', 'ELÉCTRICO', '#111111') })
  );
  warnElecSign.position.set(-0.6, 2.85, 3.6);
  const evacSign = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.52, 0.05),
    new THREE.MeshBasicMaterial({ map: makeLabelSignTex('#15803d', '#ffffff', 'EVACUACIÓN', '← RUTA SEGURA', '#ffffff') })
  );
  evacSign.position.set(0.85, 2.88, 3.6);
  upsElecGrp.add(warnElecSign, evacSign);

  [4.5, 5.8, 7.1].forEach(pz => {
    const breakerBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.45, 0.82), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6 }));
    breakerBox.position.set(1.95, 1.55, pz);
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.15, 8), matSteel);
    pipe.position.set(1.95, 2.75, pz);
    upsElecGrp.add(breakerBox, pipe);
  });

  const amcrReg = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.92, 0.62), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.55 }));
  amcrReg.position.set(-1.35, 0.48, 7.2);
  upsElecGrp.add(amcrReg);

  // Iconic Yellow "Figura Estrella" ⭐ + Shelf between Electrical Room & Stairs
  const starShelf = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.15, 0.85), matBlackDesk);
  starShelf.position.set(3.4, 0.58, 7.35);
  const bigYellowStar = makeStarShapeMesh(0.85, 0.2, 0xfec521);
  bigYellowStar.position.set(5.1, 1.25, 7.45);
  upperFloorGroup.add(starShelf, bigYellowStar);

  tagGroup(upsElecGrp, 'cj_ups_power');
  upperFloorGroup.add(upsElecGrp);

  // B4. HIKVISION CAMERAS & CEILING DETECTOR
  const hikGrp = new THREE.Group();
  const camInside = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 14), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
  camInside.position.set(-1.92, 3.15, 1.12);
  const camDoor = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.22, 14), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
  camDoor.position.set(7.75, 3.15, 1.65);
  const smokeDet = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.1, 16), new THREE.MeshStandardMaterial({ color: 0xffffff }));
  smokeDet.position.set(3.8, 3.45, -1.8);
  const alarmLed = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), new THREE.MeshBasicMaterial({ color: 0xd91e2b }));
  alarmLed.position.set(3.8, 3.36, -1.8);
  animated.alarmLight = alarmLed;
  hikGrp.add(camInside, camDoor, smokeDet, alarmLed);

  tagGroup(hikGrp, 'cj_hikvision');
  upperFloorGroup.add(hikGrp);

  // =========================================================================
  // C. CAT6 STRUCTURED CABLING TRUNKS FOR LIVE 3D OSI PACKET SIMULATION
  // =========================================================================
  const posToSwitchCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.5, 1.48, -0.6),
    new THREE.Vector3(-1.5, 4.3, -4.8),
    new THREE.Vector3(rackX, 5.4, -4.8),
    new THREE.Vector3(rackX, 7.75, rackZ)
  ]);
  const switchToKdsCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(rackX, 7.65, rackZ),
    new THREE.Vector3(rackX, 7.15, rackZ),
    new THREE.Vector3(rackX, 7.65, rackZ),
    new THREE.Vector3(5.2, 4.9, -4.2),
    new THREE.Vector3(2.6, 2.35, -0.4)
  ]);
  [posToSwitchCurve, switchToKdsCurve].forEach(crv => {
    root.add(new THREE.Mesh(new THREE.TubeGeometry(crv, 36, 0.028, 6, false), new THREE.MeshStandardMaterial({ color: 0x2563eb, transparent: true, opacity: 0.55 })));
  });
  animated.orderPaths = [posToSwitchCurve, switchToKdsCurve];

  return {
    root,
    interactables,
    animated,
    floors: [
      { id: 'all', en: 'All Floors', es: 'Todos los Pisos', apply: () => { groundFloorGroup.visible = true; upperFloorGroup.visible = true; }, cam: { pos: [-14.5, 13.5, 19.5], target: [1.2, 4.2, 0.8] } },
      { id: 'gf',  en: 'Ground Floor (Restaurant)', es: 'Planta Baja (Restaurante)', apply: () => { groundFloorGroup.visible = true; upperFloorGroup.visible = false; }, cam: { pos: [-16.5, 9.5, 12.5], target: [-0.2, 1.8, 0.4] } },
      { id: 'uf',  en: 'Upper Floor (SITE & Elec.)', es: 'Planta Alta (SITE y Elec.)', apply: () => { groundFloorGroup.visible = true; upperFloorGroup.visible = true; }, cam: { pos: [3.5, 15.5, 13.5], target: [3.2, 6.6, 0.8] } }
    ],
    defaultCam: { pos: [-14.5, 13.5, 19.5], target: [1.2, 4.2, 0.8] },
    // Spacious center-of-room 360° viewpoint standing right inside the wide SITE room!
    nsqkRoomCam: { pos: [3.8, 7.05, -0.8], target: [3.8, 6.85, -3.5] }
  };
};
