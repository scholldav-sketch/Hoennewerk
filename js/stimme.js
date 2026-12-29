// Stimmen der Kollegen: vorab mit KI erzeugte Tondateien (assets/ton). Beim Spielen wird kein Sprachdienst benutzt.
// Fehlt ein Satz (zum Beispiel wegen wechselnder Zahlen), bleibt er Text.
import { TON, STAND } from './ton.js?v=2612290835';
export const spricht = { wer: '', pegel: 0 };
export function sauber(t) { return t.replace(/<[^>]*>/g, ' ').replace(/[„“"»«]/g, '').replace(/\s+/g, ' ').trim(); }
export const saetze = t => sauber(t).match(/.+?[.!?]+(?=\s|$)|.+$/g)?.reduce((l, x) => { x = x.trim(); l.length && l[l.length - 1].length < 16 ? l[l.length - 1] += ' ' + x : l.push(x); return l; }, []) || []; // kurze Ausrufe hängen am nächsten Satz, das klingt natürlicher
// Schlüssel: kurze Prüfsumme aus Person und Satz
export function schluessel(wer, satz) { let h = 2166136261; const s = wer + '|' + satz; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return wer[0] + h.toString(36); }
const hat = new Set(TON.split(' '));
export function dateien(wer, text) { const o = []; for (const s of saetze(text)) { const k = schluessel(wer, s); if (hat.has(k)) { o.push(k); continue; } let gut = 0; for (const x of s.split(/(?<=:)\s/)) { const q = schluessel(wer, x); if (hat.has(q)) { o.push(q); gut++; } } if (!gut) (globalThis.__stumm ||= new Set()).add(wer + '|' + s); } return o; }
export const vertont = (wer, text) => dateien(wer, text).length > 0;
// Auf der Webseite liegt jeder Satz als eigene Datei, in der Vorschau alle zusammen in einem Paket
const paket = {}, teil = k => k[0] !== 'v' ? 'ton' : k.charCodeAt(k.length - 1) & 1 ? 'vor' : 'vor2'; const ok = r => { if (!r.ok) throw new Error(r.status); return r; }, lade = k => globalThis.FS_PAKET ? fetch(`assets/ton/${k}.mp3?${STAND}`).then(ok).then(r => r.arrayBuffer()) : (paket[teil(k)] ||= fetch(`assets/${teil(k)}.json?` + STAND).then(ok).then(r => r.json())).then(j => Uint8Array.from(atob(j[k]), c => c.charCodeAt(0)).buffer);
const puffer = new Map(), hole = (ac, k) => { if (!puffer.has(k)) { if (puffer.size > 60) puffer.delete(puffer.keys().next().value); const p = lade(k).then(b => new Promise((gut, nein) => ac.decodeAudioData(b, gut, nein))); p.catch(() => puffer.delete(k)); puffer.set(k, p); } return puffer.get(k); };
let lauf = 0, quelle = null, messer = null, feld = null;
export function still() { lauf++; spricht.wer = ''; spricht.pegel = 0; try { quelle?.stop(); } catch { } quelle = null; }
const bereit = ac => { if (ac.state === 'suspended') ac.resume().catch(() => { }); if (messer?.context !== ac) { messer = ac.createAnalyser(); messer.fftSize = 512; feld = new Uint8Array(512); const g = ac.createGain(); g.gain.value = 1.25; messer.connect(g).connect(ac.destination); } };
// Spielt Dateien nacheinander, bis eine neue Ansage kommt. Antwort: true, wenn ganz gespielt
async function reihe(ac, L, wer, nr) { bereit(ac); const P = L.map(k => hole(ac, k)); P.forEach(p => p.catch(() => { })); for (const p of P) { let b; try { b = await p; } catch { continue; } if (nr !== lauf) return false; await new Promise(fertig => { const q = quelle = ac.createBufferSource(); q.buffer = b; q.connect(messer); q.onended = fertig; q.start(ac.currentTime + .05); spricht.wer = wer; }); if (nr !== lauf) return false; } return true; }
const ende = nr => { if (nr === lauf) { spricht.wer = ''; spricht.pegel = 0; } };
export async function sage(ac, wer, text) { still(); if (!ac) return; const nr = lauf, L = dateien(wer, text); if (!L.length) return; try { await reihe(ac, L, wer, nr); } catch { } ende(nr); }
// Vorlesen: Liste aus [Element, Text]. zeige(element, an) hebt die Stelle hervor
export async function lies(ac, liste, zeige) { still(); if (!ac) return; const nr = lauf; spricht.wer = 'vorleser'; for (const [e, t] of liste) { const L = dateien('vorleser', t); if (!L.length) continue; zeige(e, 1); let weiter = false; try { weiter = await reihe(ac, L, 'vorleser', nr); } catch { } zeige(e, 0); if (!weiter) return; } ende(nr); }
// Lautstärke für die Mundbewegung, 0 bis 1
export function pegel() { if (!spricht.wer || !messer) return 0; messer.getByteTimeDomainData(feld); let s = 0; for (const v of feld) s += (v - 128) ** 2; return spricht.pegel = Math.min(1, Math.sqrt(s / feld.length) / 24); }
