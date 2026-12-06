'use strict';
// Duke Nukem: Critical Mass tribute — sci-fi arena renderer.
const RENDER = (() => {
  const D = DATA, W = D.WORLD.w, H = D.WORLD.h;
  let ctx;
  function init(cv) { ctx = cv.getContext('2d'); }
  let scroll = 0;
  function terrain(dt) {
    scroll += dt * 20;
    ctx.fillStyle = '#2b2f3a'; ctx.fillRect(0, 0, W, H); // sci-fi metal floor
    ctx.strokeStyle = '#3a4152'; ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    // hazard stripes top
    ctx.fillStyle = '#f9a825';
    for (let x = 0; x < W; x += 24) { ctx.save(); ctx.translate(x, 26); ctx.rotate(0.5); ctx.fillRect(0, -4, 12, 8); ctx.restore(); }
    // scattered crates
    ctx.fillStyle = '#4e5a68';
    for (let i = 0; i < 10; i++) {
      const cx = (i * 97 + scroll * 0.1) % W, cy = 80 + ((i * 83) % (H - 140));
      ctx.fillRect(cx, cy, 18, 18); ctx.strokeStyle = '#2a3140'; ctx.strokeRect(cx, cy, 18, 18);
    }
  }
  function draw(s, dt) {
    terrain(dt);
    const st = s.s; if (!st) return;
    const shx = st.shake ? (Math.random() - 0.5) * st.shake : 0;
    const shy = st.shake ? (Math.random() - 0.5) * st.shake : 0;
    ctx.save(); ctx.translate(shx, shy);
    for (const u of st.powerups) {
      ctx.globalAlpha = Math.min(1, u.t / 2);
      ctx.fillStyle = u.color; ctx.beginPath(); ctx.arc(u.x, u.y, 8, 0, 7); ctx.fill();
      ctx.fillStyle = '#000'; ctx.font = '8px monospace'; ctx.textAlign = 'center';
      ctx.fillText(u.label, u.x, u.y + 3); ctx.globalAlpha = 1;
    }
    for (const b of st.bullets) {
      ctx.strokeStyle = b.friendly ? '#ffd54f' : '#ff5252'; ctx.lineWidth = b.friendly ? 2 : 2.5;
      ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - b.vx * 0.025, b.y - b.vy * 0.025); ctx.stroke();
    }
    for (const e of st.enemies) {
      if (e.dead) continue;
      const t = D.ENEMIES[e.type];
      const blink = e.hitT > 0 && Math.floor(e.hitT * 18) % 2 === 0;
      ctx.fillStyle = blink ? '#fff' : t.color;
      ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 2;
      if (e.type === 'boss') {
        ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(st.time * 1.5);
        ctx.beginPath();
        for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; const rr = i % 2 ? t.r * 0.7 : t.r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
        ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      } else if (e.type === 'drone') {
        ctx.beginPath(); ctx.arc(e.x, e.y, t.r, 0, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffeb3b'; ctx.beginPath(); ctx.arc(e.x, e.y - 4, 3, 0, 7); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(e.x, e.y, t.r, 0, 7); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = '#000'; ctx.fillRect(e.x - 14, e.y - t.r - 10, 28, 4);
      ctx.fillStyle = e.hp / e.maxHp > 0.35 ? '#66bb6a' : '#ef5350';
      ctx.fillRect(e.x - 14, e.y - t.r - 10, 28 * (e.hp / e.maxHp), 4);
    }
    const p = st.player;
    if (!p.dead) {
      const blink = p.iframes > 0 && Math.floor(p.iframes * 15) % 2 === 0;
      // Duke: blue tank + shades
      ctx.fillStyle = blink ? '#fff' : '#42a5f5';
      ctx.beginPath(); ctx.arc(p.x, p.y, D.PLAYER.radius, 0, 7); ctx.fill();
      ctx.strokeStyle = '#0d47a1'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#0d47a1'; ctx.fillRect(p.x - 8, p.y - 9, 16, 4); // shades
      const a = Math.atan2(p.aimY - p.y, p.aimX - p.x);
      ctx.strokeStyle = 'rgba(255,213,79,0.35)'; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(p.x + Math.cos(a) * 15, p.y + Math.sin(a) * 15);
      ctx.lineTo(p.x + Math.cos(a) * 46, p.y + Math.sin(a) * 46); ctx.stroke(); ctx.setLineDash([]);
    }
    for (const pt of st.parts) {
      ctx.globalAlpha = Math.max(0, pt.t * 2); ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x - 1.5, pt.y - 1.5, 3, 3);
    }
    ctx.globalAlpha = 1; ctx.restore();
    hud(s);
    if (s.msg && s.msgT > 0) {
      ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(0, H - 40, W, 26);
      ctx.fillStyle = '#ffd54f'; ctx.font = 'bold 13px monospace'; ctx.textAlign = 'center';
      ctx.fillText(s.msg, W / 2, H - 22);
    }
  }
  function hud(s) {
    const st = s.s, p = st.player;
    ctx.fillStyle = 'rgba(8,10,16,0.85)'; ctx.fillRect(0, 0, W, 30);
    ctx.fillStyle = '#42a5f5'; ctx.font = 'bold 12px monospace'; ctx.textAlign = 'left';
    ctx.fillText(`DUKE  WAVE ${st.wave}/${D.MISSION.waves}`, 8, 12);
    ctx.fillText(`KILLS ${st.kills}`, 8, 25);
    ctx.fillStyle = '#ffd54f'; ctx.textAlign = 'center';
    ctx.fillText(`SCORE ${s.score}`, W / 2, 19);
    ctx.fillStyle = '#b0bec5'; ctx.textAlign = 'right';
    ctx.fillText(`${D.PLAYER.guns[p.weapon].name} ${p.weapon === 'pistol' ? '∞' : p.ammo[p.weapon]}`, W - 8, 19);
    // hp + armor bars
    ctx.fillStyle = '#263238'; ctx.fillRect(W - 160, 5, 70, 7); ctx.fillRect(W - 160, 15, 70, 7);
    ctx.fillStyle = '#66bb6a'; ctx.fillRect(W - 160, 5, 70 * (p.hp / D.PLAYER.maxHp), 7);
    ctx.fillStyle = '#42a5f5'; ctx.fillRect(W - 160, 15, 70 * (p.armor / D.PLAYER.maxArmor), 7);
    ctx.fillStyle = '#78909c'; ctx.font = '8px monospace'; ctx.textAlign = 'left';
    ctx.fillText('HP', W - 168, 12); ctx.fillText('AR', W - 168, 22);
  }
  return { init, draw };
})();
if (typeof module !== 'undefined') module.exports = RENDER;
