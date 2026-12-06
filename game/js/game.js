'use strict';
(function () {
  const cv = document.getElementById('game');
  RENDER.init(cv);
  const s = SIM.create();
  const inp = { up: false, down: false, left: false, right: false, fire: false, mouseFire: false, weaponKey: false, kick: false, aimX: 0, aimY: 0 };
  const keys = {};
  function sync() {
    inp.up = !!(keys.KeyW || keys.ArrowUp); inp.down = !!(keys.KeyS || keys.ArrowDown);
    inp.left = !!(keys.KeyA || keys.ArrowLeft); inp.right = !!(keys.KeyD || keys.ArrowRight);
    inp.fire = !!keys.Space; inp.mouseFire = mouse.down;
  }
  window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if (e.code === 'KeyQ') inp.weaponKey = true;
    if (e.code === 'KeyK' || e.code === 'KeyV' || e.code === 'ShiftLeft') inp.kick = true;
    if (e.code === 'Enter' && (s.phase === 'title' || s.phase === 'win' || s.phase === 'lose')) SIM.start(s);
    sync();
  });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; sync(); });
  const mouse = { down: false };
  cv.addEventListener('mousemove', (e) => {
    const r = cv.getBoundingClientRect();
    inp.aimX = (e.clientX - r.left) * (480 / r.width);
    inp.aimY = (e.clientY - r.top) * (640 / r.height);
  });
  cv.addEventListener('mousedown', () => { mouse.down = true; sync(); });
  window.addEventListener('mouseup', () => { mouse.down = false; sync(); });
  function title() {
    RENDER.draw({ s: null }, 0);
    const ctx = cv.getContext('2d');
    ctx.fillStyle = 'rgba(6,8,14,0.82)'; ctx.fillRect(0, 0, 480, 640);
    ctx.fillStyle = '#42a5f5'; ctx.font = 'bold 34px monospace'; ctx.textAlign = 'center';
    ctx.fillText('DUKE', 240, 190);
    ctx.fillStyle = '#ffd54f'; ctx.font = 'bold 15px monospace';
    ctx.fillText('CRITICAL MASS', 240, 216);
    ctx.fillStyle = '#b0bec5'; ctx.font = '11px monospace';
    ctx.fillText('debug-build tribute · DNCM 0.9.5219', 240, 240);
    ctx.fillStyle = '#eceff1'; ctx.font = '12px monospace';
    ['WASD move · mouse aim · SPACE/click fire · K kick', 'Q weapon: pistol / shotgun / chaingun', '5 waves — last one is the BRUTE KING', 'ENTER start'].forEach((l, i) => ctx.fillText(l, 240, 310 + i * 24));
  }
  function overlay(t, sub, color) {
    const ctx = cv.getContext('2d');
    ctx.fillStyle = 'rgba(6,8,14,0.7)'; ctx.fillRect(0, 230, 480, 180);
    ctx.fillStyle = color; ctx.font = 'bold 24px monospace'; ctx.textAlign = 'center';
    ctx.fillText(t, 240, 290); ctx.fillStyle = '#eceff1'; ctx.font = '14px monospace';
    ctx.fillText(sub, 240, 325); ctx.fillStyle = '#ffd54f'; ctx.font = '12px monospace';
    ctx.fillText('ENTER', 240, 355);
  }
  let last = performance.now();
  function frame(now) {
    const dt = (now - last) / 1000; last = now;
    if (s.phase === 'title') title();
    else {
      SIM.step(s, inp, dt); RENDER.draw(s, dt);
      if (s.phase === 'win') overlay('IT\'S DONE', `SCORE ${s.score}`, '#66bb6a');
      if (s.phase === 'lose') overlay('GAME OVER', `SCORE ${s.score}`, '#ef5350');
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
