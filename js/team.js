// Codes für zwei Geräte ohne Netzwerk. Jeder Code trägt wenige Zahlen, die Art und eine Prüfsumme.
// Der Team-Code verschiebt alle Zeichen: Codes anderer Teams passen nicht.
const ABC = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
export const FELDER = { // Bits je Feld
  L: [10, 10, 2, 2, 1], R: [5], S: [5], T: [9, 4], E: [1, 4], P: [11, 9], W: [11, 8, 5, 5, 4, 2, 2], K: [5], N: [11, 8, 9, 4], M: [9] };
export const NAMEN = { L: 'Plan-Code', R: 'Rüst-Code', S: 'Sicherheits-Code', T: 'Erststück-Code', E: 'Entscheidungs-Code', P: 'Stichproben-Code', W: 'Wechsel-Code', K: 'Begleitkarten-Code', N: 'Abschluss-Code', M: 'Messwert-Code' };
export const streu = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 13; h = Math.imul(h, 1540483477); return (h ^ h >>> 15) >>> 0; };
const laenge = t => Math.ceil((FELDER[t].reduce((a, b) => a + b) + 10) / 5);
export const sauber = s => String(s).toUpperCase().replace(/O/g, 'Q').replace(/[^2-9A-Z]/g, '');
export const teamCode = () => Array.from({ length: 4 }, () => ABC[Math.random() * 32 | 0]).join('');
export function kodiere(team, t, werte) { let n = 0n; FELDER[t].forEach((b, i) => { const v = Math.max(0, Math.min(2 ** b - 1, Math.round(werte[i] || 0))); n = n << BigInt(b) | BigInt(v); }); n = n << 10n | BigInt(streu(team + t + n) % 1024); const l = laenge(t); let s = ''; for (let i = 0; i < l; i++) { const d = Number(n >> BigInt(5 * i) & 31n); s += ABC[(d + streu(team + t + i)) % 32]; } const r = t + s; return r.match(/.{1,4}/g).join('-'); }
export function dekodiere(team, code) { const s = sauber(code), t = s[0]; if (!FELDER[t]) return null; const l = laenge(t); if (s.length !== l + 1) return null; let n = 0n; for (let i = l - 1; i >= 0; i--) { const p = ABC.indexOf(s[i + 1]); if (p < 0) return null; n = n << 5n | BigInt(((p - streu(team + t + i)) % 32 + 32) % 32); } const pr = Number(n & 1023n); n >>= 10n; if (streu(team + t + n) % 1024 !== pr) return null; const w = []; [...FELDER[t]].reverse().forEach(b => { w.unshift(Number(n & (1n << BigInt(b)) - 1n)); n >>= BigInt(b); }); return n ? null : { t, w }; }
