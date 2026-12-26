import * as T from 'three';
// Alle Texturen entstehen hier per Code. Es werden keine Bilder geladen.
let seed = 7; export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function noise(n, cells, oct) { // kachelbares Wertrauschen
  const out = new Float32Array(n * n); let amp = 1, sum = 0;
  for (let o = 0; o < oct; o++) {
    const c = cells << o, g = new Float32Array(c * c).map(rnd), s = c / n;
    for (let y = 0; y < n; y++) { const fy = y * s, y0 = fy | 0, y1 = (y0 + 1) % c, ty = fy - y0, sy = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < n; x++) { const fx = x * s, x0 = fx | 0, x1 = (x0 + 1) % c, tx = fx - x0, sx = tx * tx * (3 - 2 * tx);
        const a = g[y0 * c + x0], b = g[y0 * c + x1], d = g[y1 * c + x0], e = g[y1 * c + x1];
        out[y * n + x] += amp * (a + (b - a) * sx + (d - a) * sy + (a - b - d + e) * sx * sy); } }
    sum += amp; amp *= .5;
  }
  for (let i = 0; i < out.length; i++) out[i] /= sum; return out;
}
export const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
export function tex(c, rx = 0, ry = rx, srgb = true) { const t = new T.CanvasTexture(c); if (rx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); } if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
function px(n, f) { return cv(n, n, (g) => { const im = g.createImageData(n, n), d = im.data; for (let i = 0; i < n * n; i++) { const [r, gg, b] = f(i, i % n, (i / n) | 0); d[i * 4] = r; d[i * 4 + 1] = gg; d[i * 4 + 2] = b; d[i * 4 + 3] = 255; } g.putImageData(im, 0, 0); }); }
function normal(h, n, k) { return px(n, (i, x, y) => { const l = h[y * n + (x + n - 1) % n], r = h[y * n + (x + 1) % n], u = h[((y + n - 1) % n) * n + x], d = h[((y + 1) % n) * n + x]; const nx = (l - r) * k, ny = (d - u) * k, q = 1 / Math.hypot(nx, ny, 1); return [(nx * q * .5 + .5) * 255, (ny * q * .5 + .5) * 255, (q * .5 + .5) * 255]; }); }
export function beton() {
  const n = 1024, a = noise(n, 4, 7), b = noise(n, 32, 4), c = noise(n, 3, 3);
  const col = px(n, i => { const v = 118 + (a[i] - .5) * 80 + (b[i] - .5) * 34 - Math.max(0, c[i] - .6) * 130; return [v * 1.0, v * .985, v * .95]; });
  const g = col.getContext('2d'); g.strokeStyle = 'rgba(40,38,34,.5)'; g.lineWidth = 3; g.strokeRect(0, 0, n, n);
  g.lineWidth = 1; for (let k = 0; k < 5; k++) { g.strokeStyle = 'rgba(50,46,42,.35)'; g.beginPath(); let x = rnd() * n, y = rnd() * n; g.moveTo(x, y); for (let i = 0; i < 26; i++) g.lineTo(x += (rnd() - .4) * 26, y += (rnd() - .5) * 26); g.stroke(); }
  for (let k = 0; k < 9; k++) { const x = rnd() * n, y = rnd() * n, r = 14 + rnd() * 50, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(30,26,20,.28)'); q.addColorStop(1, 'rgba(30,26,20,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  return { map: col, rough: px(n, i => { const v = 95 + a[i] * 120 + (b[i] - .5) * 60; return [v, v, v]; }), nor: normal(a.map((v, i) => v * .6 + b[i] * .4), n, 5) };
}
export function stahl() { // gebürsteter Stahl
  const n = 512, a = noise(n, 4, 5), l = new Float32Array(n).map(rnd);
  return { map: px(n, (i, x, y) => { const v = 176 + (l[y] - .5) * 34 + (a[i] - .5) * 40; return [v, v * 1.0, v * 1.015]; }), rough: px(n, (i, x, y) => { const v = 70 + l[y] * 60 + a[i] * 70; return [v, v, v]; }) };
}
export function lack() { const n = 512, a = noise(n, 4, 6), b = noise(n, 64, 2); return { map: px(n, i => { const v = 236 + (a[i] - .5) * 42 - (b[i] > .9 ? 16 : 0); return [v, v, v]; }), rough: px(n, i => { const v = 92 + a[i] * 90; return [v, v, v]; }), nor: normal(b, n, .7) }; }
export function trapez() { // Trapezblech
  const n = 256, h = new Float32Array(n * n); for (let i = 0; i < h.length; i++) { const p = (i % n) / n * 4 % 1; h[i] = p < .1 ? p * 10 : p < .5 ? 1 : p < .6 ? (.6 - p) * 10 : 0; } return normal(h, n, 3);
}
export function asphalt() { const n = 512, a = noise(n, 8, 6); return px(n, i => { const v = 52 + a[i] * 46; return [v, v, v * 1.03]; }); }
export function holz() { const n = 512, a = noise(n, 4, 5); return px(n, (i, x, y) => { const v = .75 + .25 * Math.sin(y * .22 + a[i] * 16) * .5 + a[i] * .3; return [186 * v, 142 * v, 92 * v]; }); }
export function gitter() { return cv(256, 256, g => { g.strokeStyle = '#9aa0a3'; g.lineWidth = 9; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 256); g.moveTo(0, i * 64); g.lineTo(256, i * 64); g.stroke(); } }); }
export function warnband() { return cv(256, 64, (g, w, h) => { g.fillStyle = '#f2c200'; g.fillRect(0, 0, w, h); g.fillStyle = '#17181a'; for (let i = -2; i < 6; i++) { g.beginPath(); g.moveTo(i * 64, h); g.lineTo(i * 64 + 32, h); g.lineTo(i * 64 + 96, 0); g.lineTo(i * 64 + 64, 0); g.fill(); } }); }
export function schild(l, o = {}) { const { bg = '#fff', fg = '#16181a', w = 512, h = 256, gr = 64, rand = 0 } = o; return cv(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); if (rand) { g.strokeStyle = rand; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); } g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = [].concat(l); L.forEach((t, i) => { let s = Array.isArray(t) ? t[1] : gr; const q = Array.isArray(t) ? t[0] : t; g.font = `600 ${s}px Barlow, Arial, sans-serif`; while (g.measureText(q).width > w - 50) g.font = `600 ${--s}px Barlow, Arial, sans-serif`; g.fillText(q, w / 2, h * (i + .5 + (L.length > 2 ? 0 : 0)) / L.length); }); }); }
export function zeichen(art) { // Sicherheitszeichen, eigene Zeichnung
  return cv(256, 256, g => { const blau = '#00539b';
    if (art === 'hand') { g.fillStyle = '#f7c600'; g.strokeStyle = '#111'; g.lineWidth = 14; g.lineJoin = 'round'; g.beginPath(); g.moveTo(128, 24); g.lineTo(240, 226); g.lineTo(16, 226); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#111'; g.fillRect(70, 184, 116, 16); g.fillRect(70, 104, 116, 0); g.beginPath(); g.moveTo(128, 100); g.lineTo(146, 130); g.lineTo(110, 130); g.fill(); g.fillRect(119, 128, 18, 26); g.beginPath(); g.roundRect(86, 160, 84, 14, 7); g.fill(); return; }
    g.fillStyle = blau; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(128, 122, 62, 0, 7); g.fill(); g.fillStyle = blau; g.strokeStyle = blau;
    if (art === 'ohr') { g.lineWidth = 12; g.beginPath(); g.arc(128, 122, 68, Math.PI, 0); g.stroke(); g.beginPath(); g.roundRect(48, 100, 34, 62, 12); g.roundRect(174, 100, 34, 62, 12); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.stroke(); }
    if (art === 'brille') { g.beginPath(); g.roundRect(72, 96, 50, 34, 10); g.roundRect(134, 96, 50, 34, 10); g.fill(); g.fillRect(118, 104, 20, 8); }
    if (art === 'schuh') { g.fillStyle = '#fff'; g.fillRect(50, 60, 156, 130); g.fillStyle = blau; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(76, 70); g.lineTo(130, 70); g.lineTo(134, 118); g.quadraticCurveTo(190, 126, 196, 168); g.lineTo(76, 168); g.fill(); g.fillRect(72, 174, 128, 12); } });
}
export function himmel() { // Morgen über dem Hönnetal, stilisiert
  return cv(2048, 1024, (g, w, h) => { const s = g.createLinearGradient(0, 0, 0, h * .8); s.addColorStop(0, '#6f97bd'); s.addColorStop(.45, '#c9cfd0'); s.addColorStop(.72, '#ffd9a4'); s.addColorStop(1, '#ffc27d'); g.fillStyle = s; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 46; i++) { const x = rnd() * w, y = h * (.12 + rnd() * .42), r = 60 + rnd() * 190; g.save(); g.translate(x, y); g.scale(1, .13); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, 'rgba(255,240,222,.55)'); q.addColorStop(1, 'rgba(255,240,222,0)'); g.fillStyle = q; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); }
    [['#a9b3b3', .60, 60, 340], ['#879892', .66, 70, 250], ['#647a6c', .73, 60, 190], ['#435a49', .82, 46, 150]].forEach(([c, y, a, f], k) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 6) { const j = k > 1 ? Math.abs(Math.sin(x * .19 + k)) * 7 + Math.abs(Math.sin(x * .071)) * 6 : 0; g.lineTo(x, h * y - a * (Math.sin(x / f + k * 2) * .5 + Math.sin(x / f * 2.3 + k) * .28 + .3) - j); } g.lineTo(w, h); g.fill(); });
    // Ort mit Kirchturm
    for (let i = 0; i < 60; i++) { const x = 560 + i * 15 + rnd() * 8, y = h * .80 + rnd() * 30, b = 14 + rnd() * 14, t = 12 + rnd() * 10; g.fillStyle = ['#d8cdbd', '#cbb9a2', '#e2dacd'][i % 3]; g.fillRect(x, y, b, t); g.fillStyle = ['#7a4636', '#4e4a4c', '#8a5140'][i % 3]; g.beginPath(); g.moveTo(x - 2, y); g.lineTo(x + b / 2, y - 9); g.lineTo(x + b + 2, y); g.fill(); }
    g.fillStyle = '#b9aa95'; g.fillRect(996, h * .80 - 62, 24, 80); g.fillStyle = '#43545a'; g.beginPath(); g.moveTo(992, h * .80 - 62); g.lineTo(1008, h * .80 - 122); g.lineTo(1024, h * .80 - 62); g.fill();
    g.fillStyle = '#3c4d3d'; g.fillRect(0, h * .87, w, h); });
}

export function logo(g, n) { // Zeichen des Hönnewerks: H als Pressenrahmen, zwei Punkte, gebogenes Blech
  const e = n / 100; g.save(); g.scale(e, e); g.fillStyle = '#0c4650'; g.beginPath(); g.roundRect(0, 0, 100, 100, 21); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(20, 27, 14, 56, 2.5); g.roundRect(66, 27, 14, 56, 2.5); g.fill(); g.fillStyle = '#f0b800'; g.fillRect(34, 44, 32, 13); g.beginPath(); g.moveTo(44, 57); g.lineTo(56, 57); g.lineTo(53, 64); g.lineTo(47, 64); g.fill(); g.beginPath(); g.arc(41, 23, 6.2, 0, 7); g.arc(59, 23, 6.2, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(41, 70); g.lineTo(41, 80); g.lineTo(60, 80); g.stroke(); g.restore(); }
