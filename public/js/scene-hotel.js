// Realistic 1:1 6-Level Architectural Cutaway 3D Scene: Hotel Elizabeth — Ciudad Deportiva
// Built directly from Team #11's 6 floorplans + 23 Real On-Site Photographs (Exterior Facade, Lobby, Reception, 4-Story Atrium, La Fuente Restaurant, La Cava de Zoe Bar, Elevator & Underground Parking)
window.BuildHotelScene = function (THREE) {
  const root = new THREE.Group();

  // 6 Switchable Architectural Floor Layers + Floating Cloud Layer
  const lvlParking = new THREE.Group(); // Level -1 (y = -2.3)
  const lvlLobby   = new THREE.Group(); // Level  0 (y =  0.0)
  const lvlFloor1  = new THREE.Group(); // Level  1 (y =  2.4)
  const lvlFloor2  = new THREE.Group(); // Level  2 (y =  4.6)
  const lvlFloor3  = new THREE.Group(); // Level  3 (y =  6.8)
  const lvlRoof    = new THREE.Group(); // Level  4 (y =  9.0)
  const lvlCloud   = new THREE.Group(); // Cloud SaaS Layer (y = 11.7)

  lvlParking.position.y = -2.3;
  lvlLobby.position.y   = 0.0;
  lvlFloor1.position.y  = 2.4;
  lvlFloor2.position.y  = 4.6;
  lvlFloor3.position.y  = 6.8;
  lvlRoof.position.y    = 9.0;
  lvlCloud.position.y   = 11.7;

  root.add(lvlParking, lvlLobby, lvlFloor1, lvlFloor2, lvlFloor3, lvlRoof, lvlCloud);

  const interactables = [];
  const animated = {
    leds: [],
    wifiRings: [],
    fan: null,
    alarmLight: null,
    weakSignalBeacon: null,
    orderPaths: []
  };

  // =========================================================================
  // PROCEDURAL REAL-PHOTO TEXTURES (100% Offline CanvasTextures)
  // =========================================================================
  function makePalladianaTex() {
    // Gray irregular stone / palladiana terrazzo floor seen in Lobby, La Fuente & La Cava de Zoe photos
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#9ca3af';
    g.fillRect(0, 0, 256, 256);
    const shades = ['#6b7280', '#7c8594', '#cbd5e1', '#525b68', '#aeb6c2'];
    for (let i = 0; i < 65; i++) {
      const x = (i * 43) % 240;
      const y = (i * 71) % 240;
      g.fillStyle = shades[i % shades.length];
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + 22, y + 5);
      g.lineTo(x + 28, y + 24);
      g.lineTo(x + 7, y + 29);
      g.closePath();
      g.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(7, 7);
    return t;
  }

  function makeParkingColTex() {
    // White concrete column with two yellow-orange & black safety stripes (he_parking_bay.jpg)
    const c = document.createElement('canvas');
    c.width = 64; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#e5e7eb'; g.fillRect(0, 0, 64, 256);
    g.fillStyle = '#d97706'; g.fillRect(0, 118, 64, 24);
    g.fillStyle = '#111827'; g.fillRect(0, 148, 64, 12);
    g.fillStyle = '#d97706'; g.fillRect(0, 160, 64, 22);
    return new THREE.CanvasTexture(c);
  }

  function makeWoodSlatsTex() {
    // Dark vertical wood slatted lobby wall (he_lobby_tree.jpg)
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#1e100a'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = '#4a2515';
    for (let x = 2; x < 128; x += 8) g.fillRect(x, 0, 4, 128);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(4, 2);
    return t;
  }

  function makeCardTex(bg, headerBg, title, lines, headerFg) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 160;
    const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, 256, 160);
    g.fillStyle = headerBg; g.fillRect(0, 0, 256, 28);
    g.fillStyle = headerFg || '#111111'; g.font = 'bold 12px Arial, sans-serif';
    g.fillText(title, 8, 19);
    g.font = '11px Consolas, monospace';
    lines.forEach((ln, i) => {
      g.fillStyle = ln.startsWith('!') ? '#fca5a5' : '#f2ebdd';
      g.fillText(ln, 8, 48 + i * 19);
    });
    return new THREE.CanvasTexture(c);
  }

  function makeBannerSign(text, subText, bg, fg, borderClr, w, h) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 96;
    const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, 256, 96);
    if (borderClr) {
      g.strokeStyle = borderClr; g.lineWidth = 4; g.strokeRect(3, 3, 250, 90);
    }
    g.fillStyle = fg; g.textAlign = 'center';
    g.font = 'bold 22px Georgia, serif';
    g.fillText(text, 128, subText ? 44 : 56);
    if (subText) {
      g.font = 'bold 13px Arial, sans-serif';
      g.fillText(subText, 128, 72);
    }
    return new THREE.Mesh(
      new THREE.PlaneGeometry(w || 1.8, h || 0.52),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), side: THREE.DoubleSide })
    );
  }

  function makeZoneLabel(text, bg, fg) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 64;
    const g = c.getContext('2d');
    g.fillStyle = bg || 'rgba(24,52,81,0.92)'; g.fillRect(0, 0, 256, 64);
    g.strokeStyle = '#b89555'; g.lineWidth = 4; g.strokeRect(2, 2, 252, 60);
    g.fillStyle = fg || '#f2ebdd'; g.textAlign = 'center'; g.font = 'bold 19px Arial, sans-serif';
    g.fillText(text, 128, 40);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 0.38), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), side: THREE.DoubleSide }));
    mesh.rotation.x = -Math.PI / 3;
    return mesh;
  }

  function tagGroup(grp, hotspotId) {
    grp.userData.hotspotId = hotspotId;
    grp.traverse(ch => { if (ch.isMesh) ch.userData.hotspotId = hotspotId; });
    interactables.push(grp);
    return grp;
  }

  // Authentic Materials matched to the 23 Hotel Elizabeth photos
  const matConcrete    = new THREE.MeshStandardMaterial({ color: 0x333b48, roughness: 0.85 });
  const matPalladiana  = new THREE.MeshStandardMaterial({ map: makePalladianaTex(), roughness: 0.32, metalness: 0.08 });
  const matAtriumTile  = new THREE.MeshStandardMaterial({ color: 0xede6d6, roughness: 0.25 });
  const matWallCream   = new THREE.MeshStandardMaterial({ color: 0xeee5ce, roughness: 0.65 });
  const matWallYellow  = new THREE.MeshStandardMaterial({ color: 0xf3df8d, roughness: 0.58 });
  const matRoyalBlue   = new THREE.MeshStandardMaterial({ color: 0x163a7a, roughness: 0.48 });
  const matMahogany    = new THREE.MeshStandardMaterial({ color: 0x5c2612, roughness: 0.36 });
  const matWoodSlats   = new THREE.MeshStandardMaterial({ map: makeWoodSlatsTex(), roughness: 0.5 });
  const matRedCloth    = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.7 });
  const matOrangeCloth = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.65 });
  const matParkCol     = new THREE.MeshStandardMaterial({ map: makeParkingColTex(), roughness: 0.7 });
  const matGlassBlue   = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.32, roughness: 0.12 });
  const matWhiteSteel  = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.4, metalness: 0.35 });

  // =========================================================================
  // HELPER: U-SHAPED UPPER FLOORS AROUND 4-STORY CENTRAL ATRIUM
  // Matches Sketches 3/7–5/7 + Photos he_atrium_up.jpg & he_upper_corridor.jpg!
  // =========================================================================
  function buildCourtyardUFloor(parentGrp, floorTitle) {
    // U-shaped floor slabs surrounding the central atrium opening (X: -2.0..+1.8, Z: -2.1..+1.9)
    const leftWing  = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.18, 8.6), matWallCream);
    leftWing.position.set(-3.3, 0, 0);
    const rightWing = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.18, 8.6), matWallCream);
    rightWing.position.set(3.2, 0, 0);
    const northWing = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.18, 2.2), matWallCream);
    northWing.position.set(-0.1, 0, -3.2);
    const southWalk = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.18, 2.4), matAtriumTile);
    southWalk.position.set(-0.1, 0, 3.1);
    parentGrp.add(leftWing, rightWing, northWing, southWalk);

    // Front White Facade Ledge with 4 dark-framed square windows & warm downlights (he_facade_front.jpg!)
    const frontLedge = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.14, 0.28), matWhiteSteel);
    frontLedge.position.set(0, 0.08, 4.35);
    parentGrp.add(frontLedge);
    [-3.3, -1.2, 0.9, 3.2].forEach(wx => {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.68, 0.08), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2 }));
      win.position.set(wx, 0.85, 4.28);
      const downLight = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef3c7 }));
      downLight.position.set(wx, 1.32, 4.32);
      parentGrp.add(win, downLight);
    });

    // White Wrought-Iron Atrium Balustrade + Reddish-Mahogany Handrail (exact match to he_atrium_up.jpg & he_upper_corridor.jpg!)
    const railHandLeft  = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 4.0), matMahogany);
    railHandLeft.position.set(-2.02, 0.92, -0.1);
    const railHandRight = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 4.0), matMahogany);
    railHandRight.position.set(1.82, 0.92, -0.1);
    const railHandNorth = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.06, 0.07), matMahogany);
    railHandNorth.position.set(-0.1, 0.92, -2.1);
    const railHandSouth = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.06, 0.07), matMahogany);
    railHandSouth.position.set(-0.1, 0.92, 1.9);
    parentGrp.add(railHandLeft, railHandRight, railHandNorth, railHandSouth);

    // White vertical iron balusters around the atrium void
    for (let z = -1.95; z <= 1.8; z += 0.35) {
      const bL = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.85, 6), matWhiteSteel);
      bL.position.set(-2.02, 0.48, z);
      const bR = bL.clone();
      bR.position.set(1.82, 0.48, z);
      parentGrp.add(bL, bR);
    }
    for (let x = -1.85; x <= 1.7; x += 0.35) {
      const bN = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.85, 6), matWhiteSteel);
      bN.position.set(x, 0.48, -2.1);
      const bS = bN.clone();
      bS.position.set(x, 0.48, 1.9);
      parentGrp.add(bN, bS);
    }

    // Cream Structural Pillars with Red Fire Extinguishers (seen on every floor in he_atrium_up.jpg & he_upper_corridor.jpg!)
    [[-2.08, -0.8], [-2.08, 1.1], [1.88, -0.8], [1.88, 1.1]].forEach(([px, pz], idx) => {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.95, 0.26), matWallYellow);
      pil.position.set(px, 1.0, pz);
      parentGrp.add(pil);
      if (idx % 2 === 1) {
        const ext = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.32, 10), new THREE.MeshStandardMaterial({ color: 0xd91e2b }));
        ext.position.set(px + (px < 0 ? 0.16 : -0.16), 0.95, pz);
        parentGrp.add(ext);
      }
    });

    // Illuminated Gold-Framed Painting on North Atrium Corridor + Garland (he_atrium_up.jpg!)
    const artFrame = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.45, 0.05), new THREE.MeshBasicMaterial({ color: 0xfde68a }));
    artFrame.position.set(-0.1, 1.15, -2.55);
    parentGrp.add(artFrame);

    // Low cutaway room dividers + dark wood guestroom doors + rear exterior AC mini-splits (he_rear_parking.jpg!)
    for (let z = -3.0; z <= 1.8; z += 1.6) {
      const divL = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.92, 0.09), matWallCream);
      divL.position.set(-3.55, 0.55, z);
      const divR = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.92, 0.09), matWallCream);
      divR.position.set(3.55, 0.55, z);
      const doorL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.95, 0.46), matMahogany);
      doorL.position.set(-2.62, 0.56, z + 0.65);
      const doorR = doorL.clone();
      doorR.position.set(2.62, 0.56, z + 0.65);
      parentGrp.add(divL, divR, doorL, doorR);
    }
    [-2.4, 0.4, 2.6].forEach(ax => {
      const ac = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.32, 0.22), matWhiteSteel);
      ac.position.set(ax, 0.55, -4.42);
      parentGrp.add(ac);
    });

    // Elevator shaft ("Elevador" bottom-left in brown tile), "Agua" bottom-center, "Escaleras" at south edge of atrium
    const elevShaft = new THREE.Mesh(new THREE.BoxGeometry(0.98, 1.9, 0.92), new THREE.MeshStandardMaterial({ color: 0x3b1d11 }));
    elevShaft.position.set(-2.45, 0.98, 3.55);
    const elevSteel = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.45, 0.04), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.7, roughness: 0.25 }));
    elevSteel.position.set(-2.45, 0.82, 3.07);
    const aguaStation = new THREE.Mesh(new THREE.BoxGeometry(0.58, 1.05, 0.5), new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
    aguaStation.position.set(-0.35, 0.58, 3.75);
    const stairsBox = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 0.7), new THREE.MeshStandardMaterial({ color: 0x64748b }));
    stairsBox.position.set(0.35, 0.52, 1.95);
    parentGrp.add(elevShaft, elevSteel, aguaStation, stairsBox);

    const lbl = makeZoneLabel(floorTitle, '#183451', '#f2ebdd');
    lbl.position.set(-0.1, 1.48, -3.45);
    parentGrp.add(lbl);
  }

  // =========================================================================
  // LEVEL -1: UNDERGROUND PARKING BASEMENT (he_parking_bay.jpg, he_parking_tank.jpg, he_rear_parking.jpg + Sketch 7/7!)
  // =========================================================================
  const parkGrp = new THREE.Group();
  const parkSlab = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.22, 8.8), matConcrete);
  parkGrp.add(parkSlab);

  // Vehicular "Rampa" at North-Left (Sketch 7/7)
  const ramp = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.18, 1.45), new THREE.MeshStandardMaterial({ color: 0x4b5563 }));
  ramp.position.set(-1.6, 0.62, -3.1);
  ramp.rotation.z = -0.22;
  parkGrp.add(ramp);

  // 6 Square White Concrete Columns with Yellow-Orange & Black Safety Stripes + Linear White LED Ceiling Tubes (he_parking_bay.jpg!)
  [[-1.8, -1.2], [0.6, -1.2], [2.8, -1.2], [-1.8, 1.4], [0.6, 1.4], [2.8, 1.4]].forEach(([cx, cz]) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.38, 2.05, 0.38), matParkCol);
    col.position.set(cx, 1.12, cz);
    const ledTube = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.04, 0.09), new THREE.MeshBasicMaterial({ color: 0xf0f9ff }));
    ledTube.position.set(cx - 0.5, 2.08, cz);
    parkGrp.add(col, ledTube);
  });

  // Bright Blue Accessible Handicap Bay + White Zebra Crosswalk Stripes (he_parking_bay.jpg!)
  const blueBay = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.02, 1.45), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 }));
  blueBay.position.set(-0.75, 0.12, 0.4);
  parkGrp.add(blueBay);
  for (let s = 0; s < 5; s++) {
    const zStripe = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.022, 0.13), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
    zStripe.position.set(-1.95, 0.122, -0.15 + s * 0.28);
    parkGrp.add(zStripe);
  }

  // White Cylindrical Stationary Gas Tank + Yellow Tubular Steel Guardrail + "Calderas, agua y mantenimiento" (he_parking_tank.jpg!)
  const gasTank = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 1.45, 18), matWhiteSteel);
  gasTank.rotation.x = Math.PI / 2;
  gasTank.position.set(-2.95, 0.46, 0.55);
  const tankCap1 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 14), matWhiteSteel);
  tankCap1.position.set(-2.95, 0.46, -0.17);
  const tankCap2 = tankCap1.clone();
  tankCap2.position.set(-2.95, 0.46, 1.27);
  // Yellow protective guardrail around gas tank
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.4 });
  const railTop1 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1.85), yellowMat);
  railTop1.position.set(-2.35, 0.78, 0.55);
  const railTop2 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 0.06), yellowMat);
  railTop2.position.set(-2.8, 0.78, -0.35);
  const railTop3 = railTop2.clone();
  railTop3.position.set(-2.8, 0.78, 1.45);
  parkGrp.add(gasTank, tankCap1, tankCap2, railTop1, railTop2, railTop3);

  const boilerRoom = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.35, 1.85), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  boilerRoom.position.set(-3.35, 0.78, 2.75);
  const boilerLbl = makeZoneLabel('CALDERAS Y TANQUE GAS', '#1e293b', '#facc15');
  boilerLbl.position.set(-3.1, 1.62, 2.5);
  parkGrp.add(boilerRoom, boilerLbl);

  // Yellow Parking Stall Lines + Silver & White Pickup Trucks (he_parking_bay.jpg & he_rear_parking.jpg!)
  for (let i = 0; i < 4; i++) {
    const lineR = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.02, 0.05), new THREE.MeshBasicMaterial({ color: 0xeab308 }));
    lineR.position.set(3.55, 0.12, -1.6 + i * 1.18);
    parkGrp.add(lineR);
  }
  function makePickupTruck(clr, x, z) {
    const t = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.42, 0.76), new THREE.MeshStandardMaterial({ color: clr, metalness: 0.55, roughness: 0.3 }));
    body.position.y = 0.32;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.34, 0.7), new THREE.MeshStandardMaterial({ color: clr, metalness: 0.5, roughness: 0.3 }));
    cab.position.set(-0.15, 0.65, 0);
    t.add(body, cab);
    t.position.set(x, 0.08, z);
    return t;
  }
  parkGrp.add(makePickupTruck(0x94a3b8, 3.55, -1.0), makePickupTruck(0xf8fafc, 3.55, 0.2));

  tagGroup(parkGrp, 'he_parking_facade');
  lvlParking.add(parkGrp);

  // =========================================================================
  // LEVEL 0: GROUND FLOOR — FRONT FACADE, LOBBY, RECEPTION, ATRIUM, LA FUENTE RESTAURANT & LA CAVA DE ZOE BAR!
  // =========================================================================
  const gfSlab = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.22, 8.8), matPalladiana);
  lvlLobby.add(gfSlab);

  // Extra slabs for "hab 401" (left, X = -5.45, Z = +0.8) and North "Cocina" (top-right, X = +1.9, Z = -5.4)
  const hab401Slab = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.22, 1.8), matWallCream);
  hab401Slab.position.set(-5.45, 0, 0.8);
  const hab401Room = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.15, 1.65), new THREE.MeshStandardMaterial({ color: 0xd6cfc2 }));
  hab401Room.position.set(-5.45, 0.68, 0.8);
  const hab401Lbl = makeZoneLabel('HAB. 401', '#183451', '#f2ebdd');
  hab401Lbl.position.set(-5.45, 1.4, 0.8);
  lvlLobby.add(hab401Slab, hab401Room, hab401Lbl);

  const cocinaSlab = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.22, 2.4), matConcrete);
  cocinaSlab.position.set(1.9, 0, -5.4);
  lvlLobby.add(cocinaSlab);

  // --- FRONT EXTERIOR NIGHT FACADE STRIP (he_facade_front.jpg & he_bar_front.jpg!) ---
  const facadeGrp = new THREE.Group();
  const signSalon  = makeBannerSign('Salón Estefanía', 'EVENTOS', '#cbd5e1', '#1e293b', '#94a3b8', 1.85, 0.46);
  signSalon.position.set(-3.4, 1.88, 4.42);
  const signHotel  = makeBannerSign('HOTEL ELIZABETH', 'CIUDAD DEPORTIVA', '#e2e8f0', '#0f172a', '#b89555', 1.95, 0.5);
  signHotel.position.set(-1.1, 1.88, 4.42);
  const signFuente = makeBannerSign('La Fuente', 'RESTAURANT', '#d6c7b2', '#29170b', '#b89555', 1.65, 0.48);
  signFuente.position.set(1.35, 1.88, 4.42);
  const signCava   = makeBannerSign('La Cava de Zoe', 'CAFÉ & BAR', '#e7d8c3', '#3b1d0e', '#f59e0b', 1.85, 0.48);
  signCava.position.set(3.35, 1.88, 4.42);
  facadeGrp.add(signSalon, signHotel, signFuente, signCava);

  // Warm Café String Bulbs + Green Front Hedge outside La Fuente & La Cava de Zoe (he_bar_front.jpg!)
  for (let bx = 0.6; bx <= 4.3; bx += 0.38) {
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
    bulb.position.set(bx, 1.58 + Math.sin(bx * 2.2) * 0.05, 4.55);
    facadeGrp.add(bulb);
  }
  const frontHedge = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.45, 0.32), new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.9 }));
  frontHedge.position.set(2.45, 0.32, 4.65);
  // Blue Sedan parked in front of Hotel Entrance + Palm Tree & Tall Yellow Streetlamp (he_facade_front.jpg!)
  const blueSedan = makePickupTruck(0x1d4ed8, -0.35, 5.15);
  blueSedan.rotation.y = Math.PI / 2;
  blueSedan.scale.set(0.85, 0.85, 0.85);
  const palmTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 3.6, 10), new THREE.MeshStandardMaterial({ color: 0x5c4033 }));
  palmTrunk.position.set(1.95, 1.9, 5.15);
  const palmCrown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85), new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.85 }));
  palmCrown.scale.set(1.3, 0.55, 1.3);
  palmCrown.position.set(1.95, 3.85, 5.15);
  const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 5.6, 8), yellowMat);
  lampPole.position.set(-2.3, 2.9, 5.2);
  const lampHead = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), new THREE.MeshBasicMaterial({ color: 0xfef9c3 }));
  lampHead.position.set(-2.3, 5.75, 5.0);
  facadeGrp.add(frontHedge, blueSedan, palmTrunk, palmCrown, lampPole, lampHead);
  tagGroup(facadeGrp, 'he_parking_facade');
  lvlLobby.add(facadeGrp);

  // --- CENTRAL INDOOR ATRIUM LOUNGE ("Terraza planta baja" in he_atrium_up.jpg!) ---
  const atriumTile = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.04, 3.6), matAtriumTile);
  atriumTile.position.set(-0.1, 0.13, -0.2);
  // White leather lounge armchairs + square white coffee table + colorful vertical painting on left wall + blue glass divider on right!
  const whiteLeather = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
  [[-1.1, 0.4], [0.85, 0.4], [-0.1, -1.1]].forEach(([lx, lz]) => {
    const chair = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.52, 0.62), whiteLeather);
    chair.position.set(lx, 0.38, lz);
    lvlLobby.add(chair);
  });
  const whiteCoffeeTbl = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.32, 0.68), whiteLeather);
  whiteCoffeeTbl.position.set(-0.1, 0.28, -0.2);
  const atriumPainting = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.15, 0.85), new THREE.MeshStandardMaterial({ color: 0xb45309, emissive: 0x0e7490, emissiveIntensity: 0.35 }));
  atriumPainting.position.set(-1.98, 1.25, 0.2);
  const restaurantGlassWall = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.85, 3.5), matGlassBlue);
  restaurantGlassWall.position.set(1.82, 1.05, -0.2);
  const terraceLbl = makeZoneLabel('ATRIO / TERRAZA P.B.', '#183451', '#fef08a');
  terraceLbl.position.set(-0.1, 0.68, -0.2);
  lvlLobby.add(atriumTile, whiteCoffeeTbl, atriumPainting, restaurantGlassWall, terraceLbl);

  // Left "Salón de eventos Estefanía"
  const salonZone = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.95, 3.4), new THREE.MeshStandardMaterial({ color: 0xd6cfc2 }));
  salonZone.position.set(-3.35, 0.58, -0.8);
  const salonLbl = makeZoneLabel('SALÓN ESTEFANÍA', '#183451', '#f2ebdd');
  salonLbl.position.set(-3.35, 1.22, -0.8);
  lvlLobby.add(salonZone, salonLbl);

  // --- RIGHT WING: "LA FUENTE" RESTAURANT (he_comedor_red.jpg) + "LA CAVA DE ZOE" BAR (he_bar_interior.jpg)! ---
  const diningBarGrp = new THREE.Group();
  // Royal-blue right wall of La Fuente Restaurant (he_comedor_red.jpg!)
  const blueRestWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.95, 4.4), matRoyalBlue);
  blueRestWall.position.set(4.55, 1.08, -1.5);
  // 2 Square Dark-Wood Structural Columns with Glowing White Sconces (he_comedor_red.jpg!)
  [[3.1, -1.2], [3.1, -2.8]].forEach(([cx, cz]) => {
    const dCol = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.95, 0.36), new THREE.MeshStandardMaterial({ color: 0x1c100b }));
    dCol.position.set(cx, 1.08, cz);
    const sconce = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 0.12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    sconce.position.set(cx - 0.2, 1.55, cz);
    diningBarGrp.add(dCol, sconce);
  });
  // Dining Tables with Red Tablecloths & Orange Diamond Runners (he_comedor_red.jpg!)
  [[2.45, -0.9], [3.85, -0.9], [2.45, -2.35], [3.85, -2.35]].forEach(([tx, tz]) => {
    const tbl = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.52, 0.86), matRedCloth);
    tbl.position.set(tx, 0.37, tz);
    const overlay = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.02, 0.58), matOrangeCloth);
    overlay.rotation.y = Math.PI / 4;
    overlay.position.set(tx, 0.64, tz);
    diningBarGrp.add(tbl, overlay);
  });
  // Stainless-Steel Buffet Line in front of Kitchen Pass-Through (he_comedor_red.jpg!)
  const buffetLine = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.78, 0.52), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.7, roughness: 0.25 }));
  buffetLine.position.set(2.85, 0.5, -3.75);

  // Front-Right Corner: "La Cava de Zoe · Café & Bar" (he_bar_interior.jpg!)
  const barCounter = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.88, 0.48), matMahogany);
  barCounter.position.set(3.45, 0.55, 1.35);
  const bottleRack = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.95, 0.18), new THREE.MeshStandardMaterial({ color: 0x451a03, emissive: 0xd97706, emissiveIntensity: 0.35 }));
  bottleRack.position.set(3.45, 1.25, 0.92);
  const yellowCove = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.06, 8, 20, Math.PI), matWallYellow);
  yellowCove.rotation.x = Math.PI / 2;
  yellowCove.position.set(3.45, 1.95, 1.9);
  const barTv = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.72), new THREE.MeshBasicMaterial({ color: 0x2563eb }));
  barTv.position.set(4.46, 1.48, 2.35);
  [[2.85, 2.5], [3.75, 2.85]].forEach(([mx, mz]) => {
    const cafeTbl = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.52, 16), new THREE.MeshStandardMaterial({ color: 0xbca37f }));
    cafeTbl.position.set(mx, 0.37, mz);
    diningBarGrp.add(cafeTbl);
  });
  const comedorLbl = makeZoneLabel('LA FUENTE / CAVA ZOE (164)', '#183451', '#fef08a');
  comedorLbl.position.set(3.25, 1.28, -1.65);
  diningBarGrp.add(blueRestWall, buffetLine, barCounter, bottleRack, yellowCove, barTv, comedorLbl);

  // --- LOBBY DETAILS (he_lobby_tree.jpg, he_elev_table.jpg, he_elev_doors.jpg!) ---
  // Decorated Christmas Tree by Lobby Entrance (he_lobby_tree.jpg!)
  const xmasTree = new THREE.Group();
  [0, 1, 2].forEach(tier => {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.55 - tier * 0.13, 0.75, 12), new THREE.MeshStandardMaterial({ color: 0x0f3d1e, roughness: 0.85 }));
    cone.position.y = 0.55 + tier * 0.48;
    xmasTree.add(cone);
  });
  for (let o = 0; o < 8; o++) {
    const orn = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), new THREE.MeshBasicMaterial({ color: o % 2 === 0 ? 0xfacc15 : 0xef4444 }));
    const ang = o * 0.85;
    orn.position.set(Math.cos(ang) * 0.34, 0.55 + o * 0.14, Math.sin(ang) * 0.34);
    xmasTree.add(orn);
  }
  xmasTree.position.set(-1.55, 0.11, 3.85);
  lvlLobby.add(xmasTree);

  // Right Lobby Wall: Dark Wood Slats + Blue Panel TV + Black Armchairs + White Console Shelf + Medallas Case (he_lobby_tree.jpg!)
  const woodSlatWall = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.95, 2.3), matWoodSlats);
  woodSlatWall.position.set(1.95, 1.08, 3.1);
  const lobbyTvBack = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.58, 0.92), matRoyalBlue);
  lobbyTvBack.position.set(1.87, 1.48, 3.15);
  const lobbyTv = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.44, 0.78), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15 }));
  lobbyTv.position.set(1.84, 1.5, 3.15);
  const whiteShelf = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.85), matWhiteSteel);
  whiteShelf.position.set(1.72, 0.65, 3.15);
  const blackChair1 = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.52, 0.58), new THREE.MeshStandardMaterial({ color: 0x111827 }));
  blackChair1.position.set(1.55, 0.37, 2.45);
  const blackChair2 = blackChair1.clone();
  blackChair2.position.set(1.55, 0.37, 3.82);
  const medallasCase = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.65, 1.4), new THREE.MeshStandardMaterial({ color: 0xb89555, metalness: 0.5, roughness: 0.3 }));
  medallasCase.position.set(4.45, 0.94, 3.55);
  lvlLobby.add(woodSlatWall, lobbyTvBack, lobbyTv, whiteShelf, blackChair1, blackChair2, medallasCase);

  // Left-South Elevator Vestibule: Brown-Tile Elevator + Stainless Doors + Octagonal Table & 4 Equipal Chairs (he_elev_table.jpg & he_elev_doors.jpg!)
  const elevLobbyGrp = new THREE.Group();
  const gfElev = new THREE.Mesh(new THREE.BoxGeometry(0.98, 2.05, 0.92), new THREE.MeshStandardMaterial({ color: 0x3b1d11 }));
  gfElev.position.set(-2.45, 1.12, 3.55);
  const gfElevDoors = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.55, 0.04), new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.75, roughness: 0.2 }));
  gfElevDoors.position.set(-2.45, 0.88, 3.07);
  const octTable = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.52, 8), new THREE.MeshStandardMaterial({ color: 0x92400e }));
  octTable.position.set(-3.55, 0.37, 3.15);
  [[0.52, 0], [-0.52, 0], [0, 0.52], [0, -0.52]].forEach(([dx, dz]) => {
    const eq = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.48, 10), matMahogany);
    eq.position.set(-3.55 + dx, 0.35, 3.15 + dz);
    elevLobbyGrp.add(eq);
  });
  tagGroup(elevLobbyGrp, 'he_parking_facade');
  elevLobbyGrp.add(gfElev, gfElevDoors, octTable);
  lvlLobby.add(elevLobbyGrp);

  // =========================================================================
  // HOTSPOT 1 (he_reception): CURVED MAHOGANY RECEPTION + 3-TIER BLUE/YELLOW/WHITE SOFFIT + WREATH + CCTV WALL + RACK/LUGGAGE NOOK!
  // Matches he_reception_close.jpg, he_lobby_cctv.jpg, image4.jpg & Sketch 2/2!
  // =========================================================================
  const recGrp = new THREE.Group();

  // True Curved Mahogany Counter (he_reception_close.jpg!) + White HP MFP Printer underneath (image4.jpg!)
  const curvedCounter = new THREE.Mesh(
    new THREE.CylinderGeometry(1.38, 1.38, 0.92, 24, 1, false, -Math.PI * 0.36, Math.PI * 0.72),
    matMahogany
  );
  curvedCounter.position.set(-0.65, 0.57, 1.25);
  const counterTop = new THREE.Mesh(
    new THREE.CylinderGeometry(1.44, 1.44, 0.06, 24, 1, false, -Math.PI * 0.37, Math.PI * 0.74),
    new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.25 })
  );
  counterTop.position.set(-0.65, 1.04, 1.25);
  const hpPrinter = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.38), matWhiteSteel);
  hpPrinter.position.set(-0.65, 0.42, 2.22);

  // Overhead 3-Tier Curved Oval Soffit (Royal Blue top, Gold-Yellow middle, White lower ring + Christmas Wreath!) — he_reception_close.jpg!
  const soffitBlue = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.52, 0.14, 24, 1, false, -Math.PI * 0.4, Math.PI * 0.8), matRoyalBlue);
  soffitBlue.position.set(-0.65, 2.16, 1.25);
  const soffitGold = new THREE.Mesh(new THREE.CylinderGeometry(1.46, 1.46, 0.10, 24, 1, false, -Math.PI * 0.4, Math.PI * 0.8), new THREE.MeshStandardMaterial({ color: 0xd97706 }));
  soffitGold.position.set(-0.65, 2.04, 1.25);
  const soffitWhite = new THREE.Mesh(new THREE.CylinderGeometry(1.50, 1.50, 0.12, 24, 1, false, -Math.PI * 0.4, Math.PI * 0.8), matWhiteSteel);
  soffitWhite.position.set(-0.65, 1.93, 1.25);
  const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.065, 8, 16), new THREE.MeshStandardMaterial({ color: 0x15803d }));
  wreath.position.set(-0.25, 1.98, 2.76);
  const wreathBow = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.06), new THREE.MeshBasicMaterial({ color: 0xd91e2b }));
  wreathBow.position.set(-0.25, 1.78, 2.8);

  // Back Royal-Blue Wall + CCTV Multi-Camera Monitor (he_lobby_cctv.jpg!) + Frosted Glass Room-Rates Sign + Yellow Pillar (image4.jpg!)
  const recBackWall = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.95, 0.14), matRoyalBlue);
  recBackWall.position.set(-0.65, 1.08, 1.15);
  const cctvMon = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.38, 0.04),
    new THREE.MeshBasicMaterial({ map: makeCardTex('#091322', '#0284c7', 'CCTV 9-CAM · 3 MONTHS', ['CAM01 Lobby   CAM02 Rec', 'CAM03 Parking CAM04 Bar', 'CAM05 Floor1  CAM06 Roof'], '#ffffff') })
  );
  cctvMon.position.set(-1.15, 1.62, 1.25);
  const glassRates = makeBannerSign('HOTEL ELIZABETH', 'TARIFAS · CHECK-IN 15H', '#e0f2fe', '#0f172a', '#38bdf8', 1.1, 0.48);
  glassRates.position.set(-0.25, 1.52, 1.25);
  const yellowPillar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.05, 0.24), matWallYellow);
  yellowPillar.position.set(-1.72, 1.12, 1.95);

  // 2 Black Reception Monitors on Counter (he_reception_close.jpg!)
  const recMon1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.36, 0.04),
    new THREE.MeshBasicMaterial({ map: makeCardTex('#101b29', '#b89555', 'RESERVATIO · RECEPTION', ['9 Staff · 14 Data Nodes', 'Open Access · NO UPS', 'Totalplay / Megacable', 'Click to see Site Photos!'], '#111111') })
  );
  recMon1.position.set(-0.72, 1.25, 2.55);
  const recMon2 = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.32, 0.04), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
  recMon2.position.set(0.18, 1.23, 2.32);
  recMon2.rotation.y = -0.5;

  recGrp.add(curvedCounter, counterTop, hpPrinter, soffitBlue, soffitGold, soffitWhite, wreath, wreathBow, recBackWall, cctvMon, glassRates, yellowPillar, recMon1, recMon2);

  // Open Nook immediately to the RIGHT of Reception (Sketch 2/2: "Rack" + "guarda equipaje" + "Casilleros"!)
  const rackLuggageRoom = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.15, 1.15), new THREE.MeshStandardMaterial({ color: 0x2b3440, transparent: true, opacity: 0.42 }));
  rackLuggageRoom.position.set(0.95, 0.68, 1.72);
  const recRack = new THREE.Mesh(new THREE.BoxGeometry(0.44, 1.32, 0.4), new THREE.MeshStandardMaterial({ color: 0x111827 }));
  recRack.position.set(0.68, 0.78, 2.02);
  const mikrotik = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.09, 0.24), matWhiteSteel);
  mikrotik.position.set(0.68, 1.48, 2.02);
  for (let i = 0; i < 4; i++) {
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    led.position.set(0.56 + i * 0.075, 1.5, 2.15);
    recGrp.add(led);
    animated.leds.push(led);
  }
  const recLockers = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.22, 0.34), new THREE.MeshStandardMaterial({ color: 0x64748b }));
  recLockers.position.set(1.12, 0.72, 1.28);
  const mgrOffice = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.82, 0.95), new THREE.MeshStandardMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.3 }));
  mgrOffice.position.set(-0.65, 0.52, 0.55);
  recGrp.add(rackLuggageRoom, recRack, mikrotik, recLockers, mgrOffice);

  tagGroup(recGrp, 'he_reception');
  lvlLobby.add(recGrp);

  // =========================================================================
  // HOTSPOT 2 (he_phones_safety): TELEPHONY, LA FUENTE RESTAURANT (Ext 164), LA CAVA DE ZOE BAR, FIRE ALARM & NORTH KITCHEN (Ext 404)
  // =========================================================================
  const telSafetyGrp = new THREE.Group();
  telSafetyGrp.add(diningBarGrp);

  const deskPhone = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.2), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  deskPhone.position.set(-1.35, 1.1, 2.32);
  const panicBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 14), new THREE.MeshBasicMaterial({ color: 0xd91e2b }));
  panicBtn.rotation.x = Math.PI / 2;
  panicBtn.position.set(-1.35, 0.86, 2.55);
  const fireStation = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.08), new THREE.MeshStandardMaterial({ color: 0xd91e2b }));
  fireStation.position.set(-1.95, 1.48, 1.98);
  animated.alarmLight = fireStation;

  // North "Cocina" Equipment & Ext. 404 Phone (Sketch 2/2 top!)
  const hotelKitchen = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.9, 1.1), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.65, roughness: 0.3 }));
  hotelKitchen.position.set(1.9, 0.55, -5.4);
  const cocLbl = makeZoneLabel('COCINA · EXT. 404', '#183451', '#facc15');
  cocLbl.position.set(1.9, 1.38, -5.4);
  telSafetyGrp.add(deskPhone, panicBtn, fireStation, hotelKitchen, cocLbl);

  tagGroup(telSafetyGrp, 'he_phones_safety');
  lvlLobby.add(telSafetyGrp);

  // =========================================================================
  // LEVEL 1: 1ST FLOOR — WROUGHT-IRON ATRIUM CORRIDORS, "CONTADORA" ('CONTABILIDAD' SSID) & WEAK WI-FI ROOM 119
  // =========================================================================
  buildCourtyardUFloor(lvlFloor1, '1.ER PISO · HABITACIONES');

  const wifiFloorGrp = new THREE.Group();
  const contadoraRoom = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.15, 1.35), new THREE.MeshStandardMaterial({ color: 0x1e3a5f }));
  contadoraRoom.position.set(-3.8, 0.66, 3.5);
  const contLbl = makeZoneLabel('CONTADORA (SSID)', '#1e3a5f', '#fde047');
  contLbl.position.set(-3.8, 1.42, 3.5);
  wifiFloorGrp.add(contadoraRoom, contLbl);

  const unifiAp1 = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.05, 20), matWhiteSteel);
  unifiAp1.position.set(-2.2, 1.45, 2.55);
  wifiFloorGrp.add(unifiAp1);
  [1, 2, 3].forEach(r => {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.45 * r, 0.45 * r + 0.05, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.42 / r })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(-2.2, 1.42 - r * 0.05, 2.55);
    wifiFloorGrp.add(ring);
    animated.wifiRings.push(ring);
  });

  const room119Highlight = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.05, 1.5), new THREE.MeshStandardMaterial({ color: 0x7f1d1d, transparent: true, opacity: 0.72 }));
  room119Highlight.position.set(3.45, 0.62, -2.35);
  const weakBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 14), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
  weakBeacon.position.set(3.45, 1.42, -2.35);
  animated.weakSignalBeacon = weakBeacon;
  const r119Lbl = makeZoneLabel('HAB. 119 · WI-FI DÉBIL', '#7f1d1d', '#fde047');
  r119Lbl.position.set(3.45, 1.82, -2.35);
  wifiFloorGrp.add(room119Highlight, weakBeacon, r119Lbl);

  tagGroup(wifiFloorGrp, 'he_wifi_room119');
  lvlFloor1.add(wifiFloorGrp);

  // =========================================================================
  // LEVEL 2 & LEVEL 3: 2ND & 3RD FLOORS (Wrought-Iron Atrium + 3F Secondary Network Cabinet)
  // =========================================================================
  buildCourtyardUFloor(lvlFloor2, '2.º PISO · HABITACIONES');
  buildCourtyardUFloor(lvlFloor3, '3.ER PISO · EQUIPO RED');

  const f3Cab = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.85, 0.45), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  f3Cab.position.set(-3.4, 0.55, 2.2);
  tagGroup(f3Cab, 'he_wifi_room119');
  lvlFloor3.add(f3Cab);

  // =========================================================================
  // LEVEL 4: ROOFTOP / AZOTEA — WHITE STEEL TRUSS PERGOLA, ILLUMINATED "HOTEL ELIZABETH" TOWER SIGN, SKYLIGHT & LAUNDRY "ROUTERS"!
  // Matches he_facade_front.jpg, he_facade_angle.jpg & Sketch 6/7!
  // =========================================================================
  const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.2, 8.8), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 }));
  lvlRoof.add(roofSlab);

  // White Steel Truss Pergola Frame along Front & Right Rooftop Terrace (exact match to he_facade_front.jpg & he_facade_angle.jpg!)
  const trussGrp = new THREE.Group();
  for (let tx = -2.6; tx <= 4.2; tx += 1.35) {
    const postF = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.45, 0.08), matWhiteSteel);
    postF.position.set(tx, 0.82, 4.15);
    const postB = postF.clone();
    postB.position.set(tx, 0.82, 1.35);
    const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.12, 2.9), matWhiteSteel);
    crossBeam.position.set(tx, 1.52, 2.75);
    trussGrp.add(postF, postB, crossBeam);
  }
  const frontTrussTop = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.18, 0.08), matWhiteSteel);
  frontTrussTop.position.set(0.8, 1.52, 4.15);
  const frontTrussMid = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.08, 0.08), matWhiteSteel);
  frontTrussMid.position.set(0.8, 1.24, 4.15);
  trussGrp.add(frontTrussTop, frontTrussMid);

  // Left Rooftop Tower + Illuminated White "HOTEL ELIZABETH" Sign + Green/Blue Accent Light (he_facade_front.jpg & he_facade_angle.jpg!)
  const roofTower = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.65, 1.85), new THREE.MeshStandardMaterial({ color: 0x111827 }));
  roofTower.position.set(-3.7, 0.92, 3.35);
  const roofSign = makeBannerSign('HOTEL ELIZABETH', 'AGUASCALIENTES', '#ffffff', '#0f172a', '#38bdf8', 2.05, 0.65);
  roofSign.position.set(-3.55, 2.15, 3.85);
  roofSign.rotation.y = 0.35;
  const towerAccentLed = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
  towerAccentLed.position.set(-3.95, 1.65, 4.3);
  trussGrp.add(roofTower, roofSign, towerAccentLed);
  tagGroup(trussGrp, 'he_parking_facade');
  lvlRoof.add(trussGrp);

  // Central Atrium Dark-Tinted Skylight ("Tragaluz arriba de terraza de planta baja" — Sketch 6/7 & he_atrium_up.jpg!)
  const skylight = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.32, 4.0), matGlassBlue);
  skylight.position.set(-0.1, 0.26, -0.1);
  const skyLbl = makeZoneLabel('TRAGALUZ ATRIO', '#0369a1', '#e0f2fe');
  skyLbl.position.set(-0.1, 0.62, -0.1);
  lvlRoof.add(skylight, skyLbl);

  // North Row of Rooftop Rooms (Sketch 6/7: "Mantenimiento", "Comedor camaristas", "Lavandería" + "Routers"!)
  const mantRoom = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.3, 1.9), new THREE.MeshStandardMaterial({ color: 0x334155 }));
  mantRoom.position.set(-3.35, 0.75, -3.15);
  const mantLbl = makeZoneLabel('MANTENIMIENTO', '#1e293b', '#e2e8f0');
  mantLbl.position.set(-3.35, 1.55, -3.15);
  const camRoom = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.2, 1.7), new THREE.MeshStandardMaterial({ color: 0x64748b }));
  camRoom.position.set(-0.55, 0.7, -3.15);
  lvlRoof.add(mantRoom, mantLbl, camRoom);

  const laundryGrp = new THREE.Group();
  const laundryShell = new THREE.Mesh(new THREE.BoxGeometry(3.5, 1.35, 2.2), new THREE.MeshStandardMaterial({ color: 0x1e3a5f, transparent: true, opacity: 0.62 }));
  laundryShell.position.set(2.75, 0.78, -3.0);
  const routersCorner = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.25, 0.85), new THREE.MeshStandardMaterial({ color: 0xd97706, emissive: 0x92400e, emissiveIntensity: 0.35 }));
  routersCorner.position.set(3.92, 0.82, -2.35);
  const lndLbl = makeZoneLabel('LAVANDERÍA (163) · ROUTERS', '#92400e', '#fef08a');
  lndLbl.position.set(2.85, 1.72, -3.0);
  laundryGrp.add(laundryShell, routersCorner, lndLbl);

  tagGroup(laundryGrp, 'he_laundry_routers');
  lvlRoof.add(laundryGrp);

  // =========================================================================
  // LEVEL 5: FLOATING CLOUD SAAS ARCHITECTURE (Reservatio, GoDaddy, Zoho Mail)
  // =========================================================================
  const cloudGrp = new THREE.Group();
  [
    { x: -3.0, title: 'RESERVATIO CLOUD', lines: ['Bookings & Cloud DB', 'Local + Cloud Backup', 'HTTPS / TLS 1.3 Sync'], clr: '#b89555' },
    { x: 0.0,  title: 'GODADDY HOSTING',  lines: ['hoteleselizabeth.com', 'NVMe SSD · Free SSL', 'cPanel · MySQL · 99.9%'], clr: '#22c55e' },
    { x: 3.0,  title: 'ZOHO MAIL SUITE',  lines: ['IMAP 993 / POP3 995', 'SMTP SSL 465 / 587', 'SPF · DKIM · DMARC'], clr: '#38bdf8' }
  ].forEach(cc => {
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 1.05, 0.14),
      new THREE.MeshBasicMaterial({ map: makeCardTex('#0f1a28', cc.clr, cc.title, cc.lines, '#111111') })
    );
    card.position.set(cc.x, 0, -1.2);
    cloudGrp.add(card);
  });
  tagGroup(cloudGrp, 'he_cloud_saas');
  lvlCloud.add(cloudGrp);

  // Vertical Backbone Riser & WAN Cloud Tubes (Reception Rack -> 1F -> 3F -> Rooftop Laundry Routers -> Cloud SaaS)
  const riserCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.68, 1.48, 2.02),
    new THREE.Vector3(-2.2, 3.85, 2.55),
    new THREE.Vector3(-3.4, 7.35, 2.2),
    new THREE.Vector3(3.92, 9.82, -2.35)
  ]);
  const wanCloudCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.68, 1.48, 2.02),
    new THREE.Vector3(0.0, 6.3, 0.5),
    new THREE.Vector3(-3.0, 11.7, -1.2)
  ]);
  [riserCurve, wanCloudCurve].forEach(crv => {
    root.add(new THREE.Mesh(new THREE.TubeGeometry(crv, 36, 0.03, 6, false), new THREE.MeshStandardMaterial({ color: 0xb89555, transparent: true, opacity: 0.6 })));
  });
  animated.orderPaths = [riserCurve, wanCloudCurve];

  function showUpTo(maxIdx) {
    const allLvls = [lvlParking, lvlLobby, lvlFloor1, lvlFloor2, lvlFloor3, lvlRoof, lvlCloud];
    allLvls.forEach((g, idx) => {
      g.visible = (maxIdx === 99) ? true : (idx === maxIdx || (maxIdx === 1 && idx === 0));
    });
  }

  return {
    root,
    interactables,
    animated,
    floors: [
      { id: 'all',  en: 'All 6 Levels',    es: '6 Niveles Completos', apply: () => showUpTo(99), cam: { pos: [12.5, 11.8, 16.2], target: [0, 4.6, 0.4] } },
      { id: 'b1',   en: 'B1: Parking',     es: 'Sótano: Estacionam.', apply: () => showUpTo(0),  cam: { pos: [0.6, 3.8, 8.6],    target: [-0.2, -1.8, 0.4] } },
      { id: 'gf',   en: 'GF: Lobby & Bar', es: 'P.B.: Lobby y Rest.', apply: () => showUpTo(1),  cam: { pos: [1.4, 7.4, 10.2],   target: [0.0, 0.6, 0.6] } },
      { id: 'f1',   en: '1F: Acct & Rm119',es: '1.º: Contad. y Hab119',apply: () => showUpTo(2), cam: { pos: [2.2, 9.4, 9.8],    target: [0, 2.6, 0.2] } },
      { id: 'f2',   en: '2F: Rooms',       es: '2.º: Habitaciones',   apply: () => showUpTo(3),  cam: { pos: [2.2, 11.4, 9.8],   target: [0, 4.7, 0.2] } },
      { id: 'f3',   en: '3F: Rooms & Net', es: '3.º: Hab. y Red',     apply: () => showUpTo(4),  cam: { pos: [2.2, 13.4, 9.8],   target: [0, 6.9, 0.2] } },
      { id: 'roof', en: 'Roof: Pergola/Net',es: 'Azotea: Pérgola/Red', apply: () => { showUpTo(99); [lvlParking,lvlLobby,lvlFloor1,lvlFloor2,lvlFloor3].forEach(l=>l.visible=false); }, cam: { pos: [2.5, 15.8, 9.2], target: [0.3, 9.4, 0.0] } }
    ],
    defaultCam: { pos: [12.5, 11.8, 16.2], target: [0, 4.6, 0.4] },
    nsqkRoomCam: { pos: [-0.55, 1.65, 4.25], target: [-0.45, 1.35, 1.25] }
  };
};
