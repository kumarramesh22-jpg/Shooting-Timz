// SHOOTING TIMZ // Grenades, Combo Streaks & Drone Airstrike Module

(function() {
  window.grenades = [];
  window.explosions = [];
  window.comboCount = 0;
  window.comboTimer = null;
  let grenadeStock = 3;
  let airstrikeReady = false;

  // Inject Combo & Airstrike UI
  const ui = document.createElement('div');
  ui.innerHTML = `
    <div id="combo-banner" style="position:fixed;top:102px;left:50%;transform:translateX(-50%);
      background:linear-gradient(90deg,#f97316,#ef4444);padding:4px 16px;border-radius:16px;
      font-weight:900;font-size:12px;letter-spacing:1px;display:none;z-index:20;
      box-shadow:0 4px 14px rgba(239,68,68,0.5);">2X STREAK!</div>
  `;
  document.body.appendChild(ui);

  // Add Grenade & Airstrike Buttons to Action Bar
  const btns = document.querySelector('.btns');
  if (btns) {
    const gBtn = document.createElement('button');
    gBtn.type = 'button';
    gBtn.id = 'btn-grenade';
    gBtn.className = 'btn-act';
    gBtn.innerText = 'BOMB 3';
    gBtn.onclick = () => window.throwGrenade && window.throwGrenade();
    btns.prepend(gBtn);

    const airBtn = document.createElement('button');
    airBtn.type = 'button';
    airBtn.id = 'btn-airstrike';
    airBtn.className = 'btn-act';
    airBtn.style.display = 'none';
    airBtn.style.background = 'radial-gradient(circle, #f59e0b, #b45309)';
    airBtn.style.borderColor = '#fde68a';
    airBtn.innerText = 'DRONE';
    airBtn.onclick = () => window.callDroneStrike && window.callDroneStrike();
    btns.prepend(airBtn);
  }

  // Keyboard Shortcuts: G = Throw Grenade, X = Call Drone Strike
  window.addEventListener('keydown', e => {
    if (e.code === 'KeyG' && window.throwGrenade) window.throwGrenade();
    if (e.code === 'KeyX' && window.callDroneStrike) window.callDroneStrike();
  });

  window.registerStrikeCombo = function(addFeed) {
    window.comboCount++;
    clearTimeout(window.comboTimer);
    const banner = document.getElementById('combo-banner');
    if (window.comboCount >= 2 && banner) {
      banner.innerText = `${window.comboCount}X MULTI-STRIKE!`;
      banner.style.display = 'block';
    }
    // Unlock Drone Strike every 4 kills
    if (window.comboCount >= 4 && !airstrikeReady) {
      airstrikeReady = true;
      const airBtn = document.getElementById('btn-airstrike');
      if (airBtn) airBtn.style.display = 'block';
      if (addFeed) addFeed('DRONE STRIKE UNLOCKED! PRESS [X] OR DRONE');
    }
    window.comboTimer = setTimeout(() => {
      window.comboCount = 0;
      if (banner) banner.style.display = 'none';
    }, 4500);
  };

  window.setupGrenades = function(getPlayerState, sfx) {
    window.throwGrenade = function() {
      if (grenadeStock <= 0) return;
      grenadeStock--;
      const gBtn = document.getElementById('btn-grenade');
      if (gBtn) gBtn.innerText = `BOMB ${grenadeStock}`;
      const { camX, camY, camZ, yaw, pitch } = getPlayerState();
      const spd = 0.42;
      window.grenades.push({
        x: camX, y: camY - 0.2, z: camZ,
        vx: -Math.sin(yaw) * Math.cos(pitch) * spd,
        vy: Math.sin(pitch) * spd + 0.16,
        vz: -Math.cos(yaw) * Math.cos(pitch) * spd,
        fuse: 95
      });
      if (sfx) sfx(420, 260, 0.12, 'triangle', 0.12);
    };

    window.callDroneStrike = function() {
      if (!airstrikeReady) return;
      airstrikeReady = false;
      const airBtn = document.getElementById('btn-airstrike');
      if (airBtn) airBtn.style.display = 'none';
      const { camX, camZ, yaw } = getPlayerState();
      const targetX = camX - Math.sin(yaw) * 16;
      const targetZ = camZ - Math.cos(yaw) * 16;
      for (let i = 0; i < 4; i++) {
        window.grenades.push({
          x: targetX + (Math.random() - 0.5) * 8,
          y: 18 + i * 3,
          z: targetZ + (Math.random() - 0.5) * 8,
          vx: 0, vy: -0.45, vz: 0,
          fuse: 45 + i * 10
        });
      }
      if (sfx) sfx(600, 140, 0.4, 'sawtooth', 0.16);
    };
  };

  window.updateAndRenderFeatures = function(enemies, onBlastDamage, draw, MESH, M4, sfx) {
    // Update & Render Thrown Grenades
    for (let i = window.grenades.length - 1; i >= 0; i--) {
      const g = window.grenades[i];
      g.x += g.vx; g.y += g.vy; g.z += g.vz;
      g.vy -= 0.011;
      if (g.y <= 0.16) { g.y = 0.16; g.vy *= -0.45; g.vx *= 0.72; g.vz *= 0.72; }
      draw(MESH.sph, M4.mul(M4.tr(g.x, g.y, g.z), M4.sc(0.24, 0.28, 0.24)), [0.18, 0.28, 0.18]);
      g.fuse--;
      if (g.fuse <= 0) {
        window.explosions.push({ x: g.x, y: 0.5, z: g.z, r: 0.5, life: 18 });
        if (sfx) sfx(130, 35, 0.35, 'sawtooth', 0.22);
        onBlastDamage(g.x, g.z, 7.5, 130);
        window.grenades.splice(i, 1);
      }
    }

    // Render Expanding Fireball Explosions
    for (let i = window.explosions.length - 1; i >= 0; i--) {
      const ex = window.explosions[i];
      ex.r += 0.42;
      ex.life--;
      draw(MESH.sph, M4.mul(M4.tr(ex.x, ex.y, ex.z), M4.sc(ex.r, ex.r * 0.75, ex.r)), [0.98, 0.45, 0.12], 0.85);
      if (ex.life <= 0) window.explosions.splice(i, 1);
    }
  };
})();
