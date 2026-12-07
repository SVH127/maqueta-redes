// Exact Graph-Paper-Proportioned 6-Level 3D Scene: Hotel Elizabeth — Ciudad Deportiva
// Built 1:1 from Team #11's grid sketches (Sketches 2/2 to 7/7) + 23 Real On-Site Photographs
// True 1:1 human-scale furniture inside an expansive 22m x 27m floorplan so the Lobby & rooms feel open, airy, and uncrowded!
window.BuildHotelScene = function (THREE) {
  const root = new THREE.Group();

  // 6 Switchable Architectural Floor Layers + Floating Cloud Layer + Continuous Elevator Shaft
  const lvlParking = new THREE.Group(); // Level -1: Basement (y = -3.8)
  const lvlLobby   = new THREE.Group(); // Level  0: Ground Floor / Lobby (y =  0.0)
  const lvlFloor1  = new THREE.Group(); // Level  1: 1st Floor (y =  3.9)
  const lvlFloor2  = new THREE.Group(); // Level  2: 2nd Floor (y =  7.5)
  const lvlFloor3  = new THREE.Group(); // Level  3: 3rd Floor (y = 11.1)
  const lvlRoof    = new THREE.Group(); // Level  4: Rooftop / Azotea (y = 14.7)
  const lvlCloud   = new THREE.Group(); // Level  5: Cloud SaaS Layer (y = 19.0)
  const elevTower  = new THREE.Group(); // Continuous 6-Level Elevator Core (X = -6.8, Z = +8.6)

  lvlParking.position.y = -3.8;
  lvlLobby.position.y   =  0.0;
  lvlFloor1.position.y  =  3.9;
  lvlFloor2.position.y  =  7.5;
  lvlFloor3.position.y  = 11.1;
  lvlRoof.position.y    = 14.7;
  lvlCloud.position.y   = 19.0;

  root.add(lvlParking, lvlLobby, lvlFloor1, lvlFloor2, lvlFloor3, lvlRoof, lvlCloud, elevTower);

  const interactables = [];
  const animated = {
    leds: [],
    wifiRings: [],
    fan: null,
    alarmLight: null,
    weakSignalBeacon: null,
    elevatorCab: null,
    orderPaths: []
  };

  // =========================================================================
  // PROCEDURAL REAL-PHOTO TEXTURES (100% Offline CanvasTextures)
  // =========================================================================
  function makePalladianaTex() {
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
    t.repeat.set(11, 11);
    return t;
  }

  function makeParkingColTex() {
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
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#1e100a'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = '#4a2515';
    for (let x = 2; x < 128; x += 8) g.fillRect(x, 0, 4, 128);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(5, 2);
    return t;
  }

  function makeElevatorDoorTex() {
    // Brushed 2-panel stainless steel sliding doors + blue wheelchair badge & red digital floor LED (he_elev_doors.jpg!)
    const c = document.createElement('canvas');
    c.width = 192; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#3b1d11'; g.fillRect(0, 0, 192, 256); // Dark brown ceramic tile surround
    // Top Accessibility Blue Sign + Digital Floor Indicator
    g.fillStyle = '#f8fafc'; g.fillRect(62, 10, 26, 18);
    g.fillStyle = '#1d4ed8'; g.fillRect(98, 8, 26, 22);
    g.fillStyle = '#ffffff'; g.font = 'bold 15px Arial'; g.textAlign = 'center'; g.fillText('♿', 111, 24);
    g.fillStyle = '#09090b'; g.fillRect(74, 34, 44, 14);
    g.fillStyle = '#ef4444'; g.font = 'bold 11px Consolas'; g.fillText('PB ▲', 96, 45);
    // Stainless steel outer frame + 2 sliding panels
    g.fillStyle = '#94a3b8'; g.fillRect(28, 52, 136, 198);
    g.fillStyle = '#cbd5e1'; g.fillRect(34, 58, 60, 190);
    g.fillStyle = '#d1d5db'; g.fillRect(98, 58, 60, 190);
    // Center seam
    g.fillStyle = '#334155'; g.fillRect(94, 58, 4, 190);
    // Left call button plate
    g.fillStyle = '#e2e8f0'; g.fillRect(10, 138, 12, 26);
    g.fillStyle = '#22c55e'; g.fillRect(14, 143, 4, 4);
    g.fillStyle = '#cbd5e1'; g.fillRect(14, 153, 4, 4);
    return new THREE.CanvasTexture(c);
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
      new THREE.PlaneGeometry(w || 2.4, h || 0.68),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), side: THREE.DoubleSide })
    );
  }

  // Subtle flat floor-tile plaque (replaces giant floating billboards so the Lobby never feels cluttered!)
  function makeFloorTag(text, bg, fg, w, h) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 64;
    const g = c.getContext('2d');
    g.fillStyle = bg || 'rgba(18,34,56,0.92)'; g.fillRect(0, 0, 256, 64);
    g.strokeStyle = '#b89555'; g.lineWidth = 3; g.strokeRect(2, 2, 252, 60);
    g.fillStyle = fg || '#f2ebdd'; g.textAlign = 'center'; g.font = 'bold 20px Arial, sans-serif';
    g.fillText(text, 128, 40);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w || 2.2, h || 0.52),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), side: THREE.DoubleSide })
    );
    mesh.rotation.x = -Math.PI / 2;
    return mesh;
  }

  function tagGroup(grp, hotspotId) {
    grp.userData.hotspotId = hotspotId;
    grp.traverse(ch => { if (ch.isMesh) ch.userData.hotspotId = hotspotId; });
    interactables.push(grp);
    return grp;
  }

  // Materials
  const matConcrete    = new THREE.MeshStandardMaterial({ color: 0x333b48, roughness: 0.85 });
  const matPalladiana  = new THREE.MeshStandardMaterial({ map: makePalladianaTex(), roughness: 0.34, metalness: 0.06 });
  const matAtriumTile  = new THREE.MeshStandardMaterial({ color: 0xede6d6, roughness: 0.26 });
  const matWallCream   = new THREE.MeshStandardMaterial({ color: 0xeee5ce, roughness: 0.65 });
  const matLowWall     = new THREE.MeshStandardMaterial({ color: 0xd8cfbe, roughness: 0.7 });
  const matWallYellow  = new THREE.MeshStandardMaterial({ color: 0xf3df8d, roughness: 0.58 });
  const matRoyalBlue   = new THREE.MeshStandardMaterial({ color: 0x163a7a, roughness: 0.48 });
  const matMahogany    = new THREE.MeshStandardMaterial({ color: 0x5c2612, roughness: 0.36 });
  const matBrownTile   = new THREE.MeshStandardMaterial({ color: 0x3b1d11, roughness: 0.42 });
  const matWoodSlats   = new THREE.MeshStandardMaterial({ map: makeWoodSlatsTex(), roughness: 0.5 });
  const matRedCloth    = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.7 });
  const matOrangeCloth = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.65 });
  const matParkCol     = new THREE.MeshStandardMaterial({ map: makeParkingColTex(), roughness: 0.7 });
  const matGlassBlue   = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.28, roughness: 0.12 });
  const matWhiteSteel  = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.4, metalness: 0.35 });
  const elevDoorTex    = makeElevatorDoorTex();

  // Helper: Build Elevator Landing Portal on ANY Floor (X = -6.8, Z = +8.6, facing North/East into Vestibule!)
  function addElevatorPortal(parentGrp, floorLabel) {
    const portal = new THREE.Group();
    portal.position.set(-6.8, 0, 8.6);
    // Dark-brown tiled vestibule frame + 2-panel brushed stainless doors facing Z- (into hallway) & X+ (into lobby)
    const surroundBack = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.9, 0.25), matBrownTile);
    surroundBack.position.set(0, 1.45, 1.05);
    const surroundLeft = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.9, 2.2), matBrownTile);
    surroundLeft.position.set(-1.05, 1.45, 0);
    // Stainless door face opening into Lobby / Corridor (facing X+ toward Lobby center so clearly visible!)
    const doorFaceEast = new THREE.Mesh(
      new THREE.PlaneGeometry(2.15, 2.85),
      new THREE.MeshBasicMaterial({ map: elevDoorTex, side: THREE.DoubleSide })
    );
    doorFaceEast.rotation.y = Math.PI / 2;
    doorFaceEast.position.set(1.06, 1.46, 0);
    // Also a north door face for upper corridors
    const doorFaceNorth = new THREE.Mesh(
      new THREE.PlaneGeometry(2.15, 2.85),
      new THREE.MeshBasicMaterial({ map: elevDoorTex, side: THREE.DoubleSide })
    );
    doorFaceNorth.position.set(0, 1.46, -1.06);
    portal.add(surroundBack, surroundLeft, doorFaceEast, doorFaceNorth);
    if (floorLabel) {
      const sign = makeBannerSign(floorLabel, 'ASCENSOR / ELEVADOR', '#3b1d11', '#fef08a', '#b89555', 1.85, 0.45);
      sign.rotation.y = Math.PI / 2;
      sign.position.set(1.08, 3.18, 0);
      portal.add(sign);
    }
    parentGrp.add(portal);
    return portal;
  }

  // =========================================================================
  // CONTINUOUS 6-LEVEL ARCHITECTURAL ELEVATOR TOWER + ANIMATED LIT CAB!
  // Rises from B1 (-3.8) -> PB (0.0) -> 1F (3.9) -> 2F (7.5) -> 3F (11.1) -> Roof (14.7)
  // Exact bottom-left position from Sketch 2/2 ("ascensor") & Sketches 3/7–6/7 ("Elevador")!
  // =========================================================================
  const shaftX = -6.8, shaftZ = 8.6;
  const shaftGlass = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 21.2, 2.05),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16, roughness: 0.1 })
  );
  shaftGlass.position.set(shaftX, 6.8, shaftZ);
  elevTower.add(shaftGlass);

  // 4 Steel Corner Guide Rails running all 6 floors + Guide Cables
  [[-0.98, -0.98], [0.98, -0.98], [-0.98, 0.98], [0.98, 0.98]].forEach(([gx, gz]) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 21.4, 0.1), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7 }));
    rail.position.set(shaftX + gx, 6.8, shaftZ + gz);
    elevTower.add(rail);
  });
  [-0.22, 0.22].forEach(cx => {
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 21.2, 6), matWhiteSteel);
    cable.position.set(shaftX + cx, 6.8, shaftZ);
    elevTower.add(cable);
  });

  // Illuminated Moving Elevator Car ("Cabina de Ascensor") inside the shaft!
  const elevCab = new THREE.Group();
  const cabFloor = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.14, 1.75), matBrownTile);
  const cabRoof  = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.14, 1.75), matWhiteSteel);
  cabRoof.position.y = 2.35;
  const cabGlow  = new THREE.Mesh(
    new THREE.BoxGeometry(1.62, 2.15, 1.62),
    new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.42 })
  );
  cabGlow.position.y = 1.18;
  const cabFrame = new THREE.Mesh(new THREE.BoxGeometry(1.74, 2.32, 1.74), new THREE.MeshStandardMaterial({ color: 0x94a3b8, wireframe: true }));
  cabFrame.position.y = 1.18;
  elevCab.add(cabFloor, cabRoof, cabGlow, cabFrame);
  elevCab.position.set(shaftX, 0.15, shaftZ);
  animated.elevatorCab = elevCab;
  elevTower.add(elevCab);
  tagGroup(elevTower, 'he_elevator');

  // Helper: Low Cutaway Partition Wall Outline for any Room (keeps Lobby super clean & readable!)
  function addRoomOutline(parentGrp, cx, cz, w, d, h, wallMat) {
    const m = wallMat || matLowWall;
    const n = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.14), m); n.position.set(cx, h / 2, cz - d / 2);
    const s = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.14), m); s.position.set(cx, h / 2, cz + d / 2);
    const wMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, h, d), m); wMesh.position.set(cx - w / 2, h / 2, cz);
    const eMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, h, d), m); eMesh.position.set(cx + w / 2, h / 2, cz);
    parentGrp.add(n, s, wMesh, eMesh);
  }

  // =========================================================================
  // HELPER: U-SHAPED UPPER FLOORS (Sketches 3/7, 4/7, 5/7 — 18.4m x 20.0m around 4-Story Atrium!)
  //   Central Atrium Void: X: -3.6..+3.2 (6.8m wide), Z: -6.8..+1.8 (8.6m deep)
  // =========================================================================
  function buildCourtyardUFloor(parentGrp, floorTitle) {
    // Left Wing ("Habitaciones", X: -8.6..-3.6, Z: -10.2..+6.4)
    const leftWing  = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.24, 16.6), matWallCream);
    leftWing.position.set(-6.1, 0, -1.9);
    // Right Wing ("Habitaciones", X: +3.2..+8.6, Z: -10.2..+10.0)
    const rightWing = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.24, 20.2), matWallCream);
    rightWing.position.set(5.9, 0, -0.1);
    // North Wing ("Habitaciones", X: -3.6..+3.2, Z: -10.2..-6.8)
    const northWing = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.24, 3.4), matWallCream);
    northWing.position.set(-0.2, 0, -8.5);
    // South Corridor & Elevator/Agua/Stairs Landing (X: -8.6..+3.2, Z: +1.8..+10.0)
    const southWalk = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.24, 8.2), matAtriumTile);
    southWalk.position.set(-2.7, 0, 5.9);
    parentGrp.add(leftWing, rightWing, northWing, southWalk);

    // Front White Facade Ledge (Z = +10.05) with 4 windows & warm downlights (he_facade_front.jpg)
    const frontLedge = new THREE.Mesh(new THREE.BoxGeometry(17.2, 0.2, 0.35), matWhiteSteel);
    frontLedge.position.set(0, 0.1, 10.05);
    parentGrp.add(frontLedge);
    [-6.0, -2.0, 2.0, 6.0].forEach(wx => {
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.1, 0.1), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2 }));
      win.position.set(wx, 1.45, 9.98);
      const downLight = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef3c7 }));
      downLight.position.set(wx, 2.25, 10.04);
      parentGrp.add(win, downLight);
    });

    // White Wrought-Iron Atrium Balustrade + Mahogany Handrail (he_atrium_up.jpg & he_upper_corridor.jpg)
    const railL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 8.6), matMahogany); railL.position.set(-3.6, 1.25, -2.5);
    const railR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 8.6), matMahogany); railR.position.set(3.2, 1.25, -2.5);
    const railN = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.08, 0.1), matMahogany); railN.position.set(-0.2, 1.25, -6.8);
    const railS = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.08, 0.1), matMahogany); railS.position.set(-0.2, 1.25, 1.8);
    parentGrp.add(railL, railR, railN, railS);

    for (let z = -6.5; z <= 1.5; z += 0.65) {
      const bL = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 6), matWhiteSteel); bL.position.set(-3.6, 0.62, z);
      const bR = bL.clone(); bR.position.set(3.2, 0.62, z);
      parentGrp.add(bL, bR);
    }
    for (let x = -3.3; x <= 2.9; x += 0.65) {
      const bN = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 6), matWhiteSteel); bN.position.set(x, 0.62, -6.8);
      const bS = bN.clone(); bS.position.set(x, 0.62, 1.8);
      parentGrp.add(bN, bS);
    }

    // Cream Pillars + Red Fire Extinguishers
    [[-3.68, -4.5], [-3.68, -0.5], [3.28, -4.5], [3.28, -0.5]].forEach(([px, pz], idx) => {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.38, 3.2, 0.38), matWallYellow);
      pil.position.set(px, 1.6, pz);
      parentGrp.add(pil);
      if (idx % 2 === 1) {
        const ext = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.45, 10), new THREE.MeshStandardMaterial({ color: 0xd91e2b }));
        ext.position.set(px + (px < 0 ? 0.24 : -0.24), 1.4, pz);
        parentGrp.add(ext);
      }
    });

    // Cutaway Guestroom Partitions + Mahogany Doors
    for (let z = -6.8; z <= 3.2; z += 3.2) {
      const divL = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.35, 0.12), matLowWall); divL.position.set(-6.8, 0.78, z);
      const divR = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.35, 0.12), matLowWall); divR.position.set(6.7, 0.78, z);
      const doorL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.65, 0.78), matMahogany); doorL.position.set(-5.05, 0.92, z + 1.4);
      const doorR = doorL.clone(); doorR.position.set(4.85, 0.92, z + 1.4);
      parentGrp.add(divL, divR, doorL, doorR);
    }

    // Elevator Portal ("Elevador" at bottom-left X = -6.8, Z = +8.6), "Agua" bottom-center, "Escaleras" at south edge of atrium (Sketches 3/7–5/7!)
    addElevatorPortal(parentGrp, '');
    const aguaStation = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.45, 0.85), new THREE.MeshStandardMaterial({ color: 0x0284c7 }));
    aguaStation.position.set(-0.6, 0.82, 9.1);
    const stairsBox = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.25, 1.25), new THREE.MeshStandardMaterial({ color: 0x64748b }));
    stairsBox.position.set(0.6, 0.72, 2.55);
    const flTag = makeFloorTag(floorTitle, '#183451', '#f2ebdd', 2.8, 0.6);
    flTag.position.set(-0.2, 0.14, -8.5);
    parentGrp.add(aguaStation, stairsBox, flTag);
  }

  // =========================================================================
  // LEVEL -1: SPACIOUS BASEMENT PARKING (Sketch 7/7 + he_parking_bay.jpg & he_parking_tank.jpg!)
  // =========================================================================
  const parkGrp = new THREE.Group();
  const parkSlab = new THREE.Mesh(new THREE.BoxGeometry(18.0, 0.28, 20.6), matConcrete);
  parkGrp.add(parkSlab);

  // Basement Elevator Landing
  addElevatorPortal(parkGrp, 'SÓTANO · B1');

  // Vehicular "Rampa" at North-Left (Sketch 7/7)
  const ramp = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.24, 2.6), new THREE.MeshStandardMaterial({ color: 0x4b5563 }));
  ramp.position.set(-2.4, 1.05, -7.2);
  ramp.rotation.z = -0.22;
  parkGrp.add(ramp);

  // 6 Square White Concrete Columns with Yellow/Black Stripes + Linear LED Ceiling Tubes
  [[-3.6, -2.5], [1.0, -2.5], [5.4, -2.5], [-3.6, 2.8], [1.0, 2.8], [5.4, 2.8]].forEach(([cx, cz]) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.62, 3.4, 0.62), matParkCol);
    col.position.set(cx, 1.82, cz);
    const ledTube = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 0.14), new THREE.MeshBasicMaterial({ color: 0xf0f9ff }));
    ledTube.position.set(cx - 0.8, 3.45, cz);
    parkGrp.add(col, ledTube);
  });

  // Bright Blue Accessible Handicap Bay + White Zebra Crosswalk
  const blueBay = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.03, 2.4), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 }));
  blueBay.position.set(-1.2, 0.16, 0.6);
  parkGrp.add(blueBay);
  for (let s = 0; s < 5; s++) {
    const zStripe = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.032, 0.22), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
    zStripe.position.set(-3.3, 0.165, -0.3 + s * 0.46);
    parkGrp.add(zStripe);
  }

  // White Stationary Gas Tank + Yellow Guardrail + "Calderas, agua y mantenimiento" Room (Sketch 7/7!)
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.4 });
  const gasTank = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 2.4, 18), matWhiteSteel);
  gasTank.rotation.x = Math.PI / 2;
  gasTank.position.set(-5.4, 0.78, 0.8);
  const railGuard = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.09, 2.9), yellowMat);
  railGuard.position.set(-5.1, 1.28, 0.8);
  const boilerRoom = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.1, 3.6), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  boilerRoom.position.set(-6.2, 1.18, 4.6);
  const boilerTag = makeFloorTag('CALDERAS Y MANTTO.', '#1e293b', '#facc15', 2.8, 0.58);
  boilerTag.position.set(-6.2, 2.26, 4.6);
  parkGrp.add(gasTank, railGuard, boilerRoom, boilerTag);

  function makePickupTruck(clr, x, z) {
    const t = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.68, 1.22), new THREE.MeshStandardMaterial({ color: clr, metalness: 0.55, roughness: 0.3 }));
    body.position.y = 0.48;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.52, 1.12), new THREE.MeshStandardMaterial({ color: clr, metalness: 0.5, roughness: 0.3 }));
    cab.position.set(-0.22, 1.02, 0);
    t.add(body, cab);
    t.position.set(x, 0.14, z);
    return t;
  }
  for (let i = 0; i < 4; i++) {
    const lineR = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.025, 0.08), new THREE.MeshBasicMaterial({ color: 0xeab308 }));
    lineR.position.set(6.4, 0.16, -3.2 + i * 2.1);
    parkGrp.add(lineR);
  }
  parkGrp.add(makePickupTruck(0x94a3b8, 6.4, -2.1), makePickupTruck(0xf8fafc, 6.4, 0.0));

  tagGroup(parkGrp, 'he_parking_facade');
  lvlParking.add(parkGrp);

  // =========================================================================
  // LEVEL 0: SPACIOUS GROUND FLOOR / PLANTA BAJA (1:1 Graph-Paper Proportions from Sketch 2/2!)
  //   Main Slab: 18.0m wide (X: -9.0..+9.0) x 20.6m deep (Z: -10.3..+10.3)
  //   Plus West Wing: "hab 401" (X: -12.0..-8.8, Z: +0.5..+3.8) & "2 Baños" beside Ascensor (X: -11.4..-8.2, Z: +7.6..+9.8)
  //   Plus North Wing: Huge "Cocina" (X: +0.4..+9.0, Z: -15.6..-10.3)
  // =========================================================================
  const gfSlab = new THREE.Mesh(new THREE.BoxGeometry(18.0, 0.28, 20.6), matPalladiana);
  lvlLobby.add(gfSlab);

  // 1. Far Bottom-Left (South-West): "ascensor" (X = -6.8, Z = +8.6) + 2 "Baños" to its left + Vestibule Octagonal Table & 4 Equipal Chairs!
  const elevVestibuleGrp = new THREE.Group();
  const westBanosSlab = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.28, 2.6), matWallCream);
  westBanosSlab.position.set(-9.6, 0, 8.6);
  addRoomOutline(elevVestibuleGrp, -10.3, 8.6, 1.4, 2.2, 1.35, matLowWall);
  addRoomOutline(elevVestibuleGrp, -8.8, 8.6, 1.4, 2.2, 1.35, matLowWall);
  const banoTag = makeFloorTag('BAÑOS', '#183451', '#f2ebdd', 1.6, 0.42);
  banoTag.position.set(-9.55, 0.16, 8.6);
  elevVestibuleGrp.add(westBanosSlab, banoTag);

  // Prominent Ground-Floor Elevator Portal ("ASCENSOR / ELEVADOR" with stainless doors, digital indicator & call panel!)
  addElevatorPortal(elevVestibuleGrp, 'PB · ASCENSOR');

  // Spacious Vestibule Seating in front of Elevator: Octagonal Wood Table + 4 Reddish-Brown Equipal Chairs (he_elev_table.jpg!)
  const octTable = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.72, 8), new THREE.MeshStandardMaterial({ color: 0x92400e }));
  octTable.position.set(-4.2, 0.5, 8.2);
  [[0.82, 0], [-0.82, 0], [0, 0.82], [0, -0.82]].forEach(([dx, dz]) => {
    const eq = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.62, 12), matMahogany);
    eq.position.set(-4.2 + dx, 0.45, 8.2 + dz);
    elevVestibuleGrp.add(eq);
  });
  tagGroup(elevVestibuleGrp, 'he_elevator');
  elevVestibuleGrp.add(octTable);
  lvlLobby.add(elevVestibuleGrp);

  // 2. Open Spacious "LOBI" (Z: +5.4..+10.0, X: -5.4..+8.8 — 100% open center hall, zero mid-floor walls!):
  //    - Bottom-center "Sillón" (Sketch 2/2!)
  //    - Right open area with round "mesa" (X = +5.4, Z = +7.0)
  //    - Right wall "medallas" glass trophy showcase (X = +8.62, Z = +6.8)
  const lobbyFloorTag = makeFloorTag('LOBBY PRINCIPAL', '#183451', '#fef08a', 2.8, 0.56);
  lobbyFloorTag.position.set(0.8, 0.16, 7.8);
  const frontSillon = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.68, 0.85), new THREE.MeshStandardMaterial({ color: 0x18181b }));
  frontSillon.position.set(0.4, 0.48, 9.55);
  const roundMesa = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.72, 24), matMahogany);
  roundMesa.position.set(5.4, 0.5, 7.2);
  const medallasCase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 2.25, 4.6), new THREE.MeshStandardMaterial({ color: 0xb89555, metalness: 0.5, roughness: 0.3 }));
  medallasCase.position.set(8.62, 1.26, 6.8);
  const medallasTag = makeFloorTag('MEDALLAS', '#78350f', '#fef08a', 1.8, 0.42);
  medallasTag.position.set(7.5, 0.16, 6.8);
  // Flush wood-slat accent & TV along South-East perimeter wall (leaves entire Lobby center wide open!)
  const woodSlatWall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.5, 0.16), matWoodSlats);
  woodSlatWall.position.set(4.6, 1.4, 10.05);
  const lobbyTv = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.62, 0.06), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15 }));
  lobbyTv.position.set(4.6, 1.8, 9.92);
  lvlLobby.add(lobbyFloorTag, frontSillon, roundMesa, medallasCase, medallasTag, woodSlatWall, lobbyTv);

  // 3. West Protruding "hab 401" + "Ventas" + 2 "Baños" (Exact left side of Sketch 2/2!)
  const hab401Slab = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.28, 3.4), matWallCream);
  hab401Slab.position.set(-10.6, 0, 2.4);
  addRoomOutline(lvlLobby, -10.6, 2.4, 3.2, 3.2, 1.45, matLowWall);
  const hab401Tag = makeFloorTag('HAB. 401', '#183451', '#f2ebdd', 2.0, 0.48);
  hab401Tag.position.set(-10.6, 0.16, 2.4);

  // "Ventas" (X: -6.2, Z: +3.5) + 2 small "Baños" north of Ventas (Z: +1.6)
  addRoomOutline(lvlLobby, -6.2, 3.5, 3.4, 2.4, 1.25, matLowWall);
  const ventasTag = makeFloorTag('VENTAS', '#183451', '#f2ebdd', 1.9, 0.45);
  ventasTag.position.set(-6.2, 0.16, 3.5);
  addRoomOutline(lvlLobby, -7.0, 1.7, 1.7, 1.2, 1.25, matLowWall);
  addRoomOutline(lvlLobby, -5.3, 1.7, 1.7, 1.2, 1.25, matLowWall);
  lvlLobby.add(hab401Slab, hab401Tag, ventasTag);

  // 4. Front Exterior Facade Strip (Z = +10.25 — clean architectural scale!)
  const facadeGrp = new THREE.Group();
  const signSalon  = makeBannerSign('Salón Estefanía', 'EVENTOS', '#cbd5e1', '#1e293b', '#94a3b8', 2.8, 0.68);
  signSalon.position.set(-5.8, 2.95, 10.32);
  const signHotel  = makeBannerSign('HOTEL ELIZABETH', 'CIUDAD DEPORTIVA', '#e2e8f0', '#0f172a', '#b89555', 3.2, 0.75);
  signHotel.position.set(-0.8, 2.95, 10.32);
  const signFuente = makeBannerSign('La Fuente', 'RESTAURANT', '#d6c7b2', '#29170b', '#b89555', 2.6, 0.68);
  signFuente.position.set(3.4, 2.95, 10.32);
  const signCava   = makeBannerSign('La Cava de Zoe', 'CAFÉ & BAR', '#e7d8c3', '#3b1d0e', '#f59e0b', 2.8, 0.68);
  signCava.position.set(6.8, 2.95, 10.32);
  facadeGrp.add(signSalon, signHotel, signFuente, signCava);

  for (let bx = 2.0; bx <= 8.4; bx += 0.65) {
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
    bulb.position.set(bx, 2.45 + Math.sin(bx * 1.5) * 0.06, 10.55);
    facadeGrp.add(bulb);
  }
  const frontHedge = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.65, 0.45), new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.9 }));
  frontHedge.position.set(5.2, 0.45, 10.75);
  facadeGrp.add(frontHedge);
  tagGroup(facadeGrp, 'he_parking_facade');
  lvlLobby.add(facadeGrp);

  // =========================================================================
  // HOTSPOT 1 (he_reception): SPACIOUS CURVED RECEPTION + 3-TIER SOFFIT + OFICINA GERENTE + ADJACENT RACK / GUARDA EQUIPAJE / CASILLEROS!
  //   Exact Center-South position from Sketch 2/2 (X: -1.6, Z: +4.4) with wide walking space in front!
  // =========================================================================
  const recGrp = new THREE.Group();

  // Curved Mahogany Counter facing South into the wide Lobby
  const curvedCounter = new THREE.Mesh(
    new THREE.CylinderGeometry(1.85, 1.85, 1.05, 28, 1, false, -Math.PI * 0.36, Math.PI * 0.72),
    matMahogany
  );
  curvedCounter.position.set(-1.6, 0.66, 3.6);
  const counterTop = new THREE.Mesh(
    new THREE.CylinderGeometry(1.94, 1.94, 0.08, 28, 1, false, -Math.PI * 0.37, Math.PI * 0.74),
    new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.25 })
  );
  counterTop.position.set(-1.6, 1.22, 3.6);
  const hpPrinter = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.38, 0.46), matWhiteSteel);
  hpPrinter.position.set(-1.6, 0.46, 4.95);

  // Overhead 3-Tier Curved Oval Soffit (Royal Blue, Gold, White — zero Christmas wreath!)
  const soffitBlue  = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.18, 28, 1, false, -Math.PI * 0.4, Math.PI * 0.8), matRoyalBlue);
  soffitBlue.position.set(-1.6, 3.18, 3.6);
  const soffitGold  = new THREE.Mesh(new THREE.CylinderGeometry(1.96, 1.96, 0.13, 28, 1, false, -Math.PI * 0.4, Math.PI * 0.8), new THREE.MeshStandardMaterial({ color: 0xd97706 }));
  soffitGold.position.set(-1.6, 3.02, 3.6);
  const soffitWhite = new THREE.Mesh(new THREE.CylinderGeometry(2.02, 2.02, 0.15, 28, 1, false, -Math.PI * 0.4, Math.PI * 0.8), matWhiteSteel);
  soffitWhite.position.set(-1.6, 2.86, 3.6);

  // Royal-Blue Back Wall + CCTV Monitor + Glass Room-Rates Sign + Yellow Certificate Pillar
  const recBackWall = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.8, 0.18), matRoyalBlue);
  recBackWall.position.set(-1.6, 1.54, 3.35);
  const cctvMon = new THREE.Mesh(
    new THREE.BoxGeometry(0.88, 0.54, 0.05),
    new THREE.MeshBasicMaterial({ map: makeCardTex('#091322', '#0284c7', 'CCTV 9-CAM · 3 MONTHS', ['CAM01 Lobby   CAM02 Rec', 'CAM03 Parking CAM04 Bar', 'CAM05 Floor1  CAM06 Roof'], '#ffffff') })
  );
  cctvMon.position.set(-2.35, 2.25, 3.48);
  const glassRates = makeBannerSign('HOTEL ELIZABETH', 'TARIFAS · CHECK-IN 15H', '#e0f2fe', '#0f172a', '#38bdf8', 1.55, 0.65);
  glassRates.position.set(-0.95, 2.15, 3.48);
  const yellowPillar = new THREE.Mesh(new THREE.BoxGeometry(0.58, 2.95, 0.34), matWallYellow);
  yellowPillar.position.set(-3.25, 1.62, 4.35);

  // 2 Black Reception Monitors on Counter
  const recMon1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.46, 0.05),
    new THREE.MeshBasicMaterial({ map: makeCardTex('#101b29', '#b89555', 'RESERVATIO · RECEPTION', ['9 Staff · 14 Data Nodes', 'Open Access · NO UPS', 'Totalplay / Megacable', 'Click to Inspect!'], '#111111') })
  );
  recMon1.position.set(-1.7, 1.52, 5.38);
  const recMon2 = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.4, 0.05), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
  recMon2.position.set(-0.55, 1.48, 5.05);
  recMon2.rotation.y = -0.48;

  recGrp.add(curvedCounter, counterTop, hpPrinter, soffitBlue, soffitGold, soffitWhite, recBackWall, cctvMon, glassRates, yellowPillar, recMon1, recMon2);

  // Adjacent Partitioned Nook immediately RIGHT of Reception (Sketch 2/2: "Rack" + "guarda equipaje" + "Casilleros"!)
  addRoomOutline(recGrp, 1.45, 4.2, 2.4, 2.4, 1.45, matLowWall);
  const recRack = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.85, 0.55), new THREE.MeshStandardMaterial({ color: 0x111827 }));
  recRack.position.set(0.72, 1.06, 4.85);
  const totalplayOnt = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.34), matWhiteSteel);
  totalplayOnt.position.set(0.72, 2.05, 4.85);
  for (let i = 0; i < 4; i++) {
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    led.position.set(0.56 + i * 0.1, 2.08, 5.04);
    recGrp.add(led);
    animated.leds.push(led);
  }
  const recLockers = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.65, 0.45), new THREE.MeshStandardMaterial({ color: 0x64748b }));
  recLockers.position.set(1.55, 0.96, 3.35);
  const rackTag = makeFloorTag('RACK / EQUIPAJE', '#1e293b', '#38bdf8', 2.1, 0.44);
  rackTag.position.set(1.45, 0.16, 4.2);

  // "Oficina gerente" immediately behind (North of) Reception (Sketch 2/2: X: -1.2, Z: +2.0)
  addRoomOutline(recGrp, -1.2, 2.0, 5.8, 2.1, 1.25, matLowWall);
  const mgrTag = makeFloorTag('OFICINA GERENTE', '#183451', '#f2ebdd', 2.4, 0.46);
  mgrTag.position.set(-1.2, 0.16, 2.0);
  recGrp.add(recRack, totalplayOnt, recLockers, rackTag, mgrTag);

  tagGroup(recGrp, 'he_reception');
  lvlLobby.add(recGrp);

  // =========================================================================
  // MIDDLE SECTION OF GROUND FLOOR (Sketch 2/2: Z: -10.0..+0.8 -> 10.8m deep!):
  //   Left:   "Salón de eventos" (X: -8.8..-3.8)
  //   Center: "Terraza planta baja" 4-Story Atrium Lounge (X: -3.6..+3.2)
  //   Right:  "Comedor" (La Fuente / La Cava de Zoe, X: +3.2..+7.6) + "Baños" on far right (X: +7.6..+8.9)
  // =========================================================================
  addRoomOutline(lvlLobby, -6.2, -3.8, 4.8, 9.2, 1.35, matLowWall);
  const salonTag = makeFloorTag('SALÓN DE EVENTOS ESTEFANÍA', '#183451', '#f2ebdd', 3.4, 0.56);
  salonTag.position.set(-6.2, 0.16, -3.8);
  lvlLobby.add(salonTag);

  // Central 4-Story Indoor Atrium Lounge ("Terraza planta baja" — he_atrium_up.jpg!)
  const atriumTile = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.05, 8.4), matAtriumTile);
  atriumTile.position.set(-0.2, 0.15, -2.5);
  const whiteLeather = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
  [[-1.9, -1.2], [1.5, -1.2], [-1.9, -3.8], [1.5, -3.8]].forEach(([lx, lz]) => {
    const chair = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 0.95), whiteLeather);
    chair.position.set(lx, 0.52, lz);
    lvlLobby.add(chair);
  });
  const whiteCoffeeTbl = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.45, 1.15), whiteLeather);
  whiteCoffeeTbl.position.set(-0.2, 0.38, -2.5);
  const atriumPainting = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.85, 1.35), new THREE.MeshStandardMaterial({ color: 0xb45309, emissive: 0x0e7490, emissiveIntensity: 0.35 }));
  atriumPainting.position.set(-3.55, 1.95, -2.5);
  const restaurantGlassWall = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.8, 8.2), matGlassBlue);
  restaurantGlassWall.position.set(3.2, 1.55, -2.5);
  const atriumTag = makeFloorTag('TERRAZA P.B. (ATRIO)', '#183451', '#fef08a', 3.0, 0.56);
  atriumTag.position.set(-0.2, 0.18, -0.2);
  lvlLobby.add(atriumTile, whiteCoffeeTbl, atriumPainting, restaurantGlassWall, atriumTag);

  // Right-edge "Baños" alongside Comedor (Sketch 2/2 far right!)
  addRoomOutline(lvlLobby, 8.25, -3.8, 1.3, 8.8, 1.35, matLowWall);

  // =========================================================================
  // HOTSPOT 2 (he_phones_safety): "COMEDOR" (LA FUENTE + LA CAVA DE ZOE BAR, Ext 164), NORTH "COCINA" (Ext 404) & PANASONIC TELEPHONY / SAFETY!
  // =========================================================================
  const telSafetyGrp = new THREE.Group();

  // La Fuente Restaurant (X: +3.3..+7.5, Z: -8.2..-1.2) — plenty of spacing between red/orange tables!
  const blueRestWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.8, 7.6), matRoyalBlue);
  blueRestWall.position.set(7.55, 1.54, -4.6);
  [[5.4, -3.2], [5.4, -6.2]].forEach(([cx, cz]) => {
    const dCol = new THREE.Mesh(new THREE.BoxGeometry(0.48, 2.85, 0.48), new THREE.MeshStandardMaterial({ color: 0x1c100b }));
    dCol.position.set(cx, 1.56, cz);
    const sconce = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.3, 0.16), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    sconce.position.set(cx - 0.28, 2.2, cz);
    telSafetyGrp.add(dCol, sconce);
  });
  [[4.3, -2.6], [6.5, -2.6], [4.3, -5.2], [6.5, -5.2]].forEach(([tx, tz]) => {
    const tbl = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.74, 1.25), matRedCloth);
    tbl.position.set(tx, 0.51, tz);
    const overlay = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.025, 0.85), matOrangeCloth);
    overlay.rotation.y = Math.PI / 4;
    overlay.position.set(tx, 0.9, tz);
    telSafetyGrp.add(tbl, overlay);
  });
  const buffetLine = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.95, 0.72), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.7, roughness: 0.25 }));
  buffetLine.position.set(5.4, 0.62, -7.8);
  const comedorTag = makeFloorTag('COMEDOR LA FUENTE (164)', '#183451', '#fef08a', 3.0, 0.54);
  comedorTag.position.set(5.4, 0.16, -3.9);

  // La Cava de Zoe Café & Bar (X: +3.6..+7.5, Z: +0.2..+3.8)
  const barCounter = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.05, 0.65), matMahogany);
  barCounter.position.set(5.6, 0.66, 1.1);
  const bottleRack = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.35, 0.24), new THREE.MeshStandardMaterial({ color: 0x451a03, emissive: 0xd97706, emissiveIntensity: 0.35 }));
  bottleRack.position.set(5.6, 1.65, 0.45);
  [[4.6, 2.6], [6.4, 2.9]].forEach(([mx, mz]) => {
    const cafeTbl = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.72, 18), new THREE.MeshStandardMaterial({ color: 0xbca37f }));
    cafeTbl.position.set(mx, 0.5, mz);
    telSafetyGrp.add(cafeTbl);
  });
  telSafetyGrp.add(blueRestWall, buffetLine, comedorTag, barCounter, bottleRack);

  // North Protruding "Cocina" (Sketch 2/2 top-right: X: +0.4..+9.0, Z: -15.4..-10.3 -> 8.6m x 5.1m!)
  const cocinaSlab = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.28, 5.2), matConcrete);
  cocinaSlab.position.set(4.7, 0, -12.9);
  lvlLobby.add(cocinaSlab);
  addRoomOutline(telSafetyGrp, 4.7, -12.9, 8.4, 5.0, 1.45, matLowWall);
  const kitchenLine1 = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.96, 1.15), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.65, roughness: 0.3 }));
  kitchenLine1.position.set(4.7, 0.62, -13.8);
  const kitchenLine2 = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.96, 1.05), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.65, roughness: 0.3 }));
  kitchenLine2.position.set(4.7, 0.62, -11.6);
  const cocinaTag = makeFloorTag('COCINA PRINCIPAL · EXT. 404', '#183451', '#facc15', 3.4, 0.58);
  cocinaTag.position.set(4.7, 0.16, -12.7);

  // Panasonic Phones + Silent Panic Button + Fire Alarm Bell Station
  const deskPhone = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.28), matWhiteSteel);
  deskPhone.position.set(-2.75, 1.32, 4.75);
  const panicBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 14), new THREE.MeshBasicMaterial({ color: 0xd91e2b }));
  panicBtn.rotation.x = Math.PI / 2;
  panicBtn.position.set(-2.75, 1.02, 5.15);
  const fireStation = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.09), new THREE.MeshStandardMaterial({ color: 0xd91e2b }));
  fireStation.position.set(-3.25, 2.05, 4.55);
  animated.alarmLight = fireStation;
  telSafetyGrp.add(kitchenLine1, kitchenLine2, cocinaTag, deskPhone, panicBtn, fireStation);

  tagGroup(telSafetyGrp, 'he_phones_safety');
  lvlLobby.add(telSafetyGrp);

  // =========================================================================
  // LEVEL 1: 1ST FLOOR (Sketch 3/7: U-Shaped "Habitaciones", Bottom-Left "Contadora" Office & Weak Wi-Fi Room 119)
  // =========================================================================
  buildCourtyardUFloor(lvlFloor1, '1.ER PISO · HABITACIONES');

  const wifiFloorGrp = new THREE.Group();
  const contadoraRoom = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.65, 2.4), new THREE.MeshStandardMaterial({ color: 0x1e3a5f }));
  contadoraRoom.position.set(-7.1, 0.95, 5.6);
  const contTag = makeFloorTag('CONTADORA (SSID)', '#1e3a5f', '#fde047', 2.4, 0.5);
  contTag.position.set(-7.1, 1.82, 5.6);
  wifiFloorGrp.add(contadoraRoom, contTag);

  const unifiAp1 = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.07, 20), matWhiteSteel);
  unifiAp1.position.set(-3.8, 2.25, 4.2);
  wifiFloorGrp.add(unifiAp1);
  [1, 2, 3].forEach(r => {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.72 * r, 0.72 * r + 0.08, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.42 / r })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(-3.8, 2.2 - r * 0.08, 4.2);
    wifiFloorGrp.add(ring);
    animated.wifiRings.push(ring);
  });

  const room119Highlight = new THREE.Mesh(new THREE.BoxGeometry(3.5, 1.55, 2.8), new THREE.MeshStandardMaterial({ color: 0x7f1d1d, transparent: true, opacity: 0.72 }));
  room119Highlight.position.set(6.6, 0.9, -5.2);
  const weakBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 14), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
  weakBeacon.position.set(6.6, 2.15, -5.2);
  animated.weakSignalBeacon = weakBeacon;
  const r119Tag = makeFloorTag('HAB. 119 · WI-FI DÉBIL', '#7f1d1d', '#fde047', 2.8, 0.55);
  r119Tag.position.set(6.6, 1.72, -5.2);
  wifiFloorGrp.add(room119Highlight, weakBeacon, r119Tag);

  tagGroup(wifiFloorGrp, 'he_wifi_room119');
  lvlFloor1.add(wifiFloorGrp);

  // =========================================================================
  // LEVEL 2 & LEVEL 3: 2ND & 3RD FLOORS (Sketches 4/7 & 5/7)
  // =========================================================================
  buildCourtyardUFloor(lvlFloor2, '2.º PISO · HABITACIONES');
  buildCourtyardUFloor(lvlFloor3, '3.ER PISO · EQUIPO RED');

  const f3Cab = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.35, 0.72), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  f3Cab.position.set(-6.4, 0.8, 3.8);
  tagGroup(f3Cab, 'he_wifi_room119');
  lvlFloor3.add(f3Cab);

  // =========================================================================
  // LEVEL 4: ROOFTOP / AZOTEA (Sketch 6/7 + White Steel Truss Pergola & Illuminated Sign!)
  // =========================================================================
  const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(18.0, 0.26, 20.6), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 }));
  lvlRoof.add(roofSlab);

  // Rooftop Elevator Machine/Landing Penthouse ("Elevador" bottom-left of Sketch 6/7!)
  addElevatorPortal(lvlRoof, 'AZOTEA');

  // White Steel Truss Pergola Frame + Left Rooftop Tower Sign (he_facade_front.jpg!)
  const trussGrp = new THREE.Group();
  for (let tx = -4.2; tx <= 7.8; tx += 2.4) {
    const postF = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.35, 0.12), matWhiteSteel); postF.position.set(tx, 1.3, 9.6);
    const postB = postF.clone(); postB.position.set(tx, 1.3, 3.4);
    const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 6.4), matWhiteSteel); crossBeam.position.set(tx, 2.45, 6.5);
    trussGrp.add(postF, postB, crossBeam);
  }
  const frontTrussTop = new THREE.Mesh(new THREE.BoxGeometry(12.4, 0.24, 0.12), matWhiteSteel);
  frontTrussTop.position.set(1.8, 2.45, 9.6);
  const roofTower = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.6, 2.8), new THREE.MeshStandardMaterial({ color: 0x111827 }));
  roofTower.position.set(-6.8, 1.45, 8.6);
  const roofSign = makeBannerSign('HOTEL ELIZABETH', 'AGUASCALIENTES', '#ffffff', '#0f172a', '#38bdf8', 3.4, 1.05);
  roofSign.position.set(-6.6, 3.35, 9.4);
  roofSign.rotation.y = 0.32;
  trussGrp.add(frontTrussTop, roofTower, roofSign);
  tagGroup(trussGrp, 'he_parking_facade');
  lvlRoof.add(trussGrp);

  // Central Atrium Skylight ("Tragaluz arriba de terraza de planta baja")
  const skylight = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.45, 8.6), matGlassBlue);
  skylight.position.set(-0.2, 0.36, -2.5);
  const skyTag = makeFloorTag('TRAGALUZ ATRIO CENTRAL', '#0369a1', '#e0f2fe', 3.4, 0.6);
  skyTag.position.set(-0.2, 0.62, -2.5);
  lvlRoof.add(skylight, skyTag);

  // North Row of Rooftop Rooms (Sketch 6/7: "Mantenimiento", "Comedor camaristas", "Lavandería" + "Routers"!)
  const mantRoom = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.1, 3.4), new THREE.MeshStandardMaterial({ color: 0x334155 }));
  mantRoom.position.set(-6.1, 1.18, -8.2);
  const mantTag = makeFloorTag('MANTENIMIENTO', '#1e293b', '#e2e8f0', 2.6, 0.5);
  mantTag.position.set(-6.1, 2.26, -8.2);
  const camRoom = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.95, 3.0), new THREE.MeshStandardMaterial({ color: 0x64748b }));
  camRoom.position.set(-1.1, 1.1, -8.2);
  const camTag = makeFloorTag('COMEDOR CAMARISTAS', '#334155', '#e2e8f0', 2.8, 0.48);
  camTag.position.set(-1.1, 2.1, -8.2);
  lvlRoof.add(mantRoom, mantTag, camRoom, camTag);

  const laundryGrp = new THREE.Group();
  const laundryShell = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.2, 3.8), new THREE.MeshStandardMaterial({ color: 0x1e3a5f, transparent: true, opacity: 0.58 }));
  laundryShell.position.set(5.1, 1.22, -8.0);
  // Open 2-Post Rack inside Laundry "Routers" Corner (exact match to Sketch 6/7 & image5.jpg!)
  const routersCorner = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.05, 1.45), new THREE.MeshStandardMaterial({ color: 0xd97706, emissive: 0x92400e, emissiveIntensity: 0.35 }));
  routersCorner.position.set(7.3, 1.18, -6.9);
  const lndTag = makeFloorTag('LAVANDERÍA (163) · ROUTERS', '#92400e', '#fef08a', 3.4, 0.58);
  lndTag.position.set(5.1, 2.35, -8.0);
  laundryGrp.add(laundryShell, routersCorner, lndTag);

  tagGroup(laundryGrp, 'he_laundry_routers');
  lvlRoof.add(laundryGrp);

  // =========================================================================
  // LEVEL 5: FLOATING CLOUD SAAS ARCHITECTURE (Reservatio, GoDaddy, Zoho Mail)
  // =========================================================================
  const cloudGrp = new THREE.Group();
  [
    { x: -5.2, title: 'RESERVATIO CLOUD', lines: ['Bookings & Cloud DB', 'Local + Cloud Backup', 'HTTPS / TLS 1.3 Sync'], clr: '#b89555' },
    { x:  0.0, title: 'GODADDY HOSTING',  lines: ['hoteleselizabeth.com', 'NVMe SSD · Free SSL', 'cPanel · MySQL · 99.9%'], clr: '#22c55e' },
    { x:  5.2, title: 'ZOHO MAIL SUITE',  lines: ['IMAP 993 / POP3 995', 'SMTP SSL 465 / 587', 'SPF · DKIM · DMARC'], clr: '#38bdf8' }
  ].forEach(cc => {
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 1.75, 0.22),
      new THREE.MeshBasicMaterial({ map: makeCardTex('#0f1a28', cc.clr, cc.title, cc.lines, '#111111') })
    );
    card.position.set(cc.x, 0, -2.5);
    cloudGrp.add(card);
  });
  tagGroup(cloudGrp, 'he_cloud_saas');
  lvlCloud.add(cloudGrp);

  // Vertical Backbone Riser & WAN Cloud Tubes
  const riserCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.72, 2.05, 4.85),
    new THREE.Vector3(-3.8, 6.1, 4.2),
    new THREE.Vector3(-6.4, 11.9, 3.8),
    new THREE.Vector3(7.3, 15.85, -6.9)
  ]);
  const wanCloudCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.72, 2.05, 4.85),
    new THREE.Vector3(0.0, 10.5, 0.8),
    new THREE.Vector3(-5.2, 19.0, -2.5)
  ]);
  [riserCurve, wanCloudCurve].forEach(crv => {
    root.add(new THREE.Mesh(new THREE.TubeGeometry(crv, 36, 0.045, 6, false), new THREE.MeshStandardMaterial({ color: 0xb89555, transparent: true, opacity: 0.6 })));
  });
  animated.orderPaths = [riserCurve, wanCloudCurve];

  function showUpTo(maxIdx) {
    const allLvls = [lvlParking, lvlLobby, lvlFloor1, lvlFloor2, lvlFloor3, lvlRoof, lvlCloud];
    allLvls.forEach((g, idx) => {
      g.visible = (maxIdx === 99) ? true : (idx === maxIdx || (maxIdx === 1 && idx === 0));
    });
    elevTower.visible = true;
  }

  return {
    root,
    interactables,
    animated,
    floors: [
      { id: 'all',  en: 'All 6 Levels',     es: '6 Niveles Completos',  apply: () => showUpTo(99), cam: { pos: [-22.5, 22.5, 31.0], target: [-0.5, 7.2, 0.0] } },
      { id: 'b1',   en: 'B1: Parking',      es: 'Sótano: Estacionam.',  apply: () => showUpTo(0),  cam: { pos: [-1.5, 8.5, 18.5],   target: [-0.5, -3.2, 1.0] } },
      { id: 'gf',   en: 'GF: Spacious Lobby',es: 'P.B.: Lobby y Rest.', apply: () => showUpTo(1),  cam: { pos: [-2.5, 16.5, 22.0],  target: [-0.4, 0.8, 1.2] } },
      { id: 'f1',   en: '1F: Acct & Rm119', es: '1.º: Contad. y Hab119',apply: () => showUpTo(2),  cam: { pos: [3.2, 16.5, 19.5],   target: [-0.2, 4.4, 0.0] } },
      { id: 'f2',   en: '2F: Rooms',        es: '2.º: Habitaciones',    apply: () => showUpTo(3),  cam: { pos: [3.2, 20.0, 19.5],   target: [-0.2, 8.0, 0.0] } },
      { id: 'f3',   en: '3F: Rooms & Net',  es: '3.º: Hab. y Red',      apply: () => showUpTo(4),  cam: { pos: [3.2, 23.5, 19.5],   target: [-0.2, 11.6, 0.0] } },
      { id: 'roof', en: 'Roof: Pergola/Net',es: 'Azotea: Pérgola/Red',  apply: () => { showUpTo(99); [lvlParking,lvlLobby,lvlFloor1,lvlFloor2,lvlFloor3].forEach(l=>l.visible=false); }, cam: { pos: [4.5, 27.5, 17.5], target: [0.4, 15.2, -1.5] } }
    ],
    defaultCam: { pos: [-22.5, 22.5, 31.0], target: [-0.5, 7.2, 0.0] },
    // Spacious standing viewpoint right inside the open Ground-Floor Lobby looking at Reception, Atrium & Elevator!
    nsqkRoomCam: { pos: [-1.2, 2.05, 8.4], target: [-1.2, 1.85, 3.8] }
  };
};
