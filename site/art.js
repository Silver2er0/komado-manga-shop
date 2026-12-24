// Every cover, spine, poster and sample page in the shop is drawn here from a seed. No image files, no licensed art.
import { rng } from './catalog.js';

export const F = { block: '"Dela Gothic One"', hand: '"Yusei Magic"', serif: '"Shippori Mincho B1"', sans: '"Zen Kaku Gothic New"', num: '"Anton"' };
const TAU = Math.PI * 2;
const pick = (r, a) => a[r() * a.length | 0];
const hsl = (h, s, l, a = 1) => `hsla(${(h + 360) % 360},${s}%,${l}%,${a})`;

function poly(g, pts, fill, stroke, lw) {
  g.beginPath(); pts.forEach((p, i) => p.length === 2 ? (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])) : p.length === 4 ? g.quadraticCurveTo(...p) : g.bezierCurveTo(...p));
  g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); }
}
const circle = (g, x, y, r, fill, stroke, lw, ry) => { g.beginPath(); g.ellipse(x, y, r, ry || r, 0, 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } };

/* ---------- characters ---------- */
const HAIR = [['#22202b', '#4a4860'], ['#3b2418', '#7a4a2c'], ['#6d3f1f', '#b0743c'], ['#d9a441', '#f6d98a'], ['#c8412f', '#f08a5c'], ['#e78fb0', '#ffc9da'], ['#7d8fb8', '#bccbe8'], ['#e9e6ee', '#ffffff'], ['#3d5a80', '#7fa3cf'], ['#5b3a78', '#9a72bd'], ['#2f6b5e', '#69b09d'], ['#15151c', '#3a3f63']];
const EYE = ['#7a3b1e', '#2b6cb0', '#2f855a', '#b7791f', '#6b46c1', '#c53030', '#2d3748', '#0f8a8a'];
const SKIN = [['#ffe3cf', '#f3bda1'], ['#fbd7bd', '#e9a987'], ['#f0c19c', '#d29870'], ['#c98f66', '#a56d48'], ['#ffe9dc', '#f5c6b2']];

export function charFor(r, mono, sec) {
  const hair = mono ? pick(r, [['#111', '#555'], ['#fff', '#ddd'], ['#8a8a8a', '#c9c9c9'], ['#111', '#444']]) : pick(r, HAIR);
  const skin = mono ? ['#fff', '#d8d8d8'] : pick(r, SKIN);
  const outfits = { sports: ['jersey'], food: ['apron', 'apron', 'hoodie'], historical: ['kimono'], fantasy: ['armor', 'cloak', 'robe'], scifi: ['space', 'space', 'coat'], seinen: ['suit', 'coat', 'suit'], shojo: ['sailor', 'blazer', 'hoodie'], josei: ['coat', 'blazer', 'hoodie'], horror: ['sailor', 'gakuran', 'coat'] }[sec] || ['gakuran', 'sailor', 'hoodie', 'blazer', 'jersey', 'cloak'];
  const h = r() * 360;
  let style = r() * 8 | 0; const acc = r() * 9 | 0; if (acc === 5 && (style === 6 || style === 0)) style = 1;
  return { hair: hair[0], shine: hair[1], skin: skin[0], shade: skin[1], eye: mono ? '#222' : pick(r, EYE), style, bang: r() * 4 | 0, outfit: pick(r, outfits),
    c1: mono ? pick(r, ['#fff', '#222', '#aaa']) : hsl(h, 45 + r() * 30, 28 + r() * 30), c2: mono ? pick(r, ['#fff', '#ddd', '#555']) : hsl(h + 150 + r() * 60, 60, 60 + r() * 25),
    expr: r() * 5 | 0, turn: (r() - .5) * .11, blush: r() < .4 && !mono, acc, seed: r() * 1e9, line: '#1b1220' };
}

export function person(g, p) { // head is one unit tall, origin at the head's centre, y down
  const r = rng(p.seed), L = p.line, lw = .017, t = p.turn, H = p.hair;
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  // hair behind
  const S = p.style;
  if (S === 2) poly(g, [[-.5, -.2], [-.72, .5, -.6, 1.15, -.74, 1.75], [-.3, 1.6], [.3, 1.6], [.74, 1.75], [.6, 1.15, .72, .5, .5, -.2], [0, -.75, -.5, -.2]], H, L, lw);
  if (S === 1) poly(g, [[-.5, -.2], [-.66, .3, -.52, .62], [-.2, .55], [.2, .55], [.52, .62], [.66, .3, .5, -.2], [0, -.8, -.5, -.2]], H, L, lw);
  if (S === 5) poly(g, [[-.5, -.2], [-.7, .2, -.68, .5], [-.5, .42], [-.52, .72], [-.3, .5], [.3, .5], [.5, .74], [.5, .42], [.7, .5], [.7, .2, .5, -.2], [0, -.8, -.5, -.2]], H, L, lw);
  if (S === 3) poly(g, [[.2, -.5], [.75, -.75, .85, -.1], [.95, .6, .7, 1.15], [.66, .75, .5, .55], [.55, .1, .3, -.2]], H, L, lw);
  if (S === 4) for (const k of [-1, 1]) poly(g, [[k * .36, -.38], [k * .8, -.6, k * .82, .1], [k * .95, .8, k * .68, 1.3], [k * .62, .9, k * .5, .6], [k * .58, .1, k * .36, -.1]], H, L, lw);
  if (S === 6) circle(g, .12, -.68, .2, H, L, lw);
  // neck and body
  poly(g, [[-.13, .3], [-.13, .68], [0, .8], [.13, .68], [.13, .3]], p.shade, L, lw);
  body(g, p, L, lw);
  // hair crown behind the face
  if (S === 0 || S === 5) { const pts = []; const n = 11; for (let i = 0; i <= n * 2; i++) { const a = Math.PI * (1.12 - 1.24 * i / (n * 2)), R = i % 2 ? .66 + r() * .13 : .5; pts.push([Math.cos(a) * R * .92 + (i % 2 ? .04 : 0), -.1 - Math.sin(a) * R]); } poly(g, pts, H, L, lw); }
  else poly(g, [[-.47, .12], [-.56, -.66, 0, -.66], [.56, -.66, .47, .12]], H, L, lw);
  // ears, face
  for (const k of [-1, 1]) circle(g, k * .4 + t * .3, .1, .06, p.skin, L, lw, .09);
  poly(g, [[-.4, -.14], [-.42, .16, -.3, .32], [-.16, .47, t * .8, .5], [.16 + t, .47, .3, .32], [.42, .16, .4, -.14], [0, -.62, -.4, -.14]], p.skin, L, lw);
  g.save(); g.clip(); g.globalAlpha = .55; poly(g, [[-.5, -.3], [.5, -.3], [.5, -.02], [0, .1, -.5, -.02]], p.shade); g.globalAlpha = 1; g.restore();
  // features
  const ex = p.expr;
  for (const k of [-1, 1]) {
    const x = k * .185 + t, y = .1, w = .095 * (1 - k * t * 1.3), h = ex === 3 ? .075 : .115;
    if (ex === 1) { g.beginPath(); g.moveTo(x - w, y + .02); g.quadraticCurveTo(x, y - .09, x + w, y + .02); g.strokeStyle = L; g.lineWidth = .032; g.stroke(); }
    else {
      circle(g, x, y, w * 1.02, '#fff', null, 0, h * .98);
      circle(g, x + t * .2, y + .008, w * .76, p.eye, null, 0, h * .9);
      circle(g, x + t * .2, y - h * .3, w * .74, 'rgba(10,5,20,.5)', null, 0, h * .55);
      circle(g, x + t * .2, y + .005, w * .34, '#0d0812', null, 0, h * .42);
      circle(g, x - w * .28, y - h * .42, w * .27, '#fff', null, 0, h * .24); circle(g, x + w * .3, y + h * .45, w * .13, 'rgba(255,255,255,.85)');
      g.strokeStyle = L; g.lineWidth = .036; g.beginPath(); g.moveTo(x - w * 1.12, y - h * (k < 0 ? .3 : .55)); g.quadraticCurveTo(x, y - h * 1.32, x + w * 1.12, y - h * (k < 0 ? .55 : .3)); g.stroke();
      g.lineWidth = .013; g.beginPath(); g.moveTo(x - w * .6, y + h); g.lineTo(x + w * .6, y + h); g.stroke();
    }
    g.strokeStyle = L; g.lineWidth = .02; g.beginPath(); const b = ex === 0 || ex === 3 ? .045 : ex === 2 ? -.04 : 0; g.moveTo(x - k * .09, -.085 + b); g.quadraticCurveTo(x, -.12, x + k * .11, -.085 - b * .6); g.stroke();
    if (p.blush) circle(g, x + k * .04, .245, .07, 'rgba(240,90,90,.32)', null, 0, .032);
  }
  g.strokeStyle = L; g.lineWidth = .014; g.beginPath(); g.moveTo(t * 1.5, .21); g.lineTo(t * 1.5 + .012, .235); g.stroke();
  g.lineWidth = .018; g.beginPath();
  if (ex === 1 || ex === 4) { g.moveTo(-.075 + t, .325); g.quadraticCurveTo(t, .45, .075 + t, .325); g.closePath(); g.fillStyle = p.line === '#1b1220' && p.eye !== '#222' ? '#a8343a' : '#333'; g.fill(); } else if (ex === 0) { g.moveTo(-.06 + t, .355); g.lineTo(.06 + t, .345); } else if (ex === 2) { g.ellipse(t, .35, .025, .034, 0, 0, TAU); } else { g.moveTo(-.055 + t, .345); g.quadraticCurveTo(t, .375, .06 + t, .335); }
  g.stroke();
  // fringe
  const n = 5 + p.bang, top = [[-.45, .02], [-.52, -.62, 0, -.65], [.52, -.62, .45, .02]], tips = [];
  for (let i = 0; i <= n; i++) { const x0 = .45 - .9 * i / n, xt = x0 + .9 / n * .5 + (p.bang % 2 ? .05 : -.04), y = p.bang === 3 ? -.03 : -.06 + r() * .12 - Math.abs(x0) * .02; if (i) { tips.push([xt * .97, y + (i === 1 || i === n ? .22 : 0)]); if (i < n) tips.push([x0, -.19 - r() * .07]); else tips.push([-.45, .02]); } }
  poly(g, [...top, ...tips], H, L, lw);
  g.save(); g.beginPath(); g.moveTo(-.45, .02); g.quadraticCurveTo(-.52, -.62, 0, -.65); g.quadraticCurveTo(.52, -.62, .45, .02); tips.forEach(q => g.lineTo(...q)); g.closePath(); g.clip();
  g.strokeStyle = p.shine; g.globalAlpha = .85; g.lineWidth = .05; g.beginPath(); g.ellipse(0, .02, .4, .42, 0, Math.PI * 1.14, Math.PI * 1.8); g.stroke(); g.globalAlpha = 1; g.restore();
  // side locks
  if (S !== 7 && S !== 0) for (const k of [-1, 1]) poly(g, [[k * .43, -.12], [k * .54, .2, k * .42, .5], [k * .36, .3, k * .35, -.02]], H, L, lw);
  // extras
  const a = p.acc;
  if (a === 1) { g.strokeStyle = L; g.lineWidth = .02; for (const k of [-1, 1]) { g.beginPath(); g.ellipse(k * .185 + t, .11, .135, .12, 0, 0, TAU); g.stroke(); } g.beginPath(); g.moveTo(-.05 + t, .1); g.lineTo(.05 + t, .1); g.stroke(); }
  if (a === 2) { g.strokeStyle = p.c2; g.lineWidth = .07; g.beginPath(); g.ellipse(0, -.1, .5, .55, 0, Math.PI, TAU); g.stroke(); for (const k of [-1, 1]) { g.beginPath(); g.ellipse(k * .48, .08, .09, .14, 0, 0, TAU); g.fillStyle = p.c2; g.fill(); g.strokeStyle = L; g.lineWidth = lw; g.stroke(); } }
  if (a === 3) poly(g, [[-.42, -.3], [0, -.56, .42, -.3], [.44, -.2], [0, -.45, -.44, -.2]], p.c2, L, lw);
  if (a === 4) for (const k of [-1, 1]) poly(g, [[k * .2, -.5], [k * .25, -.85, k * .42, -.92], [k * .4, -.65, k * .36, -.42]], '#f1e6cf', L, lw);
  if (a === 5) { poly(g, [[-.6, -.32], [0, -.52, .6, -.32], [.62, -.24], [0, -.42, -.62, -.24]], p.c1, L, lw); poly(g, [[-.42, -.38], [-.4, -.86, 0, -.84], [.4, -.86, .42, -.38], [0, -.54, -.42, -.38]], p.c1, L, lw); }
  if (a === 6) for (const k of [-1, 1]) poly(g, [[k * .16, -.56], [k * .34, -.92], [k * .44, -.38]], H, L, lw);
  g.restore();
}
function body(g, p, L, lw) {
  const a = p.c1, b = p.c2, tor = [[-.17, .62], [-.72, .72, -.86, 1.1], [-1, 2.6], [1, 2.6], [.86, 1.1], [.72, .72, .17, .62], [0, .82, -.17, .62]];
  const line = (pts, w = lw) => { g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.strokeStyle = L; g.lineWidth = w; g.stroke(); };
  poly(g, tor, a, L, lw); g.save(); poly(g, tor); g.clip(); g.fillStyle = 'rgba(0,0,20,.18)'; g.fillRect(.32, .6, 1, 2.4); g.restore();
  const o = p.outfit;
  if (o === 'gakuran') { poly(g, [[-.2, .56], [0, .74, .2, .56], [.22, .74], [0, .92, -.22, .74]], a, L, lw); line([[0, .84], [0, 2.6]]); for (let i = 0; i < 4; i++) circle(g, .05, 1.05 + i * .34, .04, '#e8c45a', L, lw * .7); }
  else if (o === 'sailor') { poly(g, [[-.2, .6], [-.55, .78], [-.42, 1.15], [0, 1.3], [.42, 1.15], [.55, .78], [.2, .6], [0, 1.1]], b, L, lw); poly(g, [[0, 1.12], [-.26, 1.42], [-.05, 1.3], [0, 1.6], [.05, 1.3], [.26, 1.42]], '#d6453d', L, lw); }
  else if (o === 'kimono' || o === 'robe') { poly(g, [[-.2, .58], [.28, 1.6], [.42, 2.6], [.1, 2.6], [-.02, 1.55], [-.4, .74]], b, L, lw); poly(g, [[.2, .58], [-.28, 1.5], [-.12, 1.72], [.4, .74]], b, L, lw); if (o === 'kimono') { g.fillStyle = b; g.fillRect(-.9, 1.95, 1.8, .3); line([[-.9, 1.95], [.9, 1.95]]); line([[-.9, 2.25], [.9, 2.25]]); } }
  else if (o === 'jersey') { poly(g, [[-.22, .6], [0, 1, .22, .6], [.3, .68], [0, 1.16, -.3, .68]], b, L, lw); g.fillStyle = b; g.font = `.62px ${F.num}`; g.textAlign = 'center'; g.fillText(1 + (p.seed % 18 | 0), 0, 1.86); line([[-.62, .76], [-.68, 2.6]], .07); line([[.62, .76], [.68, 2.6]], .07); }
  else if (o === 'suit' || o === 'blazer' || o === 'coat') { poly(g, [[-.18, .6], [0, 1.5], [.18, .6], [0, .74]], '#f6f4f0', L, lw); poly(g, [[-.05, .78], [.05, .78], [.09, 1.36], [0, 1.5], [-.09, 1.36]], b, L, lw); poly(g, [[-.2, .58], [-.44, .84], [-.34, 1.02], [-.42, 1.08], [0, 1.6]], a, L, lw); poly(g, [[.2, .58], [.44, .84], [.34, 1.02], [.42, 1.08], [0, 1.6]], a, L, lw); line([[0, 1.6], [0, 2.6]]); }
  else if (o === 'apron') { poly(g, [[-.32, .98], [.32, .98], [.36, 1.4], [.6, 1.5], [.7, 2.6], [-.7, 2.6], [-.6, 1.5], [-.36, 1.4]], '#fbf6ea', L, lw); line([[-.3, .98], [-.2, .62]], .05); line([[.3, .98], [.2, .62]], .05); }
  else if (o === 'armor') { for (const k of [-1, 1]) poly(g, [[k * .42, .7], [k * .95, .7, k * 1.02, 1.2], [k * .7, 1.3, k * .46, 1.1]], '#c9ced8', L, lw); poly(g, [[-.4, .95], [0, 1.15, .4, .95], [.5, 1.9], [0, 2.1, -.5, 1.9]], '#dfe3ea', L, lw); circle(g, 0, 1.45, .1, b, L, lw); }
  else if (o === 'cloak') { poly(g, [[-.3, .55], [0, .95, .3, .55], [.75, .85], [.3, 1.3, 0, 1.25], [-.3, 1.3, -.75, .85]], b, L, lw); circle(g, 0, 1.12, .08, '#e8c45a', L, lw); }
  else if (o === 'space') { g.strokeStyle = L; g.beginPath(); g.ellipse(0, .72, .42, .16, 0, 0, TAU); g.fillStyle = '#e9edf2'; g.fill(); g.lineWidth = lw; g.stroke(); circle(g, 0, .7, .2, p.shade, L, lw, .08); g.fillStyle = '#e9edf2'; g.fillRect(-.28, 1.2, .56, .4); g.strokeRect(-.28, 1.2, .56, .4); circle(g, -.13, 1.4, .07, '#e5262b'); circle(g, .1, 1.4, .07, '#34a0a4'); line([[-.6, 1], [-.5, 2.6]]); line([[.6, 1], [.5, 2.6]]); }
  else { poly(g, [[-.34, .56], [0, 1, .34, .56], [.42, .8], [0, 1.24, -.42, .8]], b, L, lw); line([[-.1, 1.12], [-.12, 1.6]], .03); line([[.1, 1.12], [.12, 1.6]], .03); }
}

/* ---------- backgrounds ---------- */
function rays(g, W, H, cx, cy, n, c1, c2) { g.fillStyle = c1; g.fillRect(0, 0, W, H); g.fillStyle = c2; const R = W + H; for (let i = 0; i < n; i++) { const a = i / n * TAU; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); g.lineTo(cx + Math.cos(a + TAU / n / 2) * R, cy + Math.sin(a + TAU / n / 2) * R); g.fill(); } }
function dots(g, W, H, c, step, fade) { g.fillStyle = c; let o = 0; for (let y = 0; y < H + step; y += step * .5, o ^= 1) for (let x = o ? step / 2 : 0; x < W + step; x += step) { const q = step * .36 * (fade ? Math.max(0, fade(x / W, y / H)) : 1); if (q > .25) { g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); } } }
function speed(g, W, H, r, c, cx = W / 2, cy = H / 2, inner = .32) { g.fillStyle = c; for (let i = 0; i < 70; i++) { const a = r() * TAU, w = .004 + r() * .016, R0 = (inner + r() * .22) * Math.hypot(W, H) * .62, R = W + H; g.beginPath(); g.moveTo(cx + Math.cos(a) * R0, cy + Math.sin(a) * R0); g.lineTo(cx + Math.cos(a - w) * R, cy + Math.sin(a - w) * R); g.lineTo(cx + Math.cos(a + w) * R, cy + Math.sin(a + w) * R); g.fill(); } }
function grad(g, W, H, ...c) { const q = g.createLinearGradient(0, 0, 0, H); c.forEach((x, i) => q.addColorStop(i / (c.length - 1), x)); g.fillStyle = q; g.fillRect(0, 0, W, H); }
function skyline(g, W, H, y, r, c, win) { let x = -W * .05; while (x < W) { const w = W * (.08 + r() * .13), h = H * (.08 + r() * .24); g.fillStyle = c; g.fillRect(x, y - h, w + 1, H); if (win) { g.fillStyle = win; for (let a = x + w * .18; a < x + w * .8; a += w * .25) for (let b = y - h + H * .02; b < y; b += H * .03) if (r() < .5) g.fillRect(a, b, w * .12, H * .012); } x += w; } }
function hills(g, W, H, y, amp, r, c) { g.fillStyle = c; g.beginPath(); g.moveTo(0, H); const p = r() * 9, q = 1 + r() * 2; for (let x = 0; x <= W; x += W / 24) g.lineTo(x, y + Math.sin(x / W * TAU * q + p) * amp + Math.sin(x / W * 14 + p) * amp * .3); g.lineTo(W, H); g.fill(); }
function flowers(g, W, H, r, c, n) { for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H, s = W * (.03 + r() * .07), a = r() * 6; g.fillStyle = c[i % c.length]; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + Math.cos(a + k * TAU / 5) * s * .6, y + Math.sin(a + k * TAU / 5) * s * .6, s * .55, s * .36, a + k * TAU / 5, 0, TAU); g.fill(); } g.fillStyle = '#fff3b0'; g.beginPath(); g.arc(x, y, s * .25, 0, TAU); g.fill(); } }

/* ---------- things that are not people ---------- */
function robot(g, r, c1, c2) { // unit: head about 1 tall
  const L = '#10131a', lw = .02;
  for (const k of [-1, 1]) { poly(g, [[k * .5, .7], [k * 1.35, .55], [k * 1.5, 1.2], [k * 1.2, 1.5], [k * .55, 1.35]], c1, L, lw); poly(g, [[k * .75, .78], [k * 1.2, .7], [k * 1.28, 1.05], [k * .8, 1.1]], c2, L, lw); }
  poly(g, [[-.6, .75], [.6, .75], [.75, 1.6], [.4, 2.6], [-.4, 2.6], [-.75, 1.6]], '#e6e9ef', L, lw); poly(g, [[-.3, .95], [.3, .95], [.2, 1.5], [-.2, 1.5]], c2, L, lw);
  poly(g, [[-.2, .45], [.2, .45], [.26, .82], [-.26, .82]], '#4a4f5c', L, lw);
  poly(g, [[-.42, -.3], [-.25, -.55], [.25, -.55], [.42, -.3], [.46, .2], [.24, .52], [-.24, .52], [-.46, .2]], '#eef1f5', L, lw);
  poly(g, [[-.42, -.12], [.42, -.12], [.36, .12], [-.36, .12]], '#171b26', L, lw);
  const v = r() * 3 | 0; g.fillStyle = '#7dfcff'; if (v === 0) g.fillRect(-.28, -.05, .56, .07); else if (v === 1) { circle(g, -.18, 0, .075, '#ffe66d'); circle(g, .18, 0, .075, '#ffe66d'); } else circle(g, .05, 0, .095, '#ff5d5d', '#fff', .02);
  for (let i = 0; i < 3; i++) { g.fillStyle = L; g.fillRect(-.14, .24 + i * .07, .28, .025); }
  if (r() < .6) for (const k of [-1, 1]) poly(g, [[k * .38, -.3], [k * .75, -.8], [k * .5, -.1]], c1, L, lw); else { g.strokeStyle = L; g.lineWidth = .035; g.beginPath(); g.moveTo(.2, -.55); g.lineTo(.36, -.98); g.stroke(); circle(g, .36, -.98, .06, c1, L, lw); }
}
function bowl(g, r, c1, kind) { // unit: bowl about 2 wide
  const L = '#2a1510', lw = .025; g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = .05; for (let i = -1; i < 2; i++) { g.beginPath(); g.moveTo(i * .35, -.55); g.bezierCurveTo(i * .35 + .25, -.8, i * .35 - .25, -1.05, i * .35 + .05, -1.35); g.stroke(); }
  poly(g, [[-1, 0], [-.85, .95, -.35, .98], [.35, .98], [.85, .95, 1, 0]], c1, L, lw); g.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 9; i++) g.fillRect(-.82 + i * .19, .22 + Math.abs(i - 4) * -.0, .1, .1);
  circle(g, 0, 0, 1, '#fff7ea', L, lw, .32); circle(g, 0, .02, .88, kind ? '#c9772c' : '#e8b45a', null, 0, .26);
  g.strokeStyle = '#f9e7b0'; g.lineWidth = .045; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(-.3 + r() * .6, .05, .2 + r() * .15, .1, r(), 0, 5); g.stroke(); }
  circle(g, -.38, -.03, .2, '#fff', L, lw, .13); circle(g, -.38, -.03, .1, '#ff9f1c', null, 0, .07); circle(g, .1, -.1, .22, '#d98873', L, lw, .11); circle(g, .1, -.1, .1, '#f6d2c4', null, 0, .05); poly(g, [[.4, -.42], [.72, -.38], [.7, .08], [.42, .06]], '#1f3d2b', L, lw);
  g.strokeStyle = '#8c2f1b'; g.lineWidth = .05; g.beginPath(); g.moveTo(.15, -.16); g.lineTo(1.25, -.95); g.moveTo(.25, -.1); g.lineTo(1.35, -.8); g.stroke();
}
function critter(g, r, c, c2) { const L = '#2b2230', lw = .03, k = r() * 4 | 0;
  if (k === 0) for (const s of [-1, 1]) poly(g, [[s * .2, -.7], [s * .15, -1.7, s * .45, -1.6], [s * .7, -1.4, s * .5, -.6]], c, L, lw); if (k === 1) for (const s of [-1, 1]) circle(g, s * .62, -.72, .27, c, L, lw); if (k === 2) for (const s of [-1, 1]) poly(g, [[s * .25, -.8], [s * .72, -1.3], [s * .85, -.45]], c, L, lw); if (k === 3) poly(g, [[0, -.85], [-.35, -1.45, -.5, -1.2], [-.1, -1.3, 0, -.85], [.3, -1.55, .5, -1.25], [.1, -1.2, 0, -.85]], '#5fae57', L, lw);
  circle(g, 0, 0, 1, c, L, lw, .92); circle(g, 0, .35, .62, c2, null, 0, .5); for (const s of [-1, 1]) { circle(g, s * .36, -.12, .11, L, null, 0, .15); circle(g, s * .33, -.18, .04, '#fff'); circle(g, s * .6, .12, .13, 'rgba(255,110,110,.55)', null, 0, .08); circle(g, s * .98, .35, .2, c, L, lw, .13); circle(g, s * .4, .93, .24, c, L, lw, .13); }
  g.strokeStyle = L; g.lineWidth = .04; g.beginPath(); g.moveTo(-.12, .08); g.quadraticCurveTo(-.05, .2, 0, .08); g.quadraticCurveTo(.05, .2, .12, .08); g.stroke(); }

/* ---------- type ---------- */
function wrap(g, text, max) { const w = text.split(' '), out = []; let l = ''; for (const x of w) { const t = l ? l + ' ' + x : x; if (g.measureText(t).width > max && l) { out.push(l); l = x; } else l = t; } out.push(l); return out; }
function title(g, text, x, y, w, h, font, fill, edge, align = 'left', weight = '') { // largest size that fits the box
  let fs = h, lines; for (; fs > 5; fs *= .93) { g.font = `${weight} ${fs}px ${font}`; lines = wrap(g, text, w); if (lines.length * fs * 1.02 <= h && lines.every(l => g.measureText(l).width <= w)) break; }
  g.textAlign = align; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; const X = align === 'center' ? x + w / 2 : align === 'right' ? x + w : x;
  lines.forEach((l, i) => { const Y = y + fs * (.86 + i * 1.02); if (edge) { g.strokeStyle = edge; g.lineWidth = fs * .2; g.strokeText(l, X, Y); } g.fillStyle = fill; g.fillText(l, X, Y); }); return lines.length * fs * 1.02;
}
function vtext(g, s, x, y, fs, fill, edge, maxH) { const ch = [...s.replace(/\s/g, '')]; const st = Math.min(fs * 1.06, maxH ? maxH / ch.length : 1e9); const f = Math.min(fs, st / 1.02); g.font = g.font.replace(/[\d.]+px/, f + 'px'); g.textAlign = 'center'; g.textBaseline = 'middle'; ch.forEach((c, i) => { const Y = y + st * (i + .5); g.save(); g.translate(x, Y); if ('ー〜・—'.includes(c) && c !== '・') g.rotate(Math.PI / 2); if ('、。'.includes(c)) g.translate(f * .5, -f * .45); if (edge) { g.strokeStyle = edge; g.lineWidth = f * .2; g.lineJoin = 'round'; g.strokeText(c, 0, 0); } g.fillStyle = fill; g.fillText(c, 0, 0); g.restore(); }); return st * ch.length; }

const PAL = { shonen: [8, 40, 210, 48], seinen: [210, 28, 0, 180], fantasy: [265, 190, 130, 40], lightnovel: [195, 330, 45, 160], sports: [25, 200, 48, 0], scifi: [180, 220, 290, 15], historical: [30, 215, 0, 95], horror: [260, 0, 110, 230], slice: [48, 195, 95, 25], food: [15, 45, 350, 85], shojo: [335, 300, 20, 190], josei: [320, 25, 210, 350], kids: [130, 48, 200, 340], art: [205, 25, 160, 280], mags: [0, 48, 210, 330] };
function look(s) { const r = rng(s.id * 104729 + 77), h = pick(r, PAL[s.sec.id]) + (r() - .5) * 24, dark = ['seinen', 'horror'].includes(s.sec.id) ? r() < .7 : r() < .22;
  const font = { horror: [F.serif, F.hand], historical: [F.serif, F.block], seinen: [F.serif, F.num, F.sans], josei: [F.serif, F.sans], shojo: [F.hand, F.serif], kids: [F.block, F.hand], lightnovel: [F.sans, F.block], art: [F.sans, F.serif], scifi: [F.num, F.block, F.sans], mags: [F.block] }[s.sec.id] || [F.block, F.block, F.num, F.hand];
  return { r, h, dark, font: pick(r, font), bg: dark ? hsl(h, 40, 17) : hsl(h, 72, 62), bg2: dark ? hsl(h, 45, 28) : hsl(h + 18, 80, 76), pop: dark ? hsl(h + 170, 80, 62) : hsl(h + 180, 70, 34), ink: dark ? '#fff' : '#171220', edge: dark ? '#0b0910' : '#fff' }; }

export function cover(g, W, H, s, vol = 1) {
  const k = look(s), r = rng(s.id * 7 + vol * 31 + 5), r0 = k.r, id = s.sec.id, h = k.h + (vol - 1) * 27;
  const A = k.dark ? hsl(h, 40, 17) : hsl(h, 74, 62), B = k.dark ? hsl(h, 46, 30) : hsl(h + 18, 82, 77);
  g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip();
  const b = { horror: 6, historical: 5, scifi: 4, shojo: 3, seinen: 4, art: 7, fantasy: 5, kids: 8, food: 2 }[id], roll = r0(), bgk = id === 'art' || roll < .55 && b ? b : [0, 1, 2, 9][r0() * 4 | 0];
  if (bgk === 0) rays(g, W, H, W / 2, H * .5, 18, A, B); else if (bgk === 1) { grad(g, W, H, B, A); dots(g, W, H, k.dark ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.6)', W * .055, (x, y) => 1.25 - y * 1.3); }
  else if (bgk === 2) { g.fillStyle = A; g.fillRect(0, 0, W, H); circle(g, W * .5, H * .46, W * .44, B); }
  else if (bgk === 3) { grad(g, W, H, hsl(h, 80, 90), hsl(h + 20, 78, 74)); flowers(g, W, H, r, [hsl(h, 75, 82), '#fff', hsl(h + 30, 80, 86)], 16); }
  else if (bgk === 4) { grad(g, W, H, hsl(h + 10, 50, 14), hsl(h - 20, 55, 40), hsl(h + 30, 70, 66)); g.fillStyle = '#fff'; for (let i = 0; i < 40; i++) g.fillRect(r() * W, r() * H * .5, W * .006, W * .006); skyline(g, W, H, H * .82, r, hsl(h, 40, 12), hsl(48, 90, 68)); }
  else if (bgk === 5) { grad(g, W, H, hsl(h, 70, 78), hsl(h + 30, 80, 86)); circle(g, W * (.3 + r() * .4), H * .34, W * .27, id === 'historical' ? '#d63a2f' : '#fff6d8'); hills(g, W, H, H * .6, H * .05, r, hsl(h - 10, 40, 52)); hills(g, W, H, H * .74, H * .04, r, hsl(h - 20, 45, 34)); }
  else if (bgk === 6) { grad(g, W, H, '#08070c', hsl(h, 45, 20)); circle(g, W * .5, H * .4, W * .38, hsl(h, 60, 30)); g.strokeStyle = '#0008'; for (let i = 0; i < 40; i++) { g.lineWidth = W * .004; g.beginPath(); g.moveTo(r() * W, 0); g.lineTo(r() * W, H); g.stroke(); } }
  else if (bgk === 7) { grad(g, W, H, hsl(h, 45, 90), hsl(h + 30, 60, 74)); for (let i = 0; i < 4; i++) hills(g, W, H, H * (.42 + i * .13), H * .05, r, hsl(h + i * 24, 48, 66 - i * 12)); circle(g, W * .7, H * .25, W * .1, '#fff'); }
  else if (bgk === 8) { g.fillStyle = hsl(h, 75, 78); g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; for (let i = 0; i < 9; i++) { const x = r() * W, y = r() * H * .7, q = W * .06; circle(g, x, y, q, '#fff'); circle(g, x + q, y + q * .2, q * .8, '#fff'); circle(g, x - q, y + q * .25, q * .7, '#fff'); } hills(g, W, H, H * .78, H * .03, r, hsl(120, 50, 55)); }
  else { g.fillStyle = B; g.fillRect(0, 0, W, H); speed(g, W, H, r, A); }
  // subject
  const wear = rng(s.id * 53 + 9), chr = charFor(wear, false, id); chr.expr = r() * 5 | 0; chr.turn = (r() - .5) * .13; if (id !== 'shonen' && id !== 'fantasy' && id !== 'kids' && chr.acc === 4) chr.acc = 0;
  const kind = id === 'kids' ? 'critter' : id === 'food' && r0() < .5 ? 'bowl' : id === 'scifi' && r0() < .55 ? 'robot' : id === 'art' && r0() < .45 ? '' : ['seinen', 'shojo', 'slice', 'sports', 'shonen', 'lightnovel'].includes(id) && r0() < .36 ? 'duo' : id === 'horror' && r0() < .4 ? 'eye' : 'solo';
  const put = (x, y, sc, rot, f) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); f(); g.restore(); }, tilt = (r() - .5) * .22;
  const low = r0() < .5; // title at the bottom or the top
  if (kind === 'solo') put(W * (.5 + (r() - .5) * .12), H * (low ? .4 : .5), W * (.55 + r() * .16), tilt, () => person(g, chr));
  if (kind === 'duo') { const c2 = charFor(rng(s.id * 97 + 3), false, id); c2.turn = -.06; put(W * .69, H * (low ? .33 : .44), W * .42, .08, () => person(g, c2)); put(W * .34, H * (low ? .45 : .56), W * .48, -.07, () => person(g, chr)); }
  if (kind === 'robot') put(W * .5, H * (low ? .36 : .45), W * .46, tilt * .5, () => robot(g, wear, hsl(h + 180, 60, 45), hsl(h + 60, 80, 58)));
  if (kind === 'bowl') put(W * .48, H * (low ? .46 : .6), W * .38, tilt * .4, () => bowl(g, wear, hsl(h + 170, 55, 38), r0() < .5));
  if (kind === 'critter') put(W * .5, H * (low ? .5 : .62), W * .3, tilt, () => critter(g, wear, hsl(h + 160 + wear() * 120, 60, 72), '#fff8ec'));
  if (kind === 'eye') { put(W * .5, H * .44, W * .4, 0, () => { poly(g, [[-1, 0], [0, -.95, 1, 0], [0, .95, -1, 0]], '#f4ece4', '#000', .06); circle(g, 0, 0, .43, hsl(h, 70, 40), '#000', .04); circle(g, 0, 0, .18, '#000', null, 0, .3); circle(g, -.14, -.16, .08, '#fff'); g.strokeStyle = '#a01b1b'; g.lineWidth = .02; for (let i = 0; i < 9; i++) { const a = r() * TAU; g.beginPath(); g.moveTo(Math.cos(a) * .9, Math.sin(a) * .35); g.lineTo(Math.cos(a) * .5, Math.sin(a) * .28); g.stroke(); } }); }
  if (k.dark || low) { const q = g.createLinearGradient(0, H * .55, 0, H); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, k.dark ? 'rgba(0,0,0,.72)' : 'rgba(255,255,255,.35)'); g.fillStyle = q; g.fillRect(0, H * .55, W, H * .45); }
  // lettering
  const P = W * .06, fillC = r0() < .5 ? k.ink : k.dark ? k.pop : pick(r0, ['#d81e2c', '#14204a', '#171220', '#fff']), edge = fillC === '#fff' ? '#171220' : k.edge, wt = k.font === F.serif ? 800 : k.font === F.sans ? 900 : '';
  if (id === 'mags') { g.fillStyle = s.sec.color; g.fillRect(0, 0, W, H * .2); title(g, s.en, P, H * .03, W - 2 * P, H * .15, F.block, '#fff', '#171220', 'center'); g.font = `900 ${W * .06}px ${F.sans}`; ['NEW SERIES STARTS', '3 COLOUR PAGES', 'FREE STICKERS'].forEach((x, i) => title(g, x, i === 1 ? W * .55 : P, H * (.62 + i * .1), W * .42, H * .09, F.block, ['#ffe600', '#fff', '#7dfcff'][i], '#171220')); }
  else {
    const jpBig = r0() < .42 && s.jp.length < 11;
    if (jpBig) { g.font = `${wt} 40px ${k.font === F.num ? F.block : k.font}`; const fs = W * .19, side = r0() < .5; vtext(g, s.jp, side ? W * .87 : W * .13, H * .04, fs, fillC, edge, H * .74); title(g, s.en, P, H * .8, W - 2 * P, H * .11, F.sans, k.dark ? '#fff' : '#171220', k.dark ? '#000' : '#fff', 'left', 900); }
    else { const y = low ? H * .64 : H * .04; const hh = title(g, s.en, P, y, W - 2 * P, H * .25, k.font, fillC, edge, r0() < .3 ? 'center' : 'left', wt); title(g, s.jp, P, y + hh + H * .008, W * .7, H * .04, F.sans, k.dark ? '#fff' : '#171220', k.dark ? '#000' : '#fff', 'left', 900); }
  }
  g.textBaseline = 'alphabetic'; g.fillStyle = k.dark ? '#000' : '#fff'; g.globalAlpha = .86; g.fillRect(0, H * .94, W, H * .06); g.globalAlpha = 1; g.fillStyle = k.dark ? '#fff' : '#171220'; g.font = `700 ${H * .032}px ${F.sans}`; g.textAlign = 'left'; g.fillText(s.author, P, H * .981); g.textAlign = 'right'; g.font = `700 ${H * .024}px ${F.sans}`; g.fillText(s.sec.label, W - P, H * .98);
  g.restore();
}
// Volume badge is drawn separately so one cover can serve every volume on the shelf.
export function badge(g, W, H, s, vol) { const R = W * .115, x = W * .86, y = H * .86; circle(g, x, y, R, '#fff', '#171220', W * .012); g.fillStyle = '#171220'; g.font = `${R * 1.25}px ${F.num}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(vol, x, y + R * .06); g.textBaseline = 'alphabetic'; }

export function spine(g, W, H, s) { // the number zone (68-76% down) stays empty: the shader prints the volume there
  const k = look(s), r = rng(s.id * 31 + 2), white = r() < .34 && !k.dark, base = white ? '#fbf8f1' : k.dark ? k.bg : hsl(k.h, 68, r() < .4 ? 40 : 64), light = !white && (k.dark || base.includes('40%'));
  g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip(); g.fillStyle = base; g.fillRect(0, 0, W, H);
  const ink = light ? '#fff' : '#171220', acc = s.sec.color, thin = s.sec.id === 'lightnovel';
  // cover art peeks round the edge
  g.save(); g.beginPath(); g.rect(0, 0, W, H * .13); g.clip(); g.fillStyle = k.bg2; g.fillRect(0, 0, W, H); const c = charFor(rng(s.id * 53 + 9), false, s.sec.id); g.translate(W * .5, H * .075); g.scale(W * .82, W * .82); if (s.sec.id === 'kids') { g.scale(.42, .42); critter(g, rng(s.id * 53 + 9), hsl(k.h + 200, 60, 72), '#fff'); } else person(g, c); g.restore();
  g.fillStyle = acc; g.fillRect(0, H * .13, W, H * .008);
  const jp = r() < .4, wt = k.font === F.serif ? 800 : k.font === F.sans ? 900 : ''; const fill = white && r() < .5 ? acc : ink;
  if (jp) { g.font = `${wt} 20px ${k.font === F.num ? F.block : k.font}`; vtext(g, s.jp, W * .5, H * .15, W * .7, fill, null, H * .36); g.save(); g.translate(W * .5, H * .525); g.rotate(Math.PI / 2); fit(g, s.en, H * .145, W * .42, F.sans, ink, 700); g.restore(); }
  else { g.save(); g.translate(W * .5, H * .15); g.rotate(Math.PI / 2); const m = fit(g, s.en, H * .5, W * .68, k.font, fill, wt, W); g.restore(); }
  g.font = `700 20px ${F.sans}`; g.save(); g.translate(W * .5, H * .78); g.rotate(Math.PI / 2); fit(g, s.author, H * .13, W * .36, F.sans, ink, 700); g.restore();
  g.fillStyle = acc; g.fillRect(0, H * .925, W, H * .075); g.fillStyle = '#fff'; g.font = `${W * .62}px ${F.block}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s.sec.label[0], W / 2, H * .965);
  g.restore(); return light;
}
function fit(g, text, w, fs, font, fill, wt, two) { g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = fill; g.font = `${wt} ${fs}px ${font}`; const m = g.measureText(text).width; if (two && m > w * 1.5) { let f = fs * .56, L; for (; f > 4; f *= .95) { g.font = `${wt} ${f}px ${font}`; L = wrap(g, text, w); if (L.length <= 2 && L.every(l => g.measureText(l).width <= w)) break; } L.forEach((l, i) => g.fillText(l, 0, (i - (L.length - 1) / 2) * f * 1.08)); return; } if (m > w) g.font = `${wt} ${fs * w / m}px ${font}`; g.fillText(text, 0, 0); }

/* ---------- inside pages: read right to left ---------- */
const LINES = ['行くぞ！', 'まさか…', 'え？', '静かに', 'ありがとう', 'まだだ！', '誰だ？', '約束だよ', 'もう遅い', 'なるほど', '走れ！', '……'];
export function page(g, W, H, s, n) {
  const r = rng(s.id * 211 + n * 17), id = s.sec.id; g.save(); g.fillStyle = '#fdfcf8'; g.fillRect(0, 0, W, H); const m = W * .06, G = W * .022, rows = pick(r, [[.34, .28, .38], [.42, .26, .32], [.5, .5], [.28, .44, .28]]); let y = m; const IH = H - 2 * m - W * .03;
  const c1 = charFor(rng(s.id * 53 + 9), true, id), c2 = charFor(rng(s.id * 97 + 3), true, id); let k = 0;
  for (const q of rows) { const h = q * IH - G, split = q > .45 ? 1 : r() < .75 ? 2 : 1, cut = split > 1 ? .36 + r() * .3 : 1, sl = split > 1 ? (r() - .5) * W * .09 : 0; const xs = [[m, m + (W - 2 * m) * cut]]; if (split > 1) xs.push([m + (W - 2 * m) * cut + G, W - m]);
    xs.forEach(([a, b], i) => { const L = i ? sl : 0, R = i === 0 && split > 1 ? sl : 0, P = [[a + L, y], [b + R, y], [b - R, y + h], [a - L, y + h]]; g.save(); poly(g, P); g.clip(); g.translate(a, y); const w = b - a, t = r() * 5 | 0; g.fillStyle = '#fff'; g.fillRect(-W, 0, W * 3, h);
      if (t === 0) speed(g, w, h, r, '#111', w / 2, h / 2, .3); else if (t === 1) dots(g, w, h, '#9a9a9a', W * .014, (x, y) => 1.1 - y); else if (t === 2) { grad(g, w, h, '#333', '#ddd'); skyline(g, w, h, h * .95, r, '#111', '#fff'); } else if (t === 3) { hills(g, w, h, h * .7, h * .05, r, '#bbb'); circle(g, w * .7, h * .28, h * .14, '#fff', '#111', W * .003); }
      const wide = w / h > 2.1, who = k++ % 2 ? c2 : c1; who.expr = r() * 5 | 0; const kid = id === 'kids', sc = Math.min(w * .62, h * (wide ? .9 : .62)); g.save(); g.translate(w * (.35 + r() * .3), h * (wide ? .55 : .52)); g.rotate((r() - .5) * .2); g.scale(sc * (kid ? .5 : 1), sc * (kid ? .5 : 1)); if (kid) critter(g, rng(s.id * 53 + 9), '#fff', '#eee'); else if (id === 'scifi' && r() < .4) robot(g, r, '#888', '#ddd'); else if (id === 'food' && r() < .4) { g.scale(.6, .6); bowl(g, r, '#777'); } else person(g, who); g.restore();
      const bx = r() < .5 ? w * .17 : w * .83, bw = Math.min(w * .15, W * .075), bh = Math.min(h * .32, W * .15); circle(g, bx, h * .1 + bh, bw, '#fff', '#111', W * .0035, bh); g.font = `20px ${F.sans}`; g.font = `700 20px ${F.sans}`; vtext(g, pick(r, LINES), bx, h * .1 + bh * .35, W * .036, '#111', null, bh * 1.35); g.restore(); poly(g, P, null, '#111', W * .006); }); y += h + G; }
  g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#444'; g.font = `700 ${W * .028}px ${F.sans}`; g.textAlign = 'center'; g.fillText(n + 6, W / 2, H - m * .55); g.restore();
}

/* ---------- mural strip for the walls: one long row of black and white panels ---------- */
export function mural(g, W, H, seed) { const r = rng(seed); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); let x = 0, i = 0; while (x < W) { const w = Math.min(H * (.6 + r() * 1.5), W - x < H * .7 ? 1e9 : 1e9), sl = (r() - .5) * H * .4, P = [[x + 6, 6], [x + w - 6 + sl, 6], [x + w - 6 - sl * 0, H - 6], [x + 6, H - 6]]; g.save(); g.beginPath(); g.rect(x + 5, 6, w - 10, H - 12); g.clip(); g.translate(x, 0); const t = i % 5; if (t === 0) speed(g, w, H, r, '#111'); else if (t === 1) { g.fillStyle = '#111'; g.fillRect(0, 0, w, H); dots(g, w, H, '#fff', H * .05, (a, b) => b * .9); } else if (t === 2) dots(g, w, H, '#888', H * .04, (a, b) => 1.1 - b); else if (t === 3) { g.fillStyle = '#e5262b'; g.fillRect(0, 0, w, H); } else { grad(g, w, H, '#222', '#eee'); skyline(g, w, H, H, r, '#111', '#fff'); }
    const sec = pick(r, ['shonen', 'scifi', 'shojo', 'fantasy', 'historical', 'horror', 'food', 'sports']); g.translate(w * (.4 + r() * .2), H * .56); g.rotate((r() - .5) * .25); const sc = H * (.62 + r() * .3); g.scale(sc, sc); if (sec === 'scifi' && r() < .6) robot(g, r, '#777', '#ddd'); else person(g, charFor(r, true, sec)); g.restore(); g.strokeStyle = '#111'; g.lineWidth = H * .018; g.strokeRect(x + 5, 6, w - 10, H - 12); x += w; i++; } }

export { vtext, title, dots, speed, rays, circle, poly, critter, wrap, hsl, robot, grad, skyline };
