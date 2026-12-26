// Stimmen der Kollegen: Sprachausgabe des Browsers. Stimmen auf dem Gerät haben Vorrang; nur ohne lokale Stimme liest eine Online-Stimme des Browsers den Spieltext.
const G = globalThis.speechSynthesis, MANN = /markus|martin|yannick|viktor|hans|stefan|conrad|killian|florian|christoph|ralf|bernd|kasper|klaus|reed|eddy|rocko|male(?!.*female)/i, FRAU = /anna|petra|helena|katja|hedda|amala|seraphina|marlene|vicki|louisa|gisela|sandy|shelley|google deutsch|female/i;
const PROFIL = { ayla: { f: 1, pitch: 1.08, rate: 1.02 }, marek: { f: 0, pitch: .95, rate: 1.04, n: 0 }, jupp: { f: 0, pitch: .72, rate: .94, n: 1 } };
let stimmen = [], frei = false, lauf = 0; export const spricht = { wer: '', seit: 0 };
const laden = () => { try { stimmen = G.getVoices().filter(v => /^de/i.test(v.lang)).sort((a, b) => (b.localService - a.localService) || (/premium|enhanced|natural|erweitert/i.test(b.name) - /premium|enhanced|natural|erweitert/i.test(a.name))); } catch { } };
if (G) { laden(); G.addEventListener?.('voiceschanged', laden); }
export const geht = () => !!G;
export const hatDeutsch = () => { if (!stimmen.length) laden(); return stimmen.length > 0; };
export function sauber(t) { return t.replace(/<[^>]*>/g, ' ').replace(/[„“"»«]/g, '').replace(/±/g, ' plus minus ').replace(/×/g, ' mal ').replace(/\bFV-(\d\d)(\d\d)\b/g, 'F V $1 $2').replace(/\bHW-(\d+)/g, 'H W $1').replace(/N\/mm²/g, 'Newton pro Quadratmillimeter').replace(/\bmm\b/g, 'Millimeter').replace(/\bcm\b/g, 'Zentimeter').replace(/\bkg\b/g, 'Kilogramm').replace(/\bkN\b/g, 'Kilonewton').replace(/−/g, ' minus ').replace(/\s+/g, ' ').trim(); }
export function wecken() { if (!G || frei) return; frei = true; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; G.speak(u); } catch { } }
export function still() { lauf++; spricht.wer = ''; try { G?.cancel(); } catch { } }
export function sage(wer, text) { if (!G || !PROFIL[wer]) return false; still(); if (!stimmen.length) laden(); if (!stimmen.length) return false; const p = PROFIL[wer], nr = lauf, lok = stimmen.filter(v => v.localService), stimm = lok.length ? lok : stimmen, m = stimm.filter(v => MANN.test(v.name) && !/female/i.test(v.name)), f = stimm.filter(v => FRAU.test(v.name)), v = p.f ? f[0] || stimm[0] : m[p.n % (m.length || 1)] || stimm[0], echt = p.f ? !!f.length : !!m.length;
  // In Sätzen sprechen: lange Texte brechen sonst auf manchen Geräten ab
  const s = sauber(text).match(/[^.!?:]+[.!?:]*\s*/g) || []; const teile = []; for (const x of s) teile.length && (teile[teile.length - 1] + x).length < 160 ? teile[teile.length - 1] += x : teile.push(x);
  teile.forEach((x, i) => { const u = new SpeechSynthesisUtterance(x); u.voice = v; u.lang = v.lang; u.pitch = echt ? p.pitch : p.f ? 1.1 : p.pitch * .72; u.rate = p.rate; u.onstart = () => { if (nr === lauf) { spricht.wer = wer; spricht.seit = performance.now(); } }; u.onend = u.onerror = () => { if (nr === lauf && i === teile.length - 1) spricht.wer = ''; }; G.speak(u); }); return true; }
