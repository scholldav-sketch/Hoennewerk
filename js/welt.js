import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone as klon } from 'three/addons/utils/SkeletonUtils.js';
import * as X from './textur.js?v=2612271852';
import { bauHof } from './hof.js?v=2612271852';
import { fahrzeugBau } from './fahrzeuge.js?v=2612271852';
const PI = Math.PI, V = (x, y, z) => new T.Vector3(x, y, z);

export async function bau(scene, stufe, melde) {
  const W = { hit: [], leute: {}, stufe };
  // ---------- Materialien ----------
  melde('Oberflächen', .05); await 0;
  const bt = X.beton(), st = X.stahl(), lk = X.lack(), tn = X.trapez();
  const M = (o) => new T.MeshStandardMaterial(o), t = X.tex;
  const lmap = t(lk.map, 1), lr = t(lk.rough, 1, 1, false), ln = t(lk.nor, 1, 1, false);
  const lackM = (c, r = .62) => M({ color: c, map: lmap, roughnessMap: lr, roughness: r * 1.9, normalMap: ln, normalScale: new T.Vector2(.3, .3), metalness: .05 });
  const sm = t(st.map, 1), sr = t(st.rough, 1, 1, false);
  const m = W.m = {
    boden: M({ map: t(bt.map, 1), roughnessMap: t(bt.rough, 1, 1, false), roughness: 1, normalMap: t(bt.nor, 1, 1, false), normalScale: new T.Vector2(.5, .5) }),
    wand: M({ color: '#d9dcd8', normalMap: t(tn, 1, 1, false), roughness: .55, metalness: .1 }), sockel: M({ color: '#8d9190', map: lmap, roughness: .9 }),
    dach: M({ color: '#b9bdbc', normalMap: t(tn, 1, 1, false), roughness: .7 }),
    traeger: lackM('#5d7f86'), petrol: lackM('#1d6470', .5), hell: lackM('#dfe1dc', .5), dunkel: lackM('#2c3234', .55), gelb: lackM('#f0b800', .5), rot: lackM('#c22a1c', .45), blau: lackM('#1f5fa8', .5), orange: lackM('#e06a1b', .5),
    stahl: M({ map: sm, roughnessMap: sr, metalness: 1, roughness: .85 }), chrom: M({ color: '#e6e9ea', metalness: 1, roughness: .14 }), werkz: M({ color: '#8f979b', map: sm, roughnessMap: sr, metalness: 1, roughness: .7 }),
    gummi: M({ color: '#1b1c1d', roughness: .85 }), holz: M({ map: t(X.holz(), 1), roughness: .85 }), alu: M({ color: '#c9cdcf', metalness: .9, roughness: .38 }),
    gitter: M({ map: t(X.gitter(), 1), alphaTest: .4, side: 2, metalness: .7, roughness: .45 }), warn: M({ map: t(X.warnband(), 1), roughness: .6 }),
    led: new T.MeshBasicMaterial({ color: new T.Color(3.1, 3.1, 2.95) }), glas: new T.MeshStandardMaterial({ color: '#a8c4c8', transparent: true, opacity: .16, roughness: .04, metalness: .1, depthWrite: false }),
    linie: M({ color: '#e9b500', roughness: .7, polygonOffset: true, polygonOffsetFactor: -2 }), weg: M({ color: '#7f8a84', map: lmap, roughness: .55, polygonOffset: true, polygonOffsetFactor: -1 }), karton: M({ color: '#b08a5c', roughness: .9 }), papier: M({ color: '#f4f2ea', roughness: .9 }), gruen: lackM('#2f8f4e')
  };
  m.band = m.stahl.clone(); m.band.map = sm.clone(); m.band.color.set('#eef1f3'); m.band.roughness = .55;
  // ---------- Baukasten: Teile je Material sammeln, am Ende zusammenfassen ----------
  const uvw = (g, s) => { const p = g.attributes.position, n = g.attributes.normal, u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { const x = Math.abs(n.getX(i)), y = Math.abs(n.getY(i)), z = Math.abs(n.getZ(i)); let a, b; if (y >= x && y >= z) { a = p.getX(i); b = p.getZ(i); } else if (x > z) { a = p.getZ(i); b = p.getY(i); } else { a = p.getX(i); b = p.getY(i); } u[i * 2] = a / s; u[i * 2 + 1] = b / s; } g.setAttribute('uv', new T.BufferAttribute(u, 2)); return g; };
  const SK = new Map([[m.boden, 5], [m.wand, 1], [m.dach, 1], [m.gitter, .2], [m.warn, .5], [m.stahl, .8], [m.band, .6]]);
  class Bau { constructor() { this.l = new Map(); }
    g(mat, geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { if (geo.index) geo = geo.toNonIndexed(); geo.applyMatrix4(new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), V(1, 1, 1))); uvw(geo, SK.get(mat) || 1.6); (this.l.get(mat) || this.l.set(mat, []).get(mat)).push(geo); return this; }
    b(mat, w, h, d, x, y, z, r = 0, rx = 0, ry = 0, rz = 0) { return this.g(mat, r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)) : new T.BoxGeometry(w, h, d), x, y, z, rx, ry, rz); }
    c(mat, r, l, x, y, z, ax = 'y', r2 = r, seg = 24) { return this.g(mat, new T.CylinderGeometry(r2, r, l, seg), x, y, z, ax === 'z' ? PI / 2 : 0, 0, ax === 'x' ? PI / 2 : 0); }
    fertig(eltern, schatten = true) { const G = new T.Group(); for (const [mat, gs] of this.l) { for (const g of gs) for (const k in g.attributes) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); const me = new T.Mesh(mergeGeometries(gs), mat); me.castShadow = schatten && mat !== m.led && mat !== m.glas && mat !== m.linie && mat !== m.weg; me.receiveShadow = mat !== m.led; G.add(me); } eltern.add(G); return G; } }
  W.Bau = Bau; W.SK = SK;
  const tafel = (c, w, h, x, y, z, ry = 0, o = {}) => { const me = new T.Mesh(new T.PlaneGeometry(w, h), M({ map: t(c), roughness: .6, transparent: !!o.alpha, alphaTest: o.alpha ? .3 : 0, emissive: o.leucht ? '#fff' : '#000', emissiveMap: o.leucht ? t(c) : null, emissiveIntensity: o.leucht || 0 })); me.position.set(x, y, z); me.rotation.y = ry; me.receiveShadow = true; scene.add(me); return me; };
  const wand = (x0, x1, z0, z1) => W.hit.push([x0, x1, z0, z1]);

  // ---------- Halle: x -18..18, z -11..11 ----------
  melde('Halle', .2); await 0;
  const h = new Bau();
  h.g(m.boden, new T.PlaneGeometry(36, 22), 0, 0, 0, -PI / 2);
  // Rückwand, Westwand
  h.b(m.sockel, 36, 1.2, .3, 0, .6, -11.15).b(m.wand, 36, 7.6, .3, 0, 5, -11.15);
  h.b(m.sockel, .3, 1.2, 22, -18.15, .6, 0).b(m.wand, .3, 7.6, 22, -18.15, 5, 0);
  // Ostwand mit Rolltor z -7..-2
  h.b(m.wand, .3, 8.8, 4, 18.15, 4.4, -9).b(m.wand, .3, 8.8, 13, 18.15, 4.4, 4.5).b(m.wand, .3, 4, 5, 18.15, 6.8, -4.5);
  h.b(m.gelb, .4, 4.8, .14, 17.95, 2.4, -7).b(m.gelb, .4, 4.8, .14, 17.95, 2.4, -2).b(m.alu, .5, .6, 5.2, 17.8, 5, -4.5, .1);
  // Fensterwand vorn
  h.b(m.sockel, 36, 1.2, .3, 0, .6, 11.15).b(m.wand, 36, 3, .3, 0, 2.7, 11.15).b(m.wand, 36, 1.6, .3, 0, 8, 11.15);
  for (let i = 0; i <= 6; i++) h.b(m.wand, i % 6 ? 1.1 : .9, 3, .3, -18 + i * 6 + (i ? i === 6 ? -.4 : 0 : .4), 5.7, 11.15);
  for (let i = 0; i < 6; i++) { const cx = -15 + i * 6; for (let k = -1; k <= 1; k++) h.b(m.dunkel, .07, 3, .12, cx + k * 1.63, 5.7, 11.1); h.b(m.dunkel, 4.9, .07, .12, cx, 5.7, 11.1); }
  // Dach, Stützen, Binder
  h.b(m.dach, 36.6, .2, 22.6, 0, 8.9, 0);
  for (let i = 0; i <= 6; i++) { const x = -17.7 + i * 5.9; for (const z of [-10.7, 10.7]) { h.b(m.traeger, .3, 8.6, .05, x, 4.3, z - .14).b(m.traeger, .3, 8.6, .05, x, 4.3, z + .14).b(m.traeger, .05, 8.6, .26, x, 4.3, z).b(m.traeger, .5, .1, .7, x, 6.35, z - Math.sign(z) * .45); if (z < 0) h.b(m.warn, .36, 1.1, .4, x, .55, z); }
    h.b(m.traeger, .14, .14, 21.4, x, 8.7, 0).b(m.traeger, .14, .14, 21.4, x, 7.75, 0); for (let k = 0; k < 12; k++) h.b(m.traeger, .07, 1.28, .07, x, 8.22, -9.8 + k * 1.78, 0, (k % 2 ? 1 : -1) * .78); }
  for (const z of [-9.9, 9.9]) h.b(m.gelb, 35.6, .34, .2, 0, 6.58, z).b(m.stahl, 35.6, .06, .07, 0, 6.78, z);
  // Lichtbänder
  for (const z of [-5.5, 0, 5.5]) for (let i = 0; i < 5; i++) { h.b(m.hell, 3, .1, .24, -14 + i * 7, 7.55, z).b(m.led, 2.9, .02, .17, -14 + i * 7, 7.49, z); }
  // Rohre und Kabeltrasse
  h.c(m.blau, .06, 35, 0, 5.4, -10.75, 'x').c(m.gruen, .045, 35, 0, 5.15, -10.75, 'x'); h.b(m.alu, 35, .08, .35, 0, 4.7, -10.8);
  // Gehweg und Linien
  h.g(m.weg, new T.PlaneGeometry(33, 2.2), .2, .004, 2.7, -PI / 2);
  for (const z of [1.55, 3.85]) h.g(m.linie, new T.PlaneGeometry(33, .1), .2, .006, z, -PI / 2);
  for (const [a, b, c, d] of [[-11.6, -8.6, -4.6, -1.5], [2.2, 4.4, -4.2, -1.8]]) { h.g(m.linie, new T.PlaneGeometry(b - a, .08), (a + b) / 2, .006, c, -PI / 2).g(m.linie, new T.PlaneGeometry(b - a, .08), (a + b) / 2, .006, d, -PI / 2).g(m.linie, new T.PlaneGeometry(.08, d - c), a, .006, (c + d) / 2, -PI / 2).g(m.linie, new T.PlaneGeometry(.08, d - c), b, .006, (c + d) / 2, -PI / 2); }

  // ---------- Coillager ----------
  for (const x of [-15.5, -13.3, -11.1]) { h.b(m.dunkel, 1.3, .16, 1, x, .1, 6.6, .02).b(m.holz, .2, .3, .9, x - .42, .3, 6.6, .02, 0, 0, -.5).b(m.holz, .2, .3, .9, x + .42, .3, 6.6, .02, 0, 0, .5); wand(x - .7, x + .7, 6.05, 7.2); }
  // Regal hinten links mit Coils und Kisten
  const regal = (x, z, n) => { for (let i = 0; i <= n; i++) for (const d of [-.45, .45]) h.b(m.blau, .09, 4.2, .09, x + i * 2.4, 2.1, z + d); for (let e = 0; e < 3; e++) { for (const d of [-.45, .45]) h.b(m.orange, n * 2.4, .13, .06, x + n * 1.2, .35 + e * 1.45, z + d); h.b(m.holz, n * 2.4, .03, .9, x + n * 1.2, .43 + e * 1.45, z); for (let k = 0; k < n * 2; k++) { const r = X.rnd(), kx = x + .65 + k * 1.18; if (r < .35) h.b(m.karton, .8, .4 + r, .7, kx, .65 + r / 2 + e * 1.45, z, .01); else if (r < .7) { h.b(m.blau, .75, .42, .6, kx, .66 + e * 1.45, z, .03); h.b(m.werkz, .66, .1, .5, kx, .85 + e * 1.45, z); } else if (r < .92) h.b(m.werkz, .7, .34, .55, kx, .62 + e * 1.45, z, .02).b(m.werkz, .7, .1, .55, kx, .9 + e * 1.45, z, .02); } } wand(x - .1, x + n * 2.4 + .1, z - .55, z + .55); };
  regal(-17.2, -10, 3); regal(9.6, -10, 1);

  // ---------- Haspel ----------
  h.b(m.petrol, 1.5, .3, 1.1, -10, .15, -4.05, .04).b(m.petrol, .7, 1.7, .7, -10, .95, -4.15, .06).b(m.hell, .5, .7, .3, -10, 1.25, -4.65, .04).c(m.dunkel, .2, .5, -10, .6, -4.7, 'x'); h.c(m.stahl, .1, .5, -10, 1.25, -3.6, 'z');
  wand(-10.9, -9.1, -4.9, -2.5);
  { // Einzelteile für die Sichtprüfung: Lagerflansch, Hydraulikschlauch, Abdeckung, Andrückrolle
    const X0 = -10, zf = -3.8; h.c(m.hell, .3, .05, X0, 1.25, zf + .02, 'z', .3, 40); h.c(m.dunkel, .15, .07, X0, 1.25, zf + .03, 'z'); const bolz = (b, i) => { const a = i * PI / 4 + PI / 8, x = X0 + Math.cos(a) * .24, y = 1.25 + Math.sin(a) * .24; b.c(m.chrom, .03, .035, x, y, zf + .06, 'z', .03, 6); }; for (let i = 0; i < 8; i++) if (i !== 2) bolz(h, i);
    const loch = a => h.c(m.gummi, .02, .004, X0 + Math.cos(a) * .24, 1.25 + Math.sin(a) * .24, zf + .047, 'z', .02, 16); loch(5 * PI / 8);
    const kurve = new T.CatmullRomCurve3([V(-10.3, 1.52, zf), V(-10.42, 1.5, -3.62), V(-10.52, 1.2, -3.56), V(-10.5, .75, -3.6), V(-10.56, .42, -3.62), V(-10.56, .3, -3.64)]); h.g(m.gummi, new T.TubeGeometry(kurve, 40, .026, 12)); h.c(m.chrom, .034, .07, -10.3, 1.52, zf + .03, 'z', .034, 6).c(m.chrom, .034, .07, -10.56, .335, -3.64, 'y', .034, 6);
    h.b(m.gelb, .06, .8, .08, -10.4, 2.0, -4.1, .01).c(m.gummi, .08, .22, -10.4, 2.4, -4.0, 'z'); h.b(m.dunkel, .36, .44, .012, X0 + .12, .66, zf - .002);
    for (const x of [-.65, .65]) for (const z of [-.45, .45]) h.c(m.chrom, .035, .03, X0 + x, .315, -4.05 + z, 'y', .035, 6);
    const oel = M({ color: '#4a2c08', roughness: .04, metalness: .25 }), schwarz = M({ color: '#080808', roughness: 1 }), F = {}, O = {}, neu = f => { const b = new Bau(); f(b); return b.fertig(scene); };
    O.schraube = neu(b => bolz(b, 2)); O.haube = neu(b => { b.b(m.hell, .4, .48, .02, X0 + .12, .66, zf + .012, .006); for (const x of [-.16, .16]) for (const y of [-.2, .2]) b.c(m.chrom, .014, .012, X0 + .12 + x, .66 + y, zf + .026, 'z', .014, 6); });
    F.haube = neu(b => { b.b(m.hell, .4, .48, .02, X0 + .47, .64, zf + .17, .006, 0, -1.15, -.05); [[m.rot, -.06], [m.blau, 0], [m.gelb, .06], [m.gruen, .11]].forEach(([k, x], i) => b.g(k, new T.TubeGeometry(new T.CatmullRomCurve3([V(X0 + .12 + x, .86, zf + .01), V(X0 + .1 + x * .6, .72, zf + .06 + i * .01), V(X0 + .14 + x * 1.3, .58, zf + .05), V(X0 + .12 + x, .46, zf + .01)]), 20, .011, 8))); });
    F.riss = neu(b => { const p = [[-.066, .044], [-.05, .021], [-.031, .026], [-.012, .003], [.004, .008], [.019, -.014], [.034, -.012], [.047, -.034]]; for (let i = 1; i < p.length; i++) { const [x1, y1] = p[i - 1], [x2, y2] = p[i], l = Math.hypot(x2 - x1, y2 - y1); b.b(schwarz, l + .003, .0065 - i * .0006, .003, -9.81 + (x1 + x2) / 2, 1.25 + (y1 + y2) / 2, -2.829, 0, 0, 0, Math.atan2(y2 - y1, x2 - x1)); } const q = [[-.066, 0], [-.052, .035], [-.058, .07], [-.043, .1], [-.047, .14]]; for (let i = 1; i < q.length; i++) { const [x1, z1] = q[i - 1], [x2, z2] = q[i], l = Math.hypot(x2 - x1, z2 - z1); b.b(schwarz, l + .003, .003, .0065, -9.81 + (x1 + x2) / 2, 1.301, -2.83 - (z1 + z2) / 2, 0, 0, Math.atan2(z2 - z1, x2 - x1)); } });
    F.rest = neu(b => { let y = .974, z = -2.95; [0, 0, .5, 1.1, 1.5, 1.75, 1.6, 1.2].forEach((w, i) => { const l = .042, y2 = y - Math.sin(w) * l, z2 = z + Math.cos(w) * l; b.b(m.chrom, .08 - i * .002, .005, l + .004, -10.01 - i * .003, (y + y2) / 2, (z + z2) / 2, 0, w, 0, 0); y = y2; z = z2; }); });
    F.schlauch = neu(b => { const d = (x, y, z, q) => { const g = new T.SphereGeometry(q, 12, 10); g.scale(1, 1.45, 1); b.g(oel, g, x, y, z); }; d(-10.5, .74, -3.565, .021); d(-10.51, .66, -3.57, .017); d(-10.53, .57, -3.575, .019); d(-10.55, .48, -3.58, .015); b.g(oel, new T.TorusGeometry(.03, .012, 8, 20), -10.5, .78, -3.6, PI / 2); const fl = (q, x, y, z, sx, sz) => { const g = new T.CylinderGeometry(q, q, .004, 36); g.scale(sx, 1, sz); b.g(oel, g, x, y, z); }; fl(.15, -10.52, .303, -3.66, 1.1, .8); b.b(oel, .05, .26, .006, -10.5, .17, -3.497, .002).b(oel, .03, .17, .006, -10.43, .2, -3.497, .002); fl(.2, -10.46, .012, -3.34, 1.4, .8); fl(.08, -10.12, .012, -3.27, 1.2, 1); });
    W.haspelMangel = l => { for (const k in F) F[k].visible = l.includes(k); for (const k in O) O[k].visible = !l.includes(k); }; W.haspelMangel([]);
  }
  // ---------- Richtmaschine ----------
  h.b(m.petrol, 1.6, .95, 1.1, -7, .48, -3, .05).b(m.petrol, 1.5, .5, .14, -7, 1.35, -3.42, .03).b(m.petrol, 1.5, .5, .14, -7, 1.35, -2.58, .03).b(m.hell, 1.4, .16, .95, -7, 1.68, -3, .04);
  for (let i = 0; i < 4; i++) h.c(m.chrom, .055, .7, -7.45 + i * .3, 1.235, -3, 'z').c(m.chrom, .055, .7, -7.3 + i * .3, 1.365, -3, 'z').c(m.gelb, .05, .05, -7.45 + i * .3, 1.78, -3);
  h.b(m.dunkel, .4, .5, .04, -7, .55, -2.44, .01); h.b(m.hell, .5, .8, .3, -7, 2.2, -3.6, .03);
  // Schutzzaun vor Richtmaschine
  for (const x of [-8.4, -7, -5.6, -4.2]) h.b(m.gelb, .06, 1.6, .06, x, .8, -1.9); h.b(m.dunkel, 4.2, .04, .04, -6.3, 1.58, -1.9).b(m.dunkel, 4.2, .04, .04, -6.3, .16, -1.9).b(m.gitter, 4.2, 1.4, .001, -6.3, .87, -1.9); wand(-8.6, -4, -4, -1.75);

  // ---------- Pressen (Linie 3 in Betrieb durch Spieler, Linie 4 im Hintergrund) ----------
  melde('Pressenlinie', .4); await 0;
  const presse = (px, pz, farbe) => { const p = new Bau(), f = m[farbe];
    p.b(m.dunkel, 3.1, .12, 2.3, 0, .06, 0, .02).b(f, 2.7, .85, 1.9, 0, .52, 0, .06).b(m.werkz, 2.0, .16, 1.35, 0, 1.0, 0, .015);
    for (const a of [-1.12, 1.12]) for (const b of [-.72, .72]) p.b(f, .42, 2.5, .44, a, 2.1, b, .05);
    p.b(f, 2.7, 1.25, 1.9, 0, 3.95, 0, .08).b(m.hell, 2.3, .6, .06, 0, 3.95, .96, .02).b(f, 1.5, .5, 1.3, 0, 4.78, 0, .08);
    p.c(m.hell, .62, .34, -.35, 4.0, -1.12, 'z', .62, 40).c(m.dunkel, .3, .5, .85, 4.75, -.3, 'x').c(m.dunkel, .09, .38, -.35, 4, -1.34, 'z');
    for (const a of [-.8, .8]) p.c(m.chrom, .05, .9, a, 3.05, .3).c(m.chrom, .05, .9, a, 3.05, -.3);
    p.b(m.warn, 2.72, .1, .02, 0, .9, .955); for (const a of [-1.12, 1.12]) p.b(m.gelb, .09, 1.7, .09, a, 1.95, 1.02, .01).b(m.dunkel, .05, 1.6, .02, a, 1.95, 1.07);
    p.b(m.hell, .8, 2, .5, 2.0, 1.05, -1.4, .02).b(m.dunkel, .03, .3, .03, 2.25, 1.2, -1.14); // Schaltschrank
    p.c(m.gummi, .03, 1.6, 1.36, 3.2, -.9).c(m.gummi, .03, 1.6, 1.42, 3.2, -.84);
    const G = p.fertig(scene); G.position.set(px, 0, pz);
    const s = new Bau(); s.b(m.hell, 1.7, .62, 1.2, 0, 0, 0, .04).b(m.werkz, 1.75, .1, 1.25, 0, -.34, 0, .01).b(m.warn, 1.72, .09, .02, 0, -.2, .61); const ram = s.fertig(G); ram.position.y = 2.62;
    const amp = []; ['#ff2a1a', '#ffb400', '#25d05a'].forEach((c, i) => { const a = new T.Mesh(new T.CylinderGeometry(.06, .06, .12, 16), M({ color: c, emissive: c, emissiveIntensity: .05, roughness: .3 })); a.position.set(1.15, 5.06 - i * .13, .7); G.add(a); amp.push(a); }); const fu = new T.Mesh(new T.CylinderGeometry(.02, .02, .2, 8), m.alu); fu.position.set(1.15, 4.66, .7); G.add(fu);
    return { G, ram, amp }; };
  const P = W.presse = presse(-2, -3, 'petrol'), P4 = W.presse4 = presse(9, -6.4, 'blau');
  wand(-3.6, -.4, -5, -1.75); wand(7.4, 11.6, -8.2, -5);
  // Werkzeug (Ober- und Unterteil) nur in Linie 3 beweglich; Linie 4 fest
  const wkz = () => { const u = new Bau(), o = new Bau(); u.b(m.werkz, 1.3, .1, .8, 0, 0, 0, .008).b(m.stahl, 1.1, .09, .42, 0, .095, 0, .006); for (const a of [-.56, .56]) for (const b of [-.32, .32]) u.c(m.chrom, .035, .55, a, .3, b); o.b(m.werkz, 1.3, .12, .8, 0, 0, 0, .008).b(m.stahl, 1.05, .12, .4, 0, -.12, 0, .006); for (let i = 0; i < 6; i++) o.b(m.chrom, .05 + i % 3 * .03, .1, .09, -.44 + i * .17, -.22, 0); for (const a of [-.56, .56]) for (const b of [-.32, .32]) o.c(m.gelb, .055, .13, a, 0, b); return [u, o]; };
  { const [u, o] = wkz(); W.wu = u.fertig(P.G); W.wu.position.y = 1.13; W.wo = o.fertig(P.ram); W.wo.position.y = -.45; const [u4, o4] = wkz(); u4.fertig(P4.G).position.y = 1.13; o4.fertig(P4.ram).position.y = -.45; }
  // Schutztür (gleitet nach oben)
  { const d = new Bau(); d.b(m.gelb, 1.85, .06, .05, 0, .72, 0).b(m.gelb, 1.85, .06, .05, 0, -.72, 0).b(m.gelb, .06, 1.5, .05, -.92, 0, 0).b(m.gelb, .06, 1.5, .05, .92, 0, 0).b(m.glas, 1.8, 1.44, .02, 0, 0, 0).b(m.dunkel, .3, .05, .06, 0, -.6, .05); W.tuer = d.fertig(P.G); W.tuer.position.set(0, 1.86, 1.0); W.tuer.userData.zu = 1.86; const g = new T.Mesh(new T.PlaneGeometry(1.8, 1.44), m.glas); g.position.set(0, 1.9, 1); P4.G.add(g); }
  // Sicherung: Bolzen für den Stößel, Schloss am Hauptschalter, vergessener Schlüssel, Ständer der Haspel
  { const b = new Bau(); for (const a of [-1, 1]) b.c(m.rot, .055, .52, a * 1.0, 2.19, .55, 'x').c(m.rot, .1, .05, a * 1.36, 2.19, .55, 'x').b(m.warn, .1, .16, .01, a * 1.36, 2.02, .56); W.riegel = b.fertig(P.G); W.riegel.visible = false; const c = new Bau(); c.b(m.rot, .075, .085, .035, .95, 1.17, -1.04, .008).g(m.chrom, new T.TorusGeometry(.028, .008, 8, 16, PI), .95, 1.21, -1.04).b(m.papier, .09, .13, .004, 1.04, 1.11, -1.05, 0, 0, 0, .12); W.schloss = c.fertig(scene); W.schloss.visible = false; const d = new Bau(); d.b(m.chrom, .26, .02, .035, 0, 0, 0, .006, 0, .4).b(m.chrom, .06, .022, .075, .14, 0, -.06, .008, 0, .4); W.vergessen = d.fertig(P.G); W.vergessen.position.set(.35, 1.1, .42); }
  // Vorschub
  h.b(m.dunkel, .7, .9, .8, -4, .45, -3, .04).b(m.hell, .62, .24, .6, -4, 1.02, -3, .03).b(m.hell, .62, .2, .6, -4, 1.52, -3, .03).c(m.chrom, .06, .4, -4.1, 1.225, -3, 'z').c(m.chrom, .06, .4, -4.1, 1.355, -3, 'z').b(m.gelb, .1, .12, .1, -3.9, 1.68, -3, .02);
  // Rutsche und Förderband
  h.b(m.stahl, .9, .03, .34, -.55, 1.02, -3, 0, 0, 0, -.32).b(m.stahl, .9, .12, .02, -.55, 1.08, -2.83, 0, 0, 0, -.32).b(m.stahl, .9, .12, .02, -.55, 1.08, -3.17, 0, 0, 0, -.32);
  { const a = .15; h.b(m.alu, 3.0, .1, .5, 1.25, .92, -3, .01, 0, 0, a).b(m.gummi, 2.94, .02, .4, 1.24, .985, -3, 0, 0, 0, a); for (const x of [.1, 2.3]) for (const z of [-3.2, -2.8]) h.b(m.alu, .06, .8 + (x > 1 ? .22 : 0), .06, x, .4 + (x > 1 ? .11 : 0), z); h.c(m.gummi, .06, .42, -.22, .7, -3, 'z').c(m.gummi, .06, .42, 2.72, 1.14, -3, 'z').b(m.dunkel, .35, .25, .25, 2.3, .9, -3.4, .03); } wand(-.4, 2.6, -3.5, -2.5);
  // Bedienpult
  h.b(m.hell, .5, 1, .35, .15, .5, -1.15, .04).b(m.dunkel, .62, .06, .5, .15, 1.03, -1.1, .02, .3); wand(-.15, .45, -1.4, -.85);
  W.hmi = tafel(X.schild([['Linie 3', 60], ['bereit', 80]], { bg: '#0c4650', fg: '#fff' }), .52, .34, .15, 1.36, -1.2, 0, { leucht: .9 }); W.hmi.rotation.x = -.18; h.b(m.dunkel, .6, .42, .05, .15, 1.36, -1.235, .02, -.18).c(m.dunkel, .025, .25, .15, 1.1, -1.24);
  for (const [i, c] of [[0, 'rot'], [1, 'gruen'], [2, 'blau']]) h.c(m[c], .035, .04, 0 + i * .13, 1.085, -1.02);
  W.hmiSetze = (a, b, bg = '#0c4650') => { W.hmi.material.map.dispose(); const c = t(X.schild([[a, 60], [b, 80]], { bg, fg: '#fff' })); W.hmi.material.map = c; W.hmi.material.emissiveMap = c; };

  // ---------- Prüfgegenstände an der Presse: Not-Halt, Türschalter, Wartungseinheit, Schmierung ----------
  h.b(m.gelb, .18, .22, .1, -3.75, 1.35, -1.72, .02).c(m.rot, .05, .06, -3.75, 1.35, -1.64, 'z'); h.b(m.gelb, .05, 1.3, .05, -3.75, .65, -1.75);
  h.b(m.dunkel, .5, .5, .08, 1.7, 1.25, -4.95 + .9, .02).c(m.alu, .06, .26, 1.58, 1.2, -3.95).c(m.alu, .06, .26, 1.8, 1.2, -3.95).c(m.hell, .075, .04, 1.7, 1.42, -3.97, 'z'); // Luft neben Förderband hinten
  h.b(m.hell, .4, .6, .3, -5.0, .75, -1.6, .03).c(m.glas, .05, .28, -5.0, .8, -1.42).c(m.gelb, .045, .1, -5.0, .7, -1.42);
  // ---------- Leitstand, Messplatz, Spinde ----------
  h.b(m.hell, 1.5, .06, .7, 8.6, 1.05, 5.4, .02).b(m.dunkel, 1.4, .95, .6, 8.6, .5, 5.4, .02).b(m.dunkel, .62, .4, .04, 8.9, 1.42, 5.35, .02, 0, PI).b(m.dunkel, .06, .2, .06, 8.9, 1.15, 5.35).b(m.papier, .21, .005, .3, 8.25, 1.085, 5.35).b(m.papier, .21, .005, .3, 8.45, 1.09, 5.45, 0, 0, .3); wand(7.8, 9.4, 4.95, 5.85);
  h.b(m.holz, 2.2, .07, .8, 4.4, .92, 6.1, .01); for (const x of [3.4, 5.4]) h.b(m.dunkel, .07, .9, .7, x, .45, 6.1); h.b(m.blau, .6, .7, .65, 5.05, .5, 6.1, .02).b(m.hell, 2.2, 1.1, .04, 4.4, 1.6, 6.5, .01).b(m.werkz, .5, .12, .38, 3.8, 1.02, 6.1, .01).b(m.stahl, .24, .015, .035, 4.5, .97, 5.95).b(m.stahl, .02, .02, .1, 4.41, .97, 5.91).b(m.dunkel, .35, .24, .03, 5, 1.12, 6.25, .01, 0, PI); h.b(m.led, 1.6, .015, .06, 4.4, 2.12, 6.35).b(m.hell, 1.7, .04, .12, 4.4, 2.14, 6.35); for (let i = 0; i < 7; i++) h.b(i % 2 ? m.stahl : m.gelb, .04, .28 - i * .02, .02, 3.6 + i * .2, 1.72, 6.46); wand(3.2, 5.6, 5.65, 6.6);
  for (let i = 0; i < 6; i++) { h.b(i % 2 ? m.petrol : m.hell, .56, 1.95, .5, 13.4 + i * .6, 1.0, 10.55, .02).b(m.dunkel, .3, .02, .01, 13.4 + i * .6, 1.75, 10.295).b(m.dunkel, .3, .02, .01, 13.4 + i * .6, 1.7, 10.295).b(m.alu, .03, .12, .03, 13.22 + i * .6, 1.1, 10.29); } wand(13, 16.8, 10.2, 11); h.b(m.holz, 3, .06, .35, 14.8, .48, 9.3, .02); for (const x of [13.6, 16]) h.b(m.dunkel, .06, .46, .3, x, .23, 9.3); wand(13.3, 16.3, 9.1, 9.5);
  // Feuerlöscher, Ölbinder-Station, Hubwagen, Paletten, Fässer
  h.c(m.rot, .09, .5, 16.9, .85, 1, 'y').c(m.dunkel, .04, .12, 16.9, 1.16, 1); h.b(m.gelb, .7, .9, .5, -.6, .45, 6.4, .04).b(m.dunkel, .72, .06, .52, -.6, .92, 6.4, .02); wand(-1, -.2, 6.1, 6.7);
  const pal = (x, z, n = 1) => { for (let k = 0; k < n; k++) { for (let i = 0; i < 5; i++) h.b(m.holz, .12, .022, .8, x - .5 + i * .26, .134 + k * .15, z); for (const d of [-.34, 0, .34]) h.b(m.holz, 1.2, .1, .1, x, .06 + k * .15, z + d); } wand(x - .65, x + .65, z - .45, z + .45); };
  pal(14.6, -9.6, 6); pal(16.2, -9.5, 3); pal(6.2, -9.9, 4);
  for (const [x, z] of [[-17, 9.6], [-16.3, 9.9], [-17.2, 8.8]]) { h.c(m.blau, .29, .88, x, .45, z, 'y', .29, 28).c(m.blau, .305, .03, x, .3, z).c(m.blau, .305, .03, x, .6, z); wand(x - .3, x + .3, z - .3, z + .3); }
  h.b(m.rot, .16, .05, 1.1, 13, .1, -3.4, .02).b(m.rot, .16, .05, 1.1, 13.4, .1, -3.4, .02).b(m.rot, .6, .35, .25, 13.2, .25, -2.75, .04).c(m.dunkel, .02, 1.1, 13.2, .85, -2.6).b(m.dunkel, .36, .05, .05, 13.2, 1.4, -2.6, .02); wand(12.8, 13.6, -4, -2.5);
  // Planungstafel, Hauptschalter, Werkstattwagen, Anschlagmittel, Ölschrank, Werkzeugwagen
  h.b(m.dunkel, .05, 1.9, .05, 6.15, .95, 6.3).b(m.dunkel, .05, 1.9, .05, 7.25, .95, 6.3).b(m.alu, 1.24, .92, .04, 6.7, 1.45, 6.3, .01).b(m.alu, 1.1, .03, .08, 6.7, .98, 6.25); wand(6, 7.4, 6.1, 6.5);
  h.b(m.dunkel, .08, 1.1, .08, .95, .55, -1.2).b(m.hell, .28, .38, .16, .95, 1.25, -1.2, .02).b(m.gelb, .17, .17, .02, .95, 1.27, -1.11).c(m.rot, .055, .05, .95, 1.27, -1.08, 'z').b(m.rot, .035, .13, .04, .95, 1.27, -1.05, .01); wand(.8, 1.1, -1.35, -1.05);
  h.b(m.rot, .9, .7, .5, -6.2, .55, .35, .03).b(m.dunkel, .94, .04, .54, -6.2, .92, .35, .01); for (let i = 0; i < 4; i++) h.b(m.alu, .7, .02, .02, -6.2, .33 + i * .15, .61); for (const x of [-6.55, -5.85]) for (const z of [.15, .55]) h.c(m.gummi, .07, .05, x, .1, z, 'z'); wand(-6.7, -5.7, .05, .65);
  h.b(m.petrol, 1.9, .08, .08, -8.6, 1.9, 10.2).b(m.petrol, .08, 1.95, .08, -9.5, .97, 10.2).b(m.petrol, .08, 1.95, .08, -7.7, .97, 10.2).b(m.petrol, 1.9, .06, .5, -8.6, .05, 10.2); h.b(m.gelb, .1, .9, .1, -9.1, 1.3, 10.15, .02).b(m.gelb, .1, .1, .1, -9.1, 1.8, 10.1).b(m.gelb, .42, .1, .1, -8.93, .88, 10.15, .02).b(m.gelb, .34, .1, .1, -8.97, 1.7, 10.15, .02).b(m.orange, .09, 1.2, .02, -8.45, 1.25, 10.15).b(m.orange, .09, 1.2, .02, -8.35, 1.2, 10.13); for (let i = 0; i < 16; i++) h.b(m.stahl, .05, .075, .02, -7.95 + (i % 2) * .012, 1.8 - i * .07, 10.15, 0, 0, i % 2 ? PI / 2 : 0); wand(-9.6, -7.6, 9.9, 10.6);
  h.b(m.blau, .9, 1.7, .5, 1.3, .85, 6.5, .02).b(m.dunkel, .015, 1.5, .01, 1.3, .85, 6.245).b(m.alu, .03, .14, .03, 1.22, .95, 6.24); wand(.8, 1.8, 6.2, 6.8);
  { const h = new Bau(); h.b(m.dunkel, 1.5, .1, .95, -3.5, .42, .75, .01).b(m.holz, .12, .13, .86, -3.95, .535, .75, .01).b(m.holz, .12, .13, .86, -2.95, .535, .75, .01); for (const x of [-4.1, -2.9]) for (const z of [.4, 1.1]) h.b(m.dunkel, .06, .36, .06, x, .22, z).c(m.gummi, .07, .06, x, .07, z, 'z'); h.b(m.gelb, .05, .7, .8, -4.25, .8, .75, .02); wand(-4.3, -2.7, .2, 1.3); W.wagenHit = W.hit[W.hit.length - 1]; W.rollwagen = h.fertig(scene); }
  // Hof: Schrottcontainer, Bank, Zaun, Bäume
  h.b(m.orange, 3.4, .12, 2, 23.5, .3, -10.6, .02); for (const z of [-11.6, -9.6]) { h.b(m.orange, 3.4, 1.5, .08, 23.5, 1.05, z, .02); for (let i = 0; i < 6; i++) h.b(m.orange, .08, 1.5, .08, 22 + i * .6, 1.05, z + Math.sign(z + 10.6) * .07); } for (const x of [21.8, 25.2]) h.b(m.orange, .08, 1.5, 2, x, 1.05, -10.6, .02); wand(21.6, 25.4, -11.8, -9.4);
  for (let i = 0; i < 70; i++) h.b(m.stahl, .1 + X.rnd() * .5, .012, .05 + X.rnd() * .2, 22.1 + X.rnd() * 2.8, 1.25 + X.rnd() * .25, -11.4 + X.rnd() * 1.6, 0, X.rnd() * 2 - 1, X.rnd() * 3, X.rnd() * 2 - 1);
  h.b(m.holz, 1.8, .06, .5, 29, .46, 3.2, .02).b(m.holz, 1.8, .3, .05, 29, .8, 3.5, .02); for (const x of [28.3, 29.7]) h.b(m.dunkel, .06, .85, .45, x, .42, 3.3); wand(28, 30, 2.9, 3.6);
  h.b(m.dunkel, .07, 2, .07, 25.4, 1, 3.4).b(m.dunkel, .07, 2, .07, 27, 1, 3.4).b(m.hell, 1.7, 1.05, .05, 26.2, 1.55, 3.4, .01); wand(25.3, 27.1, 3.2, 3.6);
  // Halle 2
  h.b(m.dunkel, .12, 2.5, 2.2, -17.97, 1.25, 1).b(m.hell, .1, 2.3, 2, -17.9, 1.2, 1, .02).b(m.alu, .05, .14, .04, -17.82, 1.1, .2);
  tafel(X.schild([['Halle 2: Kunststoff', 44], ['Spritzguss im Aufbau', 36]], { bg: '#1f5fa8', fg: '#fff', h: 200 }), 1.9, .74, -17.95, 2.95, 1, PI / 2);
  W.halle = h.fertig(scene);

  // ---------- Schilder ----------
  const HB = X.schild([['Hönnewerk Stanztechnik', 150]], { bg: '#e8eae5', fg: '#1d6470', w: 1600, h: 220 }); tafel(HB, 5.3, .73, 2.95, 3.85, -10.98);
  tafel(X.schild([['Menden im Sauerland', 70]], { bg: '#e8eae5', fg: '#4b5557', w: 1000, h: 120 }), 2.6, .31, 2.95, 3.25, -10.98);
  tafel(X.cv(512, 512, g => X.logo(g, 512)), .84, .84, 2.95, 4.68, -10.98, 0, { alpha: 1 });
  tafel(X.schild([['3', 230]], { bg: '#f0b800', w: 256, h: 256 }), .8, .8, -2.9, 3.95, -2.0); tafel(X.schild([['1250 kN', 90]], { bg: '#dfe1dc', w: 512, h: 180 }), 1, .34, -1.75, 3.95, -2.0);
  tafel(X.schild([['4', 230]], { bg: '#f0b800', w: 256, h: 256 }), .8, .8, 8.1, -2.45 + 6.4, -5.4);
  // Sicherheitszeichen nach DIN EN ISO 7010 / ASR A1.3
  const ZT = {}, zei7 = (k, g, x, y, z, ry = 0) => { const me = new T.Mesh(new T.PlaneGeometry(g, g * (k[0] === 'w' ? .89 : 1)), ZT[k] ||= M({ map: (() => { const q = new T.TextureLoader().load(`assets/zeichen/${k}.png`); q.colorSpace = T.SRGBColorSpace; q.anisotropy = 8; return q; })(), roughness: .5, transparent: true, alphaTest: .4 })); if (k[0] === 'w') { const u = me.geometry.attributes.uv; for (let i = 0; i < u.count; i++) u.setY(i, u.getY(i) * .89 + .055); } me.position.set(x, y, z); me.rotation.y = ry; scene.add(me); return me; };
  W.zeichen = zei7; ['m003', 'm004', 'm008', 'm009'].forEach((a, i) => { zei7(a, .3, -3.05 + i * .34, 3.34, -1.99); zei7(a, .42, 11.35 - i * .5, 2.15, 10.96, PI); });
  zei7('w024', .33, -1.67, 3.34, -1.99); zei7('w024', .33, 8.1, 3.34, -5.39); zei7('w012', .24, 0, 1.75, -4.145); { const b = new Bau(); b.b(m.hell, .37, .36, .02, .95, 1.63, -1.13, .008); b.fertig(scene); } zei7('m021', .2, .95, 1.69, -1.115); zei7('w014', .5, 17.96, 3, -1.2, -PI / 2); zei7('w015', .45, -14.6, 2.6, 7.6, PI); zei7('w011', .3, -.6, .92, 6.14, PI);
  tafel(X.schild([['Messplatz', 74]], { bg: '#1f5fa8', fg: '#fff', h: 130 }), 1.2, .3, 4.4, 2.42, 6.3, PI); tafel(X.schild([['Schichtleitung', 70]], { bg: '#1f5fa8', fg: '#fff', h: 130 }), 1.3, .32, 8.6, 2.5, 5.9, PI); tafel(X.schild([['Ölbinder', 80]], { bg: '#f0b800', h: 160 }), .6, .19, -.6, .6, 6.14, PI); tafel(X.schild([['Coillager', 74]], { bg: '#1f5fa8', fg: '#fff', h: 130 }), 1.4, .35, -13.3, 2.6, 7.6, PI);
  { const u = X.cv(256, 256, g => { g.fillStyle = '#fff'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.strokeStyle = '#222'; g.lineWidth = 8; g.stroke(); for (let i = 0; i < 12; i++) { g.save(); g.translate(128, 128); g.rotate(i * PI / 6); g.fillStyle = '#222'; g.fillRect(-4, -112, 8, 22); g.restore(); } g.lineCap = 'round'; g.lineWidth = 11; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 - 6, 190); g.moveTo(128, 128); g.lineTo(128 + 4, 40); g.stroke(); }); tafel(u, .8, .8, 6.6, 4, -10.97, 0, { alpha: 1 }); }

  // Aushänge
  const kom = x => String(x).replace('.', ','), zei = W.zeichne = A => X.cv(900, 640, g => { g.fillStyle = '#fdfcf6'; g.fillRect(0, 0, 900, 640); g.strokeStyle = '#1b2422'; g.lineWidth = 5; g.strokeRect(18, 18, 864, 604); g.lineWidth = 9; g.beginPath(); g.moveTo(130, 120); g.lineTo(130, 400); g.arc(170, 400, 40, Math.PI, Math.PI / 2, true); g.lineTo(450, 440); g.moveTo(170, 120); g.lineTo(170, 392); g.arc(178, 392, 8, Math.PI, Math.PI / 2, true); g.lineTo(450, 400); g.moveTo(130, 120); g.lineTo(170, 120); g.moveTo(450, 400); g.lineTo(450, 440); g.stroke(); g.strokeRect(560, 120, 240, 320); g.beginPath(); g.arc(680, 220, 38, 0, 7); g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(80, 120); g.lineTo(80, 440); g.moveTo(560, 490); g.lineTo(800, 490); g.moveTo(130, 500); g.lineTo(450, 500); g.stroke(); g.fillStyle = '#1b2422'; g.font = '600 34px Barlow,Arial'; g.fillText(`${A.nenn} ± ${kom(A.tol)}`, 220, 540); g.fillText(A.breite, 662, 530); g.fillText('t = ' + kom(A.t), 200, 90); g.fillText(`${A.kurz}  Haltewinkel   ${A.werkstoff}`, 60, 598); g.save(); g.translate(68, 350); g.rotate(-Math.PI / 2); g.fillText(`${A.nenn} ± ${kom(A.tol)}`, 0, 0); g.restore(); });
  W.zeichTafel = tafel(X.cv(8, 8, () => { }), .62, .44, 5.17, 1.72, 6.47, PI);
  W.tafelBild = tafel(X.schild([['Arbeitsplan', 80], ['Linie 3', 56]], { bg: '#fdfcf6', h: 380 }), 1.14, .82, 6.7, 1.47, 6.275, PI);
  tafel(X.schild([['Betriebsanweisung', 58], ['Presse Linie 3', 46]], { bg: '#1f5fa8', fg: '#fff', h: 360 }), .7, .5, -7.7, 1.15, -1.86);
  W.wkzTafel = tafel(X.schild([['Werkzeugkarte', 62], ['FV', 54]], { bg: '#fffdf2', h: 330, rand: '#1d6470' }), .42, .27, -4.22, .95, .75, PI / 2);
  tafel(X.schild([['Schmierplan', 70]], { bg: '#fffdf2', h: 300, rand: '#c22a1c' }), .3, .18, -5, 1.17, -1.44);
  tafel(X.schild([['Öle', 120]], { bg: '#fffdf2', h: 220 }), .5, .21, 1.3, 1.45, 6.24, PI); tafel(X.schild([['Anschlagmittel', 66]], { bg: '#1f5fa8', fg: '#fff', h: 130 }), 1.3, .32, -8.6, 2.25, 10.1, PI);
  tafel(X.schild([['Hauptschalter', 62]], { bg: '#fff', h: 120 }), .34, .08, .95, 1.5, -1.11);
  tafel(X.schild([['Verbesserungen', 58], ['Was fällt dir auf?', 44]], { bg: '#f0b800', h: 360 }), 1.3, .91, 12.6, 1.7, -10.97); tafel(X.schild([['+', 230]], { bg: '#1f8f4e', fg: '#fff', w: 256 }), .34, .34, 17.66, 1.9, 2.2, -PI / 2);
  tafel(X.schild([['Blech und Draht', 66], ['aus dem Sauerland', 56]], { bg: '#1d6470', fg: '#fff', h: 316 }), 1.62, 1, 26.2, 1.55, 3.37, PI); tafel(X.schild([['Nur Stahlschrott', 58]], { bg: '#fff', h: 130 }), 1.4, .36, 23.5, 1.2, -9.42);
  // Werkzeug auf dem Rollwagen, Kleinteile
  { const [u, o] = wkz(), g = new T.Group(); u.fertig(g); o.fertig(g).position.y = .5; g.position.set(-3.45, .66, .75); scene.add(g); W.wkzWagen = g; }
  { const d = {}, mk = (n, f, x, z, y = .95) => { const b = new Bau(); f(b); const g = b.fertig(scene); g.position.set(x, y, z); d[n] = g; }; mk('besen', b => b.b(m.holz, .3, .05, .05, 0, .02, 0, .01).b(m.gummi, .28, .05, .04, 0, -.0, .03), -6.45, .3); mk('schluessel', b => b.c(m.chrom, .014, .42, 0, .02, 0, 'x').c(m.gummi, .02, .13, .17, .02, 0, 'x').c(m.chrom, .03, .05, -.21, .03, 0), -6.05, .22); mk('haken', b => b.c(m.gelb, .012, .5, 0, .02, 0, 'x').b(m.stahl, .015, .015, .07, -.25, .02, .03), -6.1, .48); W.dinge = d; }
  { const b = new Bau(); for (const s of [-1, 1]) b.b(m.gelb, .32, .64, .015, 0, .31, s * .085, .004, -s * .25); b.b(m.dunkel, .12, .03, .04, 0, .615, 0, .01); W.aufsteller = b.fertig(scene); { const c = X.cv(256, 480, g => { g.fillStyle = '#ffd21f'; g.fillRect(0, 0, 256, 480); g.fillStyle = '#111'; g.beginPath(); g.moveTo(128, 60); g.lineTo(226, 236); g.lineTo(30, 236); g.fill(); g.fillStyle = '#ffd21f'; g.beginPath(); g.moveTo(128, 94); g.lineTo(200, 222); g.lineTo(56, 222); g.fill(); g.fillStyle = '#111'; g.fillRect(120, 132, 16, 50); g.beginPath(); g.arc(128, 202, 10, 0, 7); g.fill(); g.font = '700 40px Arial'; g.textAlign = 'center'; g.fillText('Vorsicht', 128, 320); g.fillText('Rutsch-', 128, 376); g.fillText('gefahr', 128, 420); }), mt = M({ map: t(c), roughness: .6 }); for (const s of [-1, 1]) { const p = new T.Mesh(new T.PlaneGeometry(.28, .525), mt); p.position.set(0, .315, s * .0955); p.rotation.order = 'YXZ'; p.rotation.set(-.25, s > 0 ? 0 : PI, 0); W.aufsteller.add(p); } } W.aufsteller.position.set(1.2, 0, 2.7); W.aufsteller.visible = false; const f = new T.Mesh(new T.CircleGeometry(1, 40), M({ color: '#b9a27c', roughness: 1, polygonOffset: true, polygonOffsetFactor: -6 })); f.rotation.x = -PI / 2; f.position.set(2.2, .014, 2.7); f.receiveShadow = true; f.visible = false; scene.add(f); W.binder = f; }
  // Gabelstapler
  W.bauF = fahrzeugBau(scene, W, m, M, stufe); { const [g, kg] = W.bauF.stapler(); W.stapler = g; W.gabel = kg; { const f = new Bau(), haut = M({ color: '#c99a78', roughness: .7 }), hose = M({ color: '#26333d', roughness: .9 }), weste = M({ color: '#e8f03a', roughness: .75 }); f.b(weste, .26, .52, .4, -.28, 1.24, 0, .1, 0, 0, .08).b(m.alu, .27, .04, .41, -.275, 1.16, 0, .02).c(haut, .055, .1, -.27, 1.53, 0).g(haut, new T.SphereGeometry(.105, 20, 16), -.25, 1.64, 0).g(m.rot, new T.SphereGeometry(.128, 20, 10, 0, PI * 2, 0, PI / 2), -.26, 1.66, 0).b(m.rot, .12, .015, .2, -.13, 1.665, 0, .006); for (const a of [-1, 1]) f.b(hose, .46, .15, .15, -.02, .99, a * .12, .06).b(hose, .13, .42, .13, .2, .8, a * .12, .05).b(m.gummi, .24, .1, .11, .25, .6, a * .12, .03).b(weste, .14, .32, .12, -.18, 1.28, a * .24, .05, 0, 0, .75).b(haut, .3, .08, .08, .1, 1.18, a * .19, .035, 0, a * .25, .12); W.fahrer = new T.Group(); g.add(W.fahrer); W.fahrer.visible = false; W.ersatz = f.fertig(W.fahrer); W.sitz = {}; W.fahrerIst = k => { for (const n in W.sitz) W.sitz[n].visible = n === k; W.ersatz.visible = !W.sitz[k]; }; } g.position.set(15.6, 0, -5.4); g.rotation.y = PI; const l = new T.Mesh(new T.CylinderGeometry(.05, .05, .09, 12), M({ color: '#ff9a00', emissive: '#ff9a00', emissiveIntensity: 2 })); l.position.set(-.4, 2.14, 0); g.add(l); }

  // ---------- Coils ----------
  const coilG = (ra, b) => { const p = []; const s = new T.Shape(); s.absarc(0, 0, ra, 0, PI * 2); const l = new T.Path(); l.absarc(0, 0, .26, 0, PI * 2, true); s.holes.push(l); const g = new T.ExtrudeGeometry(s, { depth: b, bevelEnabled: false, curveSegments: 72 }); g.translate(0, 0, -b / 2); return g; };
  const ringe = X.cv(512, 512, g => { g.fillStyle = '#b9bec1'; g.fillRect(0, 0, 512, 512); for (let r = 0; r < 256; r += 1.4) { const v = 150 + X.rnd() * 90; g.strokeStyle = `rgb(${v},${v},${v + 3})`; g.lineWidth = 1.3; g.beginPath(); g.arc(256, 256, r, 0, 7); g.stroke(); } });
  const rt = t(ringe, 1 / 1.12); rt.offset.set(.5, .5); const coilM = [M({ map: rt, metalness: 1, roughness: .42 }), m.band];
  const mach = (x, y, z, r = .55) => { const g = new T.Group(), k = new T.Mesh(coilG(r, .17), coilM); k.castShadow = k.receiveShadow = true; g.add(k); const bl = new T.Mesh(new T.BoxGeometry(.04, .012, .18), m.dunkel); for (let i = 0; i < 3; i++) { const b = bl.clone(), a = i * 2.09 + .5; b.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); b.rotation.z = a + PI / 2; g.add(b); } g.position.set(x, y, z); scene.add(g); return g; };
  W.coils = [-15.5, -13.3, -11.1].map((x, i) => { const g = mach(x, .86, 6.6); return g; });
  W.coilHome = W.coils.map(c => c.position.clone());
  // Alles, was vom Auftrag abhängt: Anhänger, Lagerplätze, Zeichnung, Werkzeugkarte
  const platz0 = W.coils.map(c => c.position.clone()), karten = W.coils.map(c => { const me = new T.Mesh(new T.PlaneGeometry(.42, .345), M({ roughness: .8 })); me.position.set(0, -.36, -.1); me.rotation.y = PI; c.add(me); return me; }), neuBild = (me, c) => { me.material.map?.dispose(); me.material.map = t(c); me.material.needsUpdate = true; };
  W.auftragBild = (A, daten) => { if (W.auftragBild.nr === A.nr) return; W.auftragBild.nr = A.nr; daten.forEach((d, i) => neuBild(karten[i], X.schild(d.z.map((q, k) => [q, k < 2 ? 78 : 50]), { bg: '#fffdf2', w: 512, h: 420, rand: '#1d6470' }))); A.platz.forEach((k, ort) => W.coilHome[k].copy(platz0[ort])); const z = W.zeichne(A); neuBild(W.zeichTafel, z); W.zeichnung = z.toDataURL('image/jpeg', .8); neuBild(W.wkzTafel, X.schild([['Werkzeugkarte', 62], [A.wkz, 54]], { bg: '#fffdf2', h: 330, rand: '#1d6470' })); };
  // Dorn der Haspel und aufgelegtes Coil
  { const d = new Bau(); d.c(m.stahl, .1, .55, 0, 0, .2, 'z'); for (let i = 0; i < 4; i++) { const a = i * PI / 2; d.b(m.gelb, .16, .1, .34, Math.cos(a) * .19, Math.sin(a) * .19, .25, .02, 0, 0, a); } W.dorn = d.fertig(scene); W.dorn.position.set(-10, 1.25, -3.25); }
  // Bandweg
  const bandG = (pts, b = .16) => { const p = [], uv = [], ix = []; let s = 0; pts.forEach(([x, y], i) => { if (i) s += Math.hypot(x - pts[i - 1][0], y - pts[i - 1][1]); p.push(x, y, -b / 2, x, y, b / 2); uv.push(s, 0, s, .25); if (i) { const k = i * 2; ix.push(k - 2, k - 1, k, k - 1, k + 1, k); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; };
  m.band.side = 2;
  { const a = []; for (let i = 0; i <= 14; i++) { const k = i / 14; a.push([-10 + k * 2.4, 1.8 - .5 * (k * k * (3 - 2 * k))]); } a.push([-6.2, 1.3]); for (let i = 0; i <= 14; i++) { const k = i / 14; a.push([-6.2 + k * 1.9, 1.3 - Math.sin(k * PI) ** 2 * .42]); } a.push([-2.7, 1.3]); const g = new T.Mesh(bandG(a), m.band); g.castShadow = true; g.position.z = -3; const c = X.cv(1024, 128, (q, w, hh) => { q.fillStyle = '#cdd2d4'; q.fillRect(0, 0, w, hh); q.globalCompositeOperation = 'destination-out'; const s = w / 10; for (let i = 0; i < 10; i++) { const x = i * s + s / 2; for (const y of [30, 98]) { q.beginPath(); q.arc(x, y, 9, 0, 7); q.fill(); } if (i > 2) q.fillRect(x + s / 2 - 7, 14, 14, 100); if (i > 6) { q.fillRect(x - s / 2, 0, s, 24); q.fillRect(x - s / 2, 104, s, 24); } if (i > 8) q.fillRect(x - s / 2, 0, s, hh); } }); const s2 = new T.Mesh(new T.PlaneGeometry(1.5, .17), M({ map: t(c), alphaTest: .5, side: 2, metalness: .95, roughness: .35 })); s2.rotation.x = -PI / 2; s2.position.set(-1.97, 1.302, -3); W.band = new T.Group(); W.band.add(g, s2); W.streifen = s2; scene.add(W.band); }

  // ---------- Teile: Winkel mit Loch ----------
  { const s = new T.Shape(); s.moveTo(-.5, 0); s.lineTo(.5, 0); s.lineTo(.5, 1.3); s.lineTo(-.5, 1.3); const l = new T.Path(); l.absarc(0, .85, .16, 0, PI * 2, true); s.holes.push(l); const a = new T.ExtrudeGeometry(s, { depth: .07, bevelEnabled: false, curveSegments: 8 }).toNonIndexed ? new T.ExtrudeGeometry(s, { depth: .07, bevelEnabled: false, curveSegments: 8 }) : 0; const b = a.clone().applyMatrix4(new T.Matrix4().makeRotationX(PI / 2)); W.winkelG = mergeGeometries([a, b]); W.winkelG.translate(0, -.3, -.3); W.winkelG.scale(.075, .075, .075); }
  const tm = m.alu.clone(); tm.color.set('#d6dbde'); tm.roughness = .32; tm.metalness = 1;
  W.lauf = new T.InstancedMesh(W.winkelG, tm, 14); W.haufen = new T.InstancedMesh(W.winkelG, tm, 420); W.lauf.count = 0; W.haufen.count = 0; W.haufen.castShadow = true; W.lauf.frustumCulled = W.haufen.frustumCulled = false; scene.add(W.lauf);
  const q = new T.Quaternion(), M4 = new T.Matrix4(); for (let i = 0; i < 420; i++) { q.setFromEuler(new T.Euler(X.rnd() * 6, X.rnd() * 6, X.rnd() * 6)); const e = Math.floor(i / 84); M4.compose(V((X.rnd() - .5) * 1.0, .24 + e * .1 + X.rnd() * .1, (X.rnd() - .5) * .66), q, V(1.25, 1.25, 1.25)); W.haufen.setMatrixAt(i, M4); }
  { const b = new Bau(); for (const [w, d, x, z] of [[1.2, .001, 0, .4], [1.2, .001, 0, -.4], [.001, .8, .6, 0], [.001, .8, -.6, 0]]) b.b(m.gitter, w, .72, d, x, .52, z); for (const a of [-.6, .6]) for (const c of [-.4, .4]) b.b(m.petrol, .06, .9, .06, a, .47, c, .01); for (const y of [.16, .9]) b.b(m.petrol, 1.2, .05, .05, 0, y, .4).b(m.petrol, 1.2, .05, .05, 0, y, -.4).b(m.petrol, .05, .05, .8, .6, y, 0).b(m.petrol, .05, .05, .8, -.6, y, 0); b.b(m.stahl, 1.18, .03, .78, 0, .17, 0); W.box = b.fertig(scene); W.box.position.set(3.3, 0, -3); W.box.add(W.haufen); wand(2.6, 4, -3.5, -2.5); }

  // ---------- Kran ----------
  { const b = new Bau(); b.b(m.gelb, .4, .55, 19.6, -.55, 0, 0, .02).b(m.gelb, .4, .55, 19.6, .55, 0, 0, .02).b(m.gelb, 2.4, .35, .3, 0, -.15, -9.9, .03).b(m.gelb, 2.4, .35, .3, 0, -.15, 9.9, .03); W.bruecke = b.fertig(scene); W.bruecke.position.set(-6, 7.12, 0); const s = X.tex(X.schild([['3,2 t', 150]], { bg: '#f0b800', w: 512, h: 200 })); for (const sx of [-1, 1]) { const p = new T.Mesh(new T.PlaneGeometry(1.1, .43), M({ map: s })); p.position.set(sx * .755, 0, 0); p.rotation.y = sx * PI / 2; W.bruecke.add(p); }
    const k = new Bau(); k.b(m.dunkel, 1.5, .12, .8, 0, .32, 0, .02).c(m.rot, .24, .8, 0, .05, 0, 'x').b(m.hell, .4, .4, .5, .45, .55, 0, .04); W.katze = k.fertig(scene); W.katze.position.set(-6, 7.12, 0);
    const c = new Bau(); c.b(m.rot, .3, .34, .16, 0, .72, 0, .04).c(m.dunkel, .03, .3, 0, .45, 0).b(m.gelb, .12, .16, .62, 0, .28, .27, .02).b(m.gelb, .12, .9, .16, 0, -.15, .5, .02).b(m.gelb, .12, .12, .62, 0, -.56, .22, .02); W.haken = c.fertig(scene); W.haken.position.set(-6, 5.2, 0);
    W.seil = [0, 1].map(() => { const s = new T.Mesh(new T.CylinderGeometry(.012, .012, 1, 6), m.dunkel); scene.add(s); return s; }); }
  W.kranStell = (kx, kz, lx, ly, lz) => { W.bruecke.position.x = kx; W.katze.position.set(kx, 7.12, kz); W.haken.position.set(lx, ly, lz); W.seil.forEach((s, i) => { const o = (i ? 1 : -1) * .1, a = V(kx + o, 6.95, kz), b = V(lx + o, ly + .85, lz); s.position.copy(a).add(b).multiplyScalar(.5); s.scale.y = a.distanceTo(b); s.quaternion.setFromUnitVectors(V(0, 1, 0), a.sub(b).normalize()); }); };
  W.kranStell(-6, 0, -6, 5, 0); W.hakenDa = an => { W.haken.visible = an; W.seil.forEach(s => s.visible = an); };

  // ---------- Öllache, Warnaufsteller ----------
  { const s = new T.Shape(); for (let i = 0; i <= 40; i++) { const a = i / 40 * PI * 2, r = .62 + .16 * Math.sin(a * 3 + 1) + .09 * Math.sin(a * 5); s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r * 1.2, Math.sin(a) * r); } W.lache = new T.Mesh(new T.ShapeGeometry(s), new T.MeshStandardMaterial({ color: '#15110a', roughness: .03, metalness: .4, transparent: true, opacity: .86, polygonOffset: true, polygonOffsetFactor: -4 })); W.lache.rotation.x = -PI / 2; W.lache.position.set(2.2, .009, 2.7); W.lache.visible = false; W.lache.receiveShadow = true; scene.add(W.lache); }

  // ---------- Himmel, Licht ----------
  melde('Licht', .6); await 0;
  const so = W.sonne = new T.DirectionalLight('#ffd3a0', 5.2); so.position.set(13, 10.5, 25); so.target.position.set(0, 0, 0); so.castShadow = true; const n = stufe > 0 ? 2048 : 1024; so.shadow.mapSize.set(n, n); Object.assign(so.shadow.camera, { left: -30, right: 24, top: 15, bottom: -16, near: 2, far: 66 }); so.shadow.bias = -.0004; so.shadow.normalBias = .03; so.shadow.radius = 3; scene.add(so, so.target);
  scene.add(W.hemi = new T.HemisphereLight('#dfe8ee', '#8c8172', .55));
  melde('Werkhof und Hönnetal', .63); await 0; bauHof(scene, W, m, M, tafel, stufe);
  for (const [x, z, i] of [[-9, 0, 34], [-1, .8, 40], [7, .5, 34]].slice(0, stufe > 0 ? 3 : 2)) { const p = new T.PointLight('#f3f6ff', i, 17, 1.7); p.position.set(x, 6.4, z); scene.add(p); }
  // Lichtbahnen durch die Fenster
  if (stufe > 0) { const d = V(-13, -10.5, -25).normalize().multiplyScalar(15), pos = [], al = []; for (let i = 0; i < 6; i++) for (const sx of [-1.6, 0, 1.6]) { const cx = -15 + i * 6 + sx, w = .72; const a = [[cx - w, 4.3], [cx + w, 4.3], [cx + w, 7.1], [cx - w, 7.1]]; for (let e = 0; e < 4; e++) { const [x0, y0] = a[e], [x1, y1] = a[(e + 1) % 4]; pos.push(x0, y0, 11, x1, y1, 11, x1 + d.x, y1 + d.y, 11 + d.z, x0, y0, 11, x1 + d.x, y1 + d.y, 11 + d.z, x0 + d.x, y0 + d.y, 11 + d.z); al.push(1, 1, 0, 1, 0, 0); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('a', new T.Float32BufferAttribute(al, 1)); const s = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: 2, blending: T.AdditiveBlending, vertexShader: 'attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float v;void main(){gl_FragColor=vec4(vec3(1.,.78,.5)*v*v*.021,1.);}' })); s.frustumCulled = false; scene.add(s); W.bahnen = s; }

  // ---------- Kollegen (Microsoft Rocketbox, MIT) ----------
  const L = new GLTFLoader(), TL = new T.TextureLoader(); let fertig = 0;
  const wer = async (name, id, x, z, ry, helm = 1) => { try { const g = await L.loadAsync(`assets/${name}.glb`), o = g.scene; const holt = {}; o.traverse(k => { if (!k.isMesh) return; k.castShadow = true; k.receiveShadow = true; k.frustumCulled = false; const mk = mt => { const nm = mt.name; if (holt[nm]) return holt[nm]; const op = nm.includes('opacity'), mp = TL.load(`assets/${nm}_color.${op ? 'png' : 'jpg'}`), no = TL.load(`assets/${op ? "m111_tools" : nm}_normal.jpg`); mp.colorSpace = T.SRGBColorSpace; mp.anisotropy = 4; mp.wrapS = mp.wrapT = no.wrapS = no.wrapT = T.RepeatWrapping; const mt2 = M({ map: mp, normalMap: no, roughness: nm.includes('helmet') ? .35 : nm.includes('head') ? .55 : .85, metalness: 0, transparent: op, depthWrite: !op, envMapIntensity: .8 }); mt2.userData.teil = nm.split('_')[1]; return holt[nm] = mt2; }; k.material = Array.isArray(k.material) ? k.material.map(mk) : mk(k.material); });
      const G = new T.Group(); o.scale.multiplyScalar(.01); G.add(o); G.position.set(x, 0, z); G.rotation.y = ry; scene.add(G); const mix = new T.AnimationMixer(o), cl = {}; g.animations.forEach(a => cl[a.name] = mix.clipAction(a)); cl.idle && cl.idle.play(); if (cl.idle) cl.idle.time = X.rnd() * 3; wand(x - .32, x + .32, z - .32, z + .32); W.leute[id] = { G, mix, cl, akt: 'idle', hit: W.hit[W.hit.length - 1], heim: [x, z, ry], weg: null }; } catch (e) { console.warn('Figur fehlt', name, e); } melde('Kollegen', .7 + ++fertig * .08); };
  // textures liegen "von oben" im glTF-Sinn: flipY bleibt an, weil die UVs aus FBX stammen
  await Promise.all([wer('ayla', 'ayla', 8.5, 4.2, PI + .25), wer('marek', 'marek', -9.0, 4.7, 2.6), wer('jupp', 'jupp', 7.6, -4.2, 2.2)]);
  // Fahrer auf dem Stapler: Marek in Sitzhaltung
  if (W.leute.marek) for (const k of ['marek']) { const o = klon(W.leute.marek.G.children[0]), G = new T.Group(); G.add(o);
    scene.add(G); G.updateMatrixWorld(true); const kn = n => o.getObjectByName('Bip01_' + n), p1 = V(0, 0, 0), p2 = V(0, 0, 0), qd = new T.Quaternion(), qw = new T.Quaternion(), qp = new T.Quaternion(); const ziel = (a, b, x, y, z) => { const A = kn(a), B = kn(b); if (!A || !B) return; A.getWorldPosition(p1); B.getWorldPosition(p2); qd.setFromUnitVectors(p2.sub(p1).normalize(), V(x, y, z).normalize()); A.getWorldQuaternion(qw); A.parent.getWorldQuaternion(qp); A.quaternion.copy(qp.invert().multiply(qd.multiply(qw))); A.updateMatrixWorld(true); };
    // Figur schaut nach +z, links ist +x
    for (const [q, n] of [[1, 'L'], [-1, 'R']]) { ziel(n + '_Thigh', n + '_Calf', q * .16, -.12, 1); ziel(n + '_Calf', n + '_Foot', q * .02, -1, .12); ziel(n + '_Foot', n + '_Toe0', q * .1, -.25, 1); ziel(n + '_UpperArm', n + '_Forearm', q * .22, -.75, .62); ziel(n + '_Forearm', n + '_Hand', q * -.25, .18, 1); }
    const h = kn('Pelvis').getWorldPosition(V(0, 0, 0)); G.position.set(-.3 - h.z, 1.0 - h.y, h.x); G.rotation.y = PI / 2; W.fahrer.add(G); W.sitz[k] = G; }
  W.fahrerIst('marek');
  // Gewählte Spielfigur: feste Haltungen, sitzend für den Stapler und stehend für den Hubwagen
  { const sitz = new T.Group(); W.fahrer.add(sitz); W.sitz.azubi = sitz; W.steh = new T.Group(); sitz.visible = false; let dran = ''; const bild = (n, farbe = 1) => { const q = TL.load('assets/' + n); if (farbe) q.colorSpace = T.SRGBColorSpace; q.anisotropy = 4; return q; };
    W.figur = async id => { if (dran === id) return; dran = id; const frau = id === 'lena' || id === 'mia'; try { const g = await L.loadAsync(`assets/figuren/${id}.glb`); if (dran !== id) return; const mats = { koerper: M(frau ? { map: bild('f101_body_color.jpg'), normalMap: bild('f101_body_normal.jpg', 0), roughness: .85 } : { map: bild('figuren/anzug_m.jpg'), roughness: .85 }), kopf: M({ map: bild(`figuren/${id}_kopf.jpg`), roughness: .6 }) }; if (frau) mats.haar = M({ map: bild(`figuren/${id}_haar.png`), roughness: .8, transparent: true, depthWrite: false, side: 2 });
      for (const [n, ort] of [['sitz', sitz], ['steh', W.steh]]) { ort.clear(); for (const k of [...g.scene.getObjectByName(n).children]) { k.material = mats[k.name.split('_')[1]]; k.castShadow = true; k.receiveShadow = true; k.renderOrder = k.name.endsWith('haar') ? 2 : 0; ort.add(k); } } } catch (e) { console.warn('Spielfigur fehlt', id, e); dran = ''; } }; }
  wand(-30, -17.75, -30, 30); wand(17.7, 18.6, -30, -7.1); wand(17.7, 18.6, -1.9, 30); wand(-30, 18.45, -30, -10.7); wand(-30, 18.45, 10.7, 30);

  // ---------- Bewegung ----------
  const mm = new T.Matrix4(), qq = new T.Quaternion(), ee = new T.Euler(), eins = V(1, 1, 1); let ph = 0, ph4 = 0, weg = 0, tz = 0;
  W.zustand = { lauf: false, hub: 60, einzel: 0, stau: false };
  W.beimHub = null; W.kmax = .22;
  const zA = V(0, 0, 1), yA = V(0, 1, 0), qa = new T.Quaternion(), qb = new T.Quaternion(), pw = V(0, 0, 0), HOCH = .028, bandY = x => .995 + (x - 1.24) * .1511, rutY = x => 1.036 - (x + .55) * .3314;
  const teilBahn = (k, i, M) => { const x = -.95 + k * 4.02, gi = Math.sin(i * 5.3) * .6; let y, n; if (x < -.13) { y = rutY(x); n = -.32; } else if (x < .02) { const u = (x + .13) / .15; y = rutY(-.13) + (bandY(.02) - rutY(-.13)) * u * u; n = -.32 + .47 * u; } else if (x < 2.7) { y = bandY(x); n = .15; } else { const u = (x - 2.7) / .37; y = bandY(2.7) - u * u * .95; n = .15 - u * 2.4; } qa.setFromAxisAngle(zA, n); qb.setFromAxisAngle(yA, gi); pw.set(x - Math.sin(n) * HOCH, y + Math.cos(n) * HOCH, -3 + Math.sin(i * 5) * .07); return M.compose(pw, qa.multiply(qb), eins); };
  W.erstteil = new T.Mesh(W.winkelG, tm); W.erstteil.castShadow = true; W.erstteil.visible = false; scene.add(W.erstteil); { const b = new Bau(); b.b(m.gelb, .5, .02, .4, 3.18, .2, -2.86, .004); for (const q of [-1, 1]) b.b(m.gelb, .5, .09, .02, 3.18, .235, -2.86 + q * .2, .004).b(m.gelb, .02, .09, .4, 3.18 + q * .25, .235, -2.86, .004); W.schale = b.fertig(scene); W.schale.visible = false; } let et = -1; W.erstLos = () => { et = 0; W.erstteil.visible = false; W.schale.visible = true; }; W.erstLiegt = an => { et = -1; W.erstteil.visible = W.schale.visible = !!an; if (an) { W.erstteil.matrixAutoUpdate = true; W.erstteil.position.set(3.18, .251, -2.86); W.erstteil.rotation.set(0, .7, 0); W.erstteil.scale.setScalar(1.45); } };
  let t0 = -12; W.bandLeer = () => { t0 = tz; };
  const hubY = p => 2.62 - .42 * (1 - Math.cos(p * PI * 2)) / 2;
  W.spiel = (l, n) => { if (!l || l.akt === n || !l.cl[n]) return; l.cl[n].reset().fadeIn(.3).play(); l.cl[l.akt]?.fadeOut(.3); l.akt = n; };
  const dreh = (G, w, dt) => { let q = w - G.rotation.y; q = Math.atan2(Math.sin(q), Math.cos(q)); G.rotation.y += q * Math.min(1, dt * 6); };
  const kq = new T.Quaternion(), ka = V(0, 0, 1); W.kiefer = (l, v) => { if (l.jaw === undefined) { l.jaw = l.G.getObjectByName('Bip01_MJaw') || null; l.jb = l.jaw?.quaternion.clone(); } if (l.jaw) l.jaw.quaternion.copy(l.jb).multiply(kq.setFromAxisAngle(ka, v)); };
  W.person = (l, dt) => { l.mix.update(dt); { const z = W.redet && W.leute[W.redet] === l ? W.pegel || 0 : 0; l.kv = (l.kv || 0) + ((z > .08 ? z : 0) * W.kmax - (l.kv || 0)) * Math.min(1, dt * 18); W.kiefer(l, l.kv); } const G = l.G; if (l.schau) { dreh(G, Math.atan2(l.schau.x - G.position.x, l.schau.z - G.position.z), dt); return; } if (l.weg?.length) { const [x, z] = l.weg[0], dx = x - G.position.x, dz = z - G.position.z, d = Math.hypot(dx, dz); if (d < .08) { l.weg.shift(); if (!l.weg.length) { W.spiel(l, 'idle'); l.pause = 6 + X.rnd() * 9; l.an?.(); l.an = null; } } else { W.spiel(l, 'walk'); const s = Math.min(d, 1.35 * dt); G.position.x += dx / d * s; G.position.z += dz / d * s; dreh(G, Math.atan2(dx, dz), dt); } } else if (l.runde && G.visible) { l.pause = (l.pause ?? 5) - dt; if (l.pause < 0) { l.i = ((l.i || 0) + 1) % l.runde.length; l.weg = l.runde[l.i].map(p => [...p]); } } const [x, z] = [G.position.x, G.position.z], o = G.visible ? .32 : -9; l.hit[0] = x - o; l.hit[1] = x + o; l.hit[2] = z - o; l.hit[3] = z + o; };
  W.tick = (dt, T0) => { const z = W.zustand; W.rollen(dt);
    for (const k in W.leute) W.person(W.leute[k], dt);
    if (z.lauf || z.einzel > 0) { const alt = ph; ph += dt * (z.lauf ? z.hub / 60 : .8); if (alt < .5 && ph >= .5) W.beimHub && W.beimHub(-2); if (ph >= 1) { ph -= 1; if (!z.lauf) { z.einzel--; ph = 0; } }
      const v = ph > .72 || ph < .22 ? dt * (z.hub / 60) * .3 : 0; weg += v; W.streifen.material.map.offset.x = 0; m.band.map.offset.x = -weg * 1.5 % 1; const co = W.aufHaspel; if (co) co.rotation.z -= v / .55; W.dorn.rotation.z -= v / .55; }
    P.ram.position.y = hubY(ph); ph4 = (ph4 + dt * .85) % 1; P4.ram.position.y = hubY(ph4);
    if (z.lauf) tz += dt * z.hub / 60; W.lauf.count = 12; for (let i = 0; i < 12; i++) { const alter = (i + tz) % 12; if (z.stau && i < 7) { ee.set(i, i * 2, i * 3); mm.compose(V(-.5 + (i % 4) * .07, 1.07 + (i >> 2) * .06, -3 + ((i * 7) % 5 - 2) * .05), qq.setFromEuler(ee), eins); } else if (alter > tz - t0) mm.makeScale(0, 0, 0); else teilBahn(alter / 12, i, mm); W.lauf.setMatrixAt(i, mm); } W.lauf.instanceMatrix.needsUpdate = true;
    if (et >= 0) { et += dt; const k = (et - .5) / 2.7; W.erstteil.visible = k > 0 && k < 1; if (k > 0 && k < 1) { W.erstteil.matrixAutoUpdate = false; teilBahn(k, 0, W.erstteil.matrix); W.erstteil.matrixWorldNeedsUpdate = true; } }
    const [r, g, gr] = P.amp; r.material.emissiveIntensity = z.alarm ? (Math.sin(T0 * 8) > 0 ? 4 : .1) : .05; g.material.emissiveIntensity = !z.lauf && !z.alarm ? 2.5 : .05; gr.material.emissiveIntensity = z.lauf ? 3 : .05; P4.amp[2].material.emissiveIntensity = 3;
    const zu = W.tuer.userData.zu; W.tuer.position.y += ((W.tuerAuf ? zu + 1.15 : zu) - W.tuer.position.y) * Math.min(1, dt * 4); };
  // Tragkonsolen mit Rollen vor der Presse, nur beim Werkzeugwechsel eingehängt
  { const b = new Bau(); for (const a of [-.42, .42]) { b.b(m.hell, .13, .1, .98, -2 + a, 1.005, -1.57, .01).b(m.dunkel, .07, .3, .06, -2 + a, .84, -2.0, 0, .5); for (let i = 0; i < 9; i++) b.c(m.chrom, .024, .1, -2 + a, 1.057, -1.14 - i * .105, 'x', .024, 12); } W.konsolen = b.fertig(scene); W.konsolen.visible = false; W.wkzOrt = [-3.45, .66, .75];
    // Fahrspur auf dem Boden: zeigt, wohin der Stapler soll
    const sp = X.cv(256, 512, g => { g.clearRect(0, 0, 256, 512); g.strokeStyle = '#ffd21f'; g.lineWidth = 12; g.strokeRect(8, 8, 240, 496); g.fillStyle = '#ffd21f55'; g.fillRect(8, 8, 240, 496); g.fillStyle = '#ffd21f'; for (const y of [60, 200, 340]) { g.beginPath(); g.moveTo(128, y); g.lineTo(210, y + 80); g.lineTo(210, y + 120); g.lineTo(128, y + 40); g.lineTo(46, y + 120); g.lineTo(46, y + 80); g.fill(); } }); W.spur = new T.Mesh(new T.PlaneGeometry(1.15, 2.3), new T.MeshBasicMaterial({ map: t(sp), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -8 })); W.spur.rotation.x = -PI / 2; W.spur.position.set(-3.45, .02, 2.4); W.spur.visible = false; scene.add(W.spur); }
  W.werkzeugDrin = (an) => { W.wu.visible = W.wo.visible = !!an; W.wkzWagen.visible = !an; }; { const l = W.leute.jupp; if (l) l.runde = [[[7.4, -3], [13.8, -4.6 + 3], [14.2, -7.9]], [[13.8, -1.6], [7.4, -3], [7.6, -4.2]]]; }
  W.bandDrin = (an) => { W.band.visible = an; };
  return W;
}
