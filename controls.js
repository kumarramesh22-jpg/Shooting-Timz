// SHOOTING TIMZ // Multi-Touch Mobile Joystick & Aim Controller

(function() {
  window.mobileJoy = { x: 0, y: 0 };

  // Inject Mobile Controls Styling
  const style = document.createElement('style');
  style.textContent = `
    #mob-joy-base {
      position: fixed; bottom: 88px; left: 22px; width: 112px; height: 112px;
      border-radius: 50%; background: rgba(15, 23, 42, 0.55);
      border: 2px solid rgba(56, 189, 248, 0.5);
      box-shadow: 0 0 18px rgba(0, 0, 0, 0.45);
      z-index: 25; pointer-events: auto; touch-action: none;
    }
    #mob-joy-knob {
      position: absolute; top: 34px; left: 34px; width: 40px; height: 40px;
      border-radius: 50%; background: radial-gradient(circle, #38bdf8, #0284c7);
      border: 2px solid #e0f2fe; box-shadow: 0 0 12px rgba(56, 189, 248, 0.75);
      pointer-events: none;
    }
    #mob-aim-zone {
      position: fixed; top: 75px; right: 0; width: 55vw; height: 65vh;
      z-index: 15; pointer-events: auto; touch-action: none;
    }
  `;
  document.head.appendChild(style);

  // Create Left Virtual Joystick Elements
  const base = document.createElement('div');
  base.id = 'mob-joy-base';
  const knob = document.createElement('div');
  knob.id = 'mob-joy-knob';
  base.appendChild(knob);
  document.body.appendChild(base);

  // Create Right-Side Touch Aim Pad
  const aimZone = document.createElement('div');
  aimZone.id = 'mob-aim-zone';
  document.body.appendChild(aimZone);

  // Add Jump Button next to Reload/Scope/Fire
  const btnsBar = document.querySelector('.btns');
  if (btnsBar) {
    const jmpBtn = document.createElement('button');
    jmpBtn.type = 'button';
    jmpBtn.className = 'btn-act';
    jmpBtn.innerText = 'JUMP';
    jmpBtn.ontouchstart = jmpBtn.onmousedown = e => {
      e.preventDefault();
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space' }));
    };
    btnsBar.prepend(jmpBtn);
  }

  // Multi-Touch Left Joystick Logic
  let joyTouchId = null;
  const maxR = 38;

  base.addEventListener('touchstart', e => {
    e.preventDefault();
    const t = e.changedTouches[0];
    joyTouchId = t.identifier;
    updateJoy(t);
  }, { passive: false });

  base.addEventListener('touchmove', e => {
    e.preventDefault();
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === joyTouchId) {
        updateJoy(e.changedTouches[i]);
      }
    }
  }, { passive: false });

  function resetJoy(e) {
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === joyTouchId) {
        joyTouchId = null;
        window.mobileJoy.x = 0;
        window.mobileJoy.y = 0;
        knob.style.transform = 'translate(0px, 0px)';
      }
    }
  }
  base.addEventListener('touchend', resetJoy);
  base.addEventListener('touchcancel', resetJoy);

  function updateJoy(t) {
    const rect = base.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const dx = t.clientX - cx;
    const dy = t.clientY - cy;
    const dist = Math.min(maxR, Math.hypot(dx, dy));
    const ang = Math.atan2(dy, dx);
    const nx = Math.cos(ang) * dist;
    const ny = Math.sin(ang) * dist;
    knob.style.transform = `translate(${nx}px, ${ny}px)`;
    window.mobileJoy.x = nx / maxR;
    window.mobileJoy.y = ny / maxR;
  }

  // Multi-Touch Right-Side Camera Look Logic
  let aimTouchId = null, lastAimX = 0, lastAimY = 0;

  aimZone.addEventListener('touchstart', e => {
    const t = e.changedTouches[0];
    aimTouchId = t.identifier;
    lastAimX = t.clientX;
    lastAimY = t.clientY;
  }, { passive: true });

  aimZone.addEventListener('touchmove', e => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      if (t.identifier === aimTouchId && typeof window.onMobileAim === 'function') {
        window.onMobileAim(t.clientX - lastAimX, t.clientY - lastAimY);
        lastAimX = t.clientX;
        lastAimY = t.clientY;
      }
    }
  }, { passive: true });

  function resetAim(e) {
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === aimTouchId) aimTouchId = null;
    }
  }
  aimZone.addEventListener('touchend', resetAim);
  aimZone.addEventListener('touchcancel', resetAim);
})();
