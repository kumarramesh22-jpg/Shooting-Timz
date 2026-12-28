// SHOOTING TIMZ // Multi-Arena 3D Map Environments (Daylight Valley, Night Ops, Desert Storm)

window.MAP_THEMES = {
  valley: {
    sky: [0.55, 0.82, 0.95],
    leftGround: [0.26, 0.56, 0.24],
    rightGround: [0.84, 0.71, 0.48],
    road: [0.42, 0.44, 0.48],
    winGlow: 0.25,
    winCol: [0.25, 0.65, 0.88]
  },
  night: {
    sky: [0.05, 0.08, 0.16],
    leftGround: [0.12, 0.15, 0.20],
    rightGround: [0.14, 0.17, 0.22],
    road: [0.08, 0.10, 0.14],
    winGlow: 0.85,
    winCol: [0.22, 0.78, 0.98]
  },
  desert: {
    sky: [0.86, 0.72, 0.52],
    leftGround: [0.85, 0.69, 0.43],
    rightGround: [0.80, 0.63, 0.38],
    road: [0.58, 0.48, 0.34],
    winGlow: 0.20,
    winCol: [0.95, 0.65, 0.22]
  }
};

window.renderSelectedMap = function(mapKey, timeSec, BUILDINGS, TREES, draw, MESH, M4) {
  const cfg = window.MAP_THEMES[mapKey] || window.MAP_THEMES.valley;

  // Ground Zones & Central Roadway
  draw(MESH.box, M4.mul(M4.tr(-40, -0.5, 0), M4.sc(80, 1, 160)), cfg.leftGround);
  draw(MESH.box, M4.mul(M4.tr( 40, -0.5, 0), M4.sc(80, 1, 160)), cfg.rightGround);
  draw(MESH.box, M4.mul(M4.tr(0, -0.48, 0), M4.sc(8, 1, 160)), cfg.road);

  // Buildings with Rooftops, Doors & Glowing Windows
  BUILDINGS.forEach(b => {
    const wallCol = mapKey === 'night' ? [0.22, 0.26, 0.34] : (mapKey === 'desert' ? [0.84, 0.72, 0.54] : b.col);
    draw(MESH.box, M4.mul(M4.tr(b.x, b.h * 0.5, b.z), M4.sc(b.w, b.h, b.d)), wallCol);
    draw(MESH.box, M4.mul(M4.tr(b.x, b.h + 0.25, b.z), M4.sc(b.w + 0.6, 0.5, b.d + 0.6)), b.roof);
    draw(MESH.box, M4.mul(M4.tr(b.x, 1.3, b.z + b.d * 0.5 + 0.03), M4.sc(1.6, 2.6, 0.1)), [0.12, 0.14, 0.18]);
    [-2.4, 2.4].forEach(wx => {
      draw(MESH.box, M4.mul(M4.tr(b.x + wx, 3.6, b.z + b.d * 0.5 + 0.03), M4.sc(1.4, 1.3, 0.1)), cfg.winCol, cfg.winGlow);
      draw(MESH.box, M4.mul(M4.tr(b.x + wx, 3.6, b.z - b.d * 0.5 - 0.03), M4.sc(1.4, 1.3, 0.1)), cfg.winCol, cfg.winGlow);
    });
  });

  // Natural Props (Trees, Streetlights, or Desert Boulders)
  TREES.forEach(t => {
    if (mapKey === 'night') {
      draw(MESH.cyl, M4.mul(M4.tr(t.x, 2.2, t.z), M4.sc(0.22, 4.4, 0.22)), [0.25, 0.30, 0.38]);
      draw(MESH.sph, M4.mul(M4.tr(t.x, 4.5, t.z), M4.sc(0.55, 0.55, 0.55)), [0.35, 0.85, 1.0], 0.9);
    } else if (mapKey === 'desert' || !t.inGrass) {
      draw(MESH.sph, M4.mul(M4.tr(t.x, 0.85, t.z), M4.sc(2.5, 1.7, 2.1)), [0.68, 0.54, 0.36]);
    } else {
      draw(MESH.cyl, M4.mul(M4.tr(t.x, 1.4, t.z), M4.sc(0.45, 2.8, 0.45)), [0.42, 0.26, 0.14]);
      draw(MESH.sph, M4.mul(M4.tr(t.x, 3.6, t.z), M4.sc(2.6, 2.8, 2.6)), [0.16, 0.45, 0.18]);
    }
  });

  // Objective Golden Extraction Beacon
  const pulse = 0.6 + Math.sin(timeSec * 4) * 0.3;
  draw(MESH.cyl, M4.mul(M4.tr(0, 0.15, -45), M4.sc(4.2, 0.3, 4.2)), [0.96, 0.72, 0.12], 0.45);
  draw(MESH.cyl, M4.mul(M4.tr(0, 12, -45), M4.sc(0.7, 24, 0.7)), [0.98, 0.82, 0.22], pulse);
};
