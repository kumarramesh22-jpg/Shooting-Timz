// SHOOTING TIMZ // High-Detail 3D Soldiers & Tactical Pickups Module

window.renderDetailedSoldier = function(en, draw, MESH, M4) {
  const root = M4.mul(M4.tr(en.x, 0, en.z), M4.ry(en.yaw));
  const sw = Math.sin(en.walk) * 0.55;
  const h = en.hit > 0;

  const skin   = h ? [1, 1, 1] : [0.91, 0.70, 0.54];
  const shadeSkin = h ? [1, 1, 1] : [0.80, 0.58, 0.43];
  const suit   = h ? [1, 1, 1] : en.col;
  const vest   = h ? [1, 1, 1] : [0.13, 0.17, 0.22];
  const pant   = h ? [1, 1, 1] : [0.22, 0.26, 0.32];
  const boot   = [0.07, 0.08, 0.11];
  const helmet = [0.15, 0.20, 0.17];
  const strap  = [0.10, 0.12, 0.14];

  const p = (m, tx, ty, tz, sx, sy, sz, c, rx = 0, ry = 0, em = 0) => {
    let mat = M4.mul(root, M4.tr(tx, ty, tz));
    if (ry) mat = M4.mul(mat, M4.ry(ry));
    if (rx) mat = M4.mul(mat, M4.rx(rx));
    draw(m, M4.mul(mat, M4.sc(sx, sy, sz)), c, em);
  };

  // --- TORSO, KEVLAR VEST & TACTICAL POUCHES ---
  p(MESH.cyl, 0, 0.92, 0, 0.34, 0.18, 0.24, pant);
  p(MESH.cyl, 0, 1.25, 0, 0.42, 0.52, 0.28, suit);
  p(MESH.cyl, 0, 1.27, 0.01, 0.46, 0.42, 0.32, vest);
  // Ammo pouches on chest
  p(MESH.box, -0.11, 1.18, 0.17, 0.09, 0.13, 0.05, [0.22, 0.27, 0.33]);
  p(MESH.box,  0.11, 1.18, 0.17, 0.09, 0.13, 0.05, [0.22, 0.27, 0.33]);
  // Backpack
  p(MESH.box, 0, 1.28, -0.19, 0.28, 0.34, 0.12, [0.18, 0.22, 0.20]);

  // --- NECK & REAL SCULPTED HUMAN FACE ---
  p(MESH.cyl, 0, 1.55, 0, 0.13, 0.13, 0.13, shadeSkin);
  // Cranium & Jaw
  p(MESH.sph, 0, 1.72, 0.01, 0.25, 0.30, 0.27, skin);
  p(MESH.sph, 0, 1.63, 0.03, 0.19, 0.14, 0.21, skin);
  // Nose Bridge & Tip
  p(MESH.sph, 0, 1.71, 0.145, 0.042, 0.065, 0.055, shadeSkin);
  // Eyes (Whites + Dark Pupils) & Eyebrows
  p(MESH.sph, -0.048, 1.74, 0.126, 0.036, 0.024, 0.02, [0.96, 0.96, 0.98]);
  p(MESH.sph,  0.048, 1.74, 0.126, 0.036, 0.024, 0.02, [0.96, 0.96, 0.98]);
  p(MESH.sph, -0.048, 1.74, 0.134, 0.018, 0.018, 0.015, [0.08, 0.10, 0.14]);
  p(MESH.sph,  0.048, 1.74, 0.134, 0.018, 0.018, 0.015, [0.08, 0.10, 0.14]);
  p(MESH.box, -0.048, 1.762, 0.128, 0.046, 0.012, 0.02, [0.15, 0.11, 0.08]);
  p(MESH.box,  0.048, 1.762, 0.128, 0.046, 0.012, 0.02, [0.15, 0.11, 0.08]);
  // Mouth
  p(MESH.box, 0, 1.655, 0.128, 0.055, 0.012, 0.02, [0.65, 0.35, 0.32]);
  // Ears
  p(MESH.sph, -0.125, 1.72, 0, 0.035, 0.065, 0.045, shadeSkin);
  p(MESH.sph,  0.125, 1.72, 0, 0.035, 0.065, 0.045, shadeSkin);

  // --- COMBAT HELMET, NVG MOUNT, EAR-PRO & CHIN STRAP ---
  p(MESH.sph, 0, 1.79, -0.01, 0.29, 0.23, 0.31, helmet);
  p(MESH.box, 0, 1.77, 0.12, 0.22, 0.035, 0.08, [0.12, 0.15, 0.13]); // Helmet brim
  p(MESH.box, 0, 1.82, 0.15, 0.065, 0.055, 0.045, [0.22, 0.74, 0.97], 0, 0, 0.45); // Tactical NVG mount
  // Headset Ear Cups & Chin Strap
  p(MESH.cyl, -0.145, 1.73, -0.01, 0.05, 0.08, 0.08, strap, 0, 0, 0);
  p(MESH.cyl,  0.145, 1.73, -0.01, 0.05, 0.08, 0.08, strap, 0, 0, 0);
  p(MESH.box, -0.11, 1.65, 0.04, 0.015, 0.12, 0.02, strap);
  p(MESH.box,  0.11, 1.65, 0.04, 0.015, 0.12, 0.02, strap);

  // --- ARTICULATED LEGS, KNEEPADS & COMBAT BOOTS ---
  [-0.11, 0.11].forEach((lx, idx) => {
    const ang = idx === 0 ? sw : -sw, zO = Math.sin(ang) * 0.18;
    p(MESH.cyl, lx, 0.68, zO * 0.5, 0.16, 0.42, 0.16, pant, ang * 0.6);
    p(MESH.sph, lx, 0.48, zO, 0.15, 0.14, 0.15, vest);
    p(MESH.cyl, lx, 0.28, zO, 0.14, 0.40, 0.14, pant, -ang * 0.3);
    // Combat Boots with Soles
    p(MESH.box, lx, 0.07, zO + 0.04, 0.13, 0.12, 0.26, boot);
    p(MESH.box, lx, 0.015, zO + 0.04, 0.14, 0.03, 0.27, [0.18, 0.18, 0.20]);
  });

  // --- ARMS, GLOVES & ASSAULT RIFLE ---
  p(MESH.sph, -0.25, 1.44, 0, 0.15, 0.15, 0.15, suit);
  p(MESH.sph,  0.25, 1.44, 0, 0.15, 0.15, 0.15, suit);
  p(MESH.cyl, -0.26, 1.30, 0.06, 0.12, 0.28, 0.12, suit, -0.4);
  p(MESH.cyl,  0.26, 1.30, 0.06, 0.12, 0.28, 0.12, suit, -0.4);
  p(MESH.cyl, -0.14, 1.18, 0.22, 0.10, 0.26, 0.10, skin, -1.35, 0.45);
  p(MESH.cyl,  0.18, 1.18, 0.20, 0.10, 0.24, 0.10, skin, -1.35, -0.2);
  // Tactical Gloves
  p(MESH.sph, -0.02, 1.18, 0.34, 0.08, 0.07, 0.09, boot);
  p(MESH.sph,  0.12, 1.18, 0.28, 0.08, 0.07, 0.09, boot);
  // 3D Rifle
  p(MESH.box, 0.08, 1.19, 0.28, 0.055, 0.095, 0.62, [0.09, 0.11, 0.15]);
  p(MESH.cyl, 0.08, 1.21, 0.68, 0.025, 0.32, 0.025, [0.09, 0.11, 0.15], 1.57);
};

// --- MEDKIT & ARMOR SUPPLY PICKUPS ON THE MAP ---
window.SUPPLY_CRATES = [
  { x: -10, z: 12, type: 'med', active: true },
  { x:  10, z: 12, type: 'arm', active: true },
  { x: -14, z: -12, type: 'med', active: true },
  { x:  14, z: -12, type: 'arm', active: true },
  { x:   0, z: -26, type: 'med', active: true }
];

window.updateAndRenderSupplies = function(camX, camZ, timeSec, draw, MESH, M4, onCollect) {
  window.SUPPLY_CRATES.forEach(s => {
    if (!s.active) return;
    const bobY = 0.55 + Math.sin(timeSec * 3.5 + s.x) * 0.12;
    const rot = M4.mul(M4.tr(s.x, bobY, s.z), M4.ry(timeSec * 2));
    if (s.type === 'med') {
      draw(MESH.box, M4.mul(rot, M4.sc(0.65, 0.45, 0.65)), [0.95, 0.96, 0.98], 0.2);
      draw(MESH.box, M4.mul(rot, M4.sc(0.42, 0.48, 0.16)), [0.92, 0.18, 0.18], 0.35);
      draw(MESH.box, M4.mul(rot, M4.sc(0.16, 0.48, 0.42)), [0.92, 0.18, 0.18], 0.35);
    } else {
      draw(MESH.box, M4.mul(rot, M4.sc(0.65, 0.45, 0.65)), [0.06, 0.48, 0.82], 0.3);
      draw(MESH.box, M4.mul(rot, M4.sc(0.45, 0.48, 0.45)), [0.22, 0.74, 0.97], 0.4);
    }
    if (Math.hypot(camX - s.x, camZ - s.z) < 1.8) {
      s.active = false;
      onCollect(s.type);
      setTimeout(() => { s.active = true; }, 15000);
    }
  });
};
