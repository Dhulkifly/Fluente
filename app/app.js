'use strict';
/* Fluente v2 — Inglês B1 → C2 com os manuais Road to B2, Beyond B2 e Mastering English. */
const C = window.COURSE, PICS = window.PICS || { themes: [], words: {} }, IMG = window.IMG || {}, REAL = window.REAL || [], SCENE = window.SCENE || {}, AVATAR = window.AVATAR || {};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const strip = s => String(s ?? '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const chunk = (a, n) => { const r = []; for (let i = 0; i < a.length; i += n) r.push(a.slice(i, i + n)); return r; };
const DAY = 864e5, MIN = 6e4;
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => ymd(new Date()), yesterday = () => ymd(new Date(Date.now() - DAY));
const INT = [0, 1, 2, 4, 7, 15, 30, 60, 120];

/* ---------- ícones ---------- */
const P = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  books: '<path d="M4 4h5v16H4zM9 4h5v16H9z"/><path d="M14.5 5.2l4.3-1.2 3.2 15.4-4.3 1.2z"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>',
  cards: '<rect x="3" y="6" width="14" height="14" rx="3"/><path d="M7 3h11a3 3 0 0 1 3 3v11"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7"/><path d="M12 17h.01"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21a2 2 0 0 1 2-2h13"/>',
  chart: '<path d="M5 20V11M12 20V5M19 20v-6"/>',
  sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  flame: '<path fill="currentColor" stroke="none" d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z"/>',
  bolt: '<path fill="currentColor" stroke="none" d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  speaker: '<path fill="currentColor" stroke="none" d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.8 6a8.5 8.5 0 0 1 0 12"/>',
  slow: '<path fill="currentColor" stroke="none" d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 10v4"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  check: '<path d="M5 12l5 5 9-10"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  right: '<path d="M9 6l6 6-6 6"/>', left: '<path d="M15 18l-6-6 6-6"/>',
  play: '<path fill="currentColor" stroke="none" d="M8 5v14l11-7z"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3.5 4M16 6h3a3 3 0 0 1-3.5 4M12 13v4M8 21h8M10 17h4v4"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10l5-3v10l-5-3z"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17h.01"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  logo: '<path d="M8 19V5h10M8 12h8" stroke-width="3"/>',
  translate: '<path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c-1 4-4 7-7 8"/><path d="M13 21l4-9 4 9M14.5 18h5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};
const ic = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${P[n] || ''}</svg>`;
function ring(pct, size = 54, stroke = 6, color = 'var(--p)', label) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="currentColor" stroke-opacity=".15" stroke-width="${stroke}" fill="none"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${color}" stroke-width="${stroke}" fill="none" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - Math.min(1, pct))}" style="transition:stroke-dashoffset .8s var(--ease)"/></svg><b style="font-size:${size / 4.2}px">${label ?? Math.round(pct * 100) + '%'}</b></div>`;
}

/* ---------- índices do conteúdo ---------- */
const BOOK = {}, UNIT = {}, SEC = {}, EX = {}, SECLIST = [];
for (const b of C.books) {
  BOOK[b.id] = b;
  b.units.forEach((u, ui) => {
    u.book = b.id; u.idx = ui; UNIT[u.id] = u;
    u.sections.forEach((s, si) => { s.unit = u.id; s.book = b.id; s.idx = si; SEC[s.id] = s; SECLIST.push(s.id); });
    u.practice.forEach(p => { p.unit = u.id; EX[p.id] = p; });
  });
}
const WORDS = Object.assign({}, C.words, PICS.words);
for (const r of REAL) r.chunks.forEach(([w, pt], i) => { WORDS[`rl-${r.id}-${i}`] = { w, pt, ex: '', u: 'real', s: r.id }; });
const W = id => WORDS[id];
const DAILY_POOL = (() => {
  const ok = id => { const w = C.words[id]; return w && w.w.length <= 48 && w.w.length >= 3 && !/^\(|^[–-]/.test(w.w); };
  const pri = ['b2u7', 'b1u12', 'b2u8', 'b1u13', 'b2u11', 'b2u9', 'b2u10', 'b2u12', 'b1u11', 'b2u17', 'b2u18', 'b1u15', 'c1u8', 'c1u9', 'c1u12', 'c1u14', 'c1u16', 'c1u11', 'c1u10', 'c1u13'];
  const lists = pri.map(u => (UNIT[u] ? UNIT[u].words : []).filter(ok));
  const out = [], seen = new Set();
  for (let i = 0; lists.some(l => i < l.length); i++) for (const l of lists) if (i < l.length && !seen.has(l[i])) { seen.add(l[i]); out.push(l[i]); }
  C.order.filter(ok).forEach(id => { if (!seen.has(id)) out.push(id); });
  return out;
})();
const bookOf = id => { const w = W(id); if (!w) return ''; if (id.startsWith('pic-')) return 'Imagens'; if (w.u === 'idiom') return 'Idioms'; if (w.u === 'real') return 'Vida Real'; if (w.u === 'story') return 'História · ' + w.s; if (w.u === 'pack') return 'Tema · ' + w.s; const u = UNIT[w.u]; return u ? BOOK[u.book].code + ' · Unidade ' + u.n : ''; };

/* ---------- estado ---------- */
const DEF = { v: 2, xp: 0, streak: 0, best: 0, lastDone: null, days: {}, words: {}, sec: {}, ex: {}, real: {}, rev: {}, st: {}, sp: {}, pk: {}, jr: {}, last: null, daily: null,
  settings: { name: '', accent: 'en-US', voice: '', rate: 1, goal: 10, sound: true, auto: true, mic: true, tr: true } };
let S, SERVER = false;
async function load() {
  let srv = null, loc = null;
  try { const r = await fetch('api/progress', { cache: 'no-store' }); if (r.ok) { srv = await r.json(); SERVER = true; } } catch (e) { }
  try { loc = JSON.parse(localStorage.getItem('fluente') || 'null'); } catch (e) { }
  const s = srv && loc ? ((srv.saved || 0) >= (loc.saved || 0) ? srv : loc) : (srv || loc);
  S = Object.assign(structuredClone(DEF), s || {});
  S.settings = Object.assign({}, DEF.settings, (s && s.settings) || {});
  if (!s || s.v !== 2) { S.v = 2; S.words = Object.fromEntries(Object.entries(S.words || {}).filter(([k]) => WORDS[k])); S.daily = null; }
  for (const k of ['sec', 'ex', 'real', 'rev', 'st', 'sp', 'pk', 'jr']) S[k] = S[k] || {};
}
function save() {
  S.saved = Date.now();
  try { localStorage.setItem('fluente', JSON.stringify(S)); } catch (e) { }
  clearTimeout(save.t);
  save.t = setTimeout(() => { if (SERVER) fetch('api/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(S) }).catch(() => { }); }, 350);
}
const day = (d = today()) => (S.days[d] ||= { xp: 0, learned: 0, reviewed: 0, ok: 0, bad: 0, read: 0, ex: 0, real: 0 });
function addXP(n) { S.xp += n; day().xp += n; }
function checkStreak() { if (S.lastDone && S.lastDone !== today() && S.lastDone !== yesterday()) S.streak = 0; }
function activity() {
  if (S.lastDone !== today()) { S.streak = (S.lastDone === yesterday() ? S.streak : 0) + 1; S.lastDone = today(); S.best = Math.max(S.best, S.streak); return true; }
  return false;
}
const ws = id => S.words[id] || { s: 0 };
const stage = id => ws(id).s || 0;
const isLearned = id => stage(id) >= 1, isMemo = id => stage(id) >= 4;
const dueIds = () => Object.keys(S.words).filter(id => WORDS[id] && S.words[id].s >= 1 && S.words[id].due <= Date.now()).sort((a, b) => S.words[a].due - S.words[b].due);
function applySRS(id, r, mode) {
  const w = S.words[id] ||= { s: 0, due: 0, ok: 0, bad: 0 };
  w.ok = (w.ok || 0) + r.ok; w.bad = (w.bad || 0) + r.bad;
  const now = Date.now(), d = day();
  if (w.s === 0) { if (mode === 'learn') { w.s = 1; w.at = now; w.due = now + DAY; d.learned++; } return; }
  if (r.bad && !r.ok) { w.s = Math.max(1, w.s - 2); w.due = now + 10 * MIN; }
  else if (r.bad) { w.s = Math.max(1, w.s - 1); w.due = now + DAY; }
  else if (w.due <= now + 12 * 36e5) { w.s = Math.min(8, w.s + 1); w.due = now + INT[w.s] * DAY; d.reviewed++; }
}

/* ---------- progresso ---------- */
const secDone = id => !!S.sec[id];
const exDone = id => !!S.ex[id];
function unitProg(u) {
  const ex = u.practice.filter(p => !p.open);
  const tot = u.sections.length + ex.length;
  const done = u.sections.filter(s => secDone(s.id)).length + ex.filter(p => exDone(p.id)).length;
  return tot ? done / tot : 0;
}
const bookProg = b => b.units.reduce((a, u) => a + unitProg(u), 0) / b.units.length;
function nextSection() {
  const last = S.last && SEC[S.last] ? S.last : null;
  if (last && !secDone(last)) return last;
  const start = last ? SECLIST.indexOf(last) : 0;
  for (let i = start; i < SECLIST.length; i++) if (!secDone(SECLIST[i])) return SECLIST[i];
  return SECLIST.find(id => !secDone(id)) || SECLIST[0];
}

/* ---------- áudio ---------- */
const CAP = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
const NTTS = CAP ? window.Capacitor.registerPlugin('TextToSpeech') : null;
const NSR = CAP ? window.Capacitor.registerPlugin('SpeechRecognition') : null;
const NAPP = CAP ? window.Capacitor.registerPlugin('App') : null;
let NVOICES = [];
if (NTTS) NTTS.getSupportedVoices().then(r => { NVOICES = (r.voices || []).map((v, i) => Object.assign({}, v, { i })).filter(v => /^en[-_]/i.test(v.lang || '')); }).catch(() => { });
const vname = v => v.name || v.voiceURI || ('voice ' + v.i);
function nativeVoice() {
  const st = S.settings, acc = st.accent.toLowerCase();
  if (st.voice) { const v = NVOICES.find(v => vname(v) === st.voice); if (v) return v; }
  const pool = NVOICES.filter(v => (v.lang || '').replace('_', '-').toLowerCase() === acc);
  return pool.find(v => !/network/i.test(vname(v))) || pool[0];
}
let VOICES = [];
function loadVoices() { if ('speechSynthesis' in window) VOICES = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)); }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); if (route()[0] === 'settings') render(); }; }
const FEM = /zira|aria|jenny|hazel|sonia|libby|susan|samantha|karen|moira|tessa|female|emma|ava|michelle|natasha|clara|maisie|ana\b|serena|kate|victoria|fiona/i;
const MAL = /david|mark|guy|ryan|george|daniel|alex|fred|male|brian|christopher|eric|roger|steffan|thomas|william|oliver|arthur|james/i;
function voice(g) {
  const st = S.settings;
  const acc = VOICES.filter(v => v.lang.replace('_', '-') === st.accent);
  const pool = acc.length ? acc : VOICES;
  if (g) {
    const re = g === 'f' ? FEM : MAL;
    const v = pool.find(v => re.test(v.name) && /natural|online|neural/i.test(v.name)) || pool.find(v => re.test(v.name)) || VOICES.find(v => re.test(v.name));
    if (v) return v;
  }
  if (st.voice) { const v = VOICES.find(v => v.name === st.voice); if (v) return v; }
  return pool.find(v => /natural|online|neural/i.test(v.name)) || pool.find(v => /google/i.test(v.name)) || pool[0];
}
const speakText = t => strip(t).replace(/\((UK|US|formal|informal|spoken)\)/gi, '').replace(/[\[\]]/g, '').replace(/\s\/\s/g, ', ').replace(/…/g, '...').replace(/\bsb\b/g, 'somebody').replace(/\bsth\b/g, 'something').replace(/[✗✓]/g, '');
function say(text, slow, g, onend) {
  if (NTTS) {
    const v = nativeVoice(), o = { text: speakText(text), lang: S.settings.accent, rate: (slow ? .7 : 1) * S.settings.rate, pitch: g === 'f' ? 1.12 : g === 'm' ? .9 : 1, volume: 1, category: 'playback' };
    if (v) o.voice = v.i;
    NTTS.stop().catch(() => { }).finally(() => NTTS.speak(o).then(() => onend && onend()).catch(() => onend && onend()));
    return;
  }
  if (!('speechSynthesis' in window)) { onend && onend(); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(speakText(text));
  const v = voice(g); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = S.settings.accent;
  u.rate = (slow ? .65 : 1) * S.settings.rate;
  if (onend) { u.onend = onend; u.onerror = onend; }
  speechSynthesis.speak(u);
}
let AC;
function tone(seq) {
  if (!S.settings.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); let t = AC.currentTime;
    for (const [f, d] of seq) {
      const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.13, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .02); t += d * .72;
    }
  } catch (e) { }
}
const sfx = { ok: () => tone([[740, .1], [1110, .16]]), bad: () => tone([[220, .2], [180, .22]]), done: () => tone([[523, .1], [659, .1], [784, .1], [1047, .28]]), tap: () => tone([[880, .04]]) };
const SRec = CAP ? { native: true } : (() => { try { if (window.self !== window.top) return null; } catch (e) { return null; } return window.SpeechRecognition || window.webkitSpeechRecognition; })();
const IN_FRAME = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
let NOMIC = IN_FRAME;
const canSpeak = () => !!SRec && S.settings.mic && !NOMIC;
async function nativeListen() {
  let p = await NSR.checkPermissions().catch(() => ({}));
  if (p.speechRecognition !== 'granted') { p = await NSR.requestPermissions(); if (p.speechRecognition !== 'granted') throw 'not-allowed'; }
  const av = await NSR.available().catch(() => ({ available: true }));
  if (!av.available) throw 'unavailable';
  try { const r = await NSR.start({ language: S.settings.accent, maxResults: 5, prompt: 'Fala em inglês', partialResults: false, popup: false }); return (r && r.matches) || []; }
  catch (e) { const m = String(e && e.message || e); if (/no match|not match|7\b/i.test(m)) return []; throw m; }
}
function listenOnce() {
  if (NSR) return nativeListen();
  return new Promise((res, rej) => {
    const r = new SRec(); r.lang = S.settings.accent; r.maxAlternatives = 5; r.interimResults = false; let done = false;
    r.onresult = e => { done = true; res([...e.results[0]].map(a => a.transcript)); };
    r.onerror = e => { done = true; rej(e.error); }; r.onend = () => { if (!done) res([]); }; r.start();
  });
}
const micError = e => e === 'not-allowed' ? (CAP ? 'Sem permissão para o microfone. Ativa-a em Definições do Android › Apps › Fluente › Permissões.' : 'O navegador bloqueou o microfone. Permite o acesso e tenta de novo.') : e === 'unavailable' ? 'Este telemóvel não tem reconhecimento de voz. Instala/atualiza a app Google.' : e === 'network' ? 'O reconhecimento de voz precisa de internet.' : 'Não foi possível ouvir (' + e + ').';

/* ---------- texto ---------- */
const norm = s => strip(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"').replace(/\bi'm\b/g, 'i am').replace(/n't\b/g, ' not').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/'d\b/g, ' would').replace(/\bcan not\b/g, 'cannot').replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
const variants = s => { const n = norm(s); return [n, n.replace(/our\b/g, 'or').replace(/ise(d|s)?\b/g, 'ize$1').replace(/tre\b/g, 'ter')]; };
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let p = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[n];
}
const sim = (a, b) => { a = norm(a); b = norm(b); const L = Math.max(a.length, b.length); return L ? 1 - lev(a, b) / L : 1; };
function alts(ans) {
  const a = strip(ans).replace(/\s*\((?:or|=|also)[^)]*\)/gi, '').trim();
  const out = new Set([a, a.replace(/\(.*?\)/g, '').trim()]);
  if (a.includes(' / ')) a.split(' / ').forEach(x => out.add(x.trim()));
  if (/\//.test(a) && !a.includes(' / ')) a.split('/').forEach(x => out.add(x.trim()));
  return [...out].filter(Boolean);
}
function judge(input, ans) {
  if (!norm(input)) return 'no';
  const A = alts(ans), I = variants(input);
  if (A.some(a => variants(a).some(v => I.includes(v)))) return 'ok';
  const best = Math.max(...A.map(a => sim(input, a)));
  const L = Math.max(...A.map(a => norm(a).length));
  if ((L >= 6 && best >= .9) || (L < 6 && L >= 4 && lev(norm(input), norm(A[0])) <= 1)) return 'typo';
  return 'no';
}
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function gapOf(id) {
  const w = W(id); if (!w || !w.ex) return null;
  const core = strip(w.w).replace(/[…!?.,]/g, '').replace(/\(.*?\)|\[.*?\]/g, '').trim();
  if (!core || core.includes('/') || core.split(' ').length > 4) return null;
  const m = w.ex.match(new RegExp('\\b' + reEsc(core) + '\\b', 'i'));
  return m ? { before: w.ex.slice(0, m.index), word: m[0], after: w.ex.slice(m.index + m[0].length) } : null;
}
const typeable = id => { const t = strip(W(id).w); return /^[A-Za-z’' -]+[?!.]?$/.test(t) && t.split(' ').length <= 4; };

/* ---------- interface base ---------- */
const PAGES2 = {};
const NAV = [['home', 'Início', 'home'], ['courses', 'Cursos', 'books'], ['stories', 'Histórias', 'book'], ['real', 'Vida Real', 'chat'], ['packs', 'Temas', 'list'], ['speak', 'Falar', 'mic'], ['vocab', 'Vocabulário', 'cards'], ['practice', 'Prática', 'target'], ['videos', 'Vídeos', 'video'],
  ['sep'], ['dict', 'Dicionário', 'search'], ['ref', 'Referência', 'book'], ['stats', 'Progresso', 'chart'], ['settings', 'Definições', 'sliders']];
const route = () => (location.hash.replace(/^#\/?/, '') || 'home').split('/');
const ACT = {};
let LS = null, RL = null;
window.addEventListener('hashchange', () => { if (LS) closeLesson(true); render(); window.scrollTo(0, 0); });
window.addEventListener('scroll', () => { const t = $('.top'); if (t) t.classList.toggle('scrolled', scrollY > 4); });
const navOn = (k, r) => k === r || (k === 'more' && ['practice', 'dict', 'ref', 'stats', 'settings', 'pics', 'courses', 'course', 'unit', 'read', 'ex', 'packs', 'pack', 'speak', 'videos', 'drill', 'ai'].includes(r)) || (k === 'stories' && r === 'story') || (k === 'packs' && r === 'pack') || (k === 'practice' && r === 'drill') || (k === 'speak' && r === 'ai') || (k === 'courses' && ['course', 'unit', 'read', 'ex'].includes(r)) || (k === 'vocab' && r === 'pics');
function render() {
  const [r, a, b] = route();
  const pages = { more: pMore, home: pHome, courses: pCourses, course: pCourse, unit: pUnit, read: pRead, ex: pEx, real: pReal, vocab: pVocab, pics: pPics, practice: pPractice, dict: pDict, ref: pRef, stats: pStats, settings: pSettings, ...PAGES2 };
  if (r !== 'real' || !a) RL = null;
  const [title, body, narrow] = (pages[r] || pHome)(a, b);
  const due = dueIds().length;
  const nav = NAV.map(n => n[0] === 'sep' ? '<div class="nav-sep"></div>' : `<a href="#/${n[0]}" class="nav ${navOn(n[0], r) ? 'on' : ''}">${ic(n[2])}<span>${n[1]}</span>${n[0] === 'vocab' && due ? `<span class="bdg">${due}</span>` : ''}</a>`).join('');
  const d = day(), g = S.settings.goal;
  $('#app').innerHTML = `<div class="shell"><aside class="side"><div class="brand"><span class="mk">${ic('logo')}</span><div><b>fluente</b><small>B1 → C2 · os teus manuais</small></div></div>${nav}
    <div class="side-foot"><div class="row">${ring(Math.min(1, d.learned / g), 44, 5, 'var(--p)', Math.min(d.learned, g))}<div class="grow"><div class="h3" style="font-size:13.5px">Meta de hoje</div><div class="xs muted">${Math.min(d.learned, g)} de ${g} palavras novas</div></div></div></div></aside>
    <div class="main"><header class="top"><div class="ttl">${esc(title)}</div><div class="chips"><span class="chip fl" title="Dias seguidos">${ic('flame')}${S.streak}</span><span class="chip xp" title="Pontos">${ic('bolt')}${S.xp}</span></div></header>
    <div class="page ${narrow ? 'narrow' : ''} fade">${body}</div></div>
    <nav class="mob">${[['home', 'Início', 'home'], ['stories', 'Histórias', 'book'], ['real', 'Vida Real', 'chat'], ['vocab', 'Palavras', 'cards'], ['more', 'Mais', 'sliders']].map(n => `<a href="#/${n[0]}" class="nav ${navOn(n[0], r) ? 'on' : ''}">${ic(n[2])}<span>${n[1]}</span></a>`).join('')}</nav></div>`;
  bindIn(document);
  if (r === 'dict') dictResults();
  if (r === 'real' && a) rlStart(a);
  if (r === 'ex') exBind(a);
}
function bindIn(root) {
  $$('[data-say]', root).forEach(b => { if (b.classList.contains('opt')) return; b.onclick = e => { e.stopPropagation(); e.preventDefault(); say(b.dataset.say, b.dataset.slow === '1', b.dataset.g); }; });
  $$('[data-act]', root).forEach(b => b.onclick = e => { e.stopPropagation(); ACT[b.dataset.act](b.dataset.arg, b, e); });
}
const sayBtn = (t, cls = '', slow = false, g) => `<button class="sb ${cls} ${slow ? 'slow' : ''}" data-say="${esc(strip(t))}" data-slow="${slow ? 1 : 0}" ${g ? `data-g="${g}"` : ''} title="${slow ? 'Ouvir devagar' : 'Ouvir'}">${ic(slow ? 'slow' : 'speaker')}</button>`;
const sayIb = t => `<button class="ib sm" data-say="${esc(strip(t))}" title="Ouvir">${ic('speaker')}</button>`;
function toast(m) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }
function modal(html) {
  const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = `<div class="box2">${html}</div>`;
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) m.remove(); });
  document.body.appendChild(m); bindIn(m); return m;
}
const wst = id => isMemo(id) ? '<span class="st m" title="decorada"></span>' : isLearned(id) ? '<span class="st l" title="a aprender"></span>' : '<span class="st" title="nova"></span>';
const wRow = (id, extra = '') => { const w = W(id); return `<div class="wrow" data-act="word" data-arg="${id}" style="cursor:pointer">${wst(id)}<div class="grow"><b>${esc(w.w)}</b><div class="sm muted">${esc(w.pt)}</div>${extra}</div>${sayIb(w.w)}</div>`; };
const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 19 ? 'Boa tarde' : 'Boa noite'; };

/* ---------- INÍCIO ---------- */
function dailySet() {
  if (!S.daily || S.daily.d !== today()) {
    const fresh = DAILY_POOL.filter(id => !isLearned(id));
    S.daily = { d: today(), ids: fresh.slice(0, S.settings.goal) }; save();
  }
  return S.daily.ids.filter(id => WORDS[id]);
}
function pHome() {
  const ns = SEC[nextSection()], u = UNIT[ns.unit], b = BOOK[ns.book];
  const daily = dailySet(), dl = daily.filter(isLearned).length, due = dueIds().length;
  const rlDone = REAL.filter(r => S.real[r.id]).length, rlNext = REAL.find(r => !S.real[r.id]) || REAL[new Date().getDate() % REAL.length];
  const name = S.settings.name ? ', ' + esc(S.settings.name) : '';
  const days = [...Array(7)].map((_, i) => ymd(new Date(Date.now() - (6 - i) * DAY)));
  const mx = Math.max(20, ...days.map(d => (S.days[d] || {}).xp || 0));
  let h = `<div class="hello"><div><div class="kick">${new Date().toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' })}</div><div class="h1" style="margin-top:4px">${greet()}${name} 👋</div><div class="muted" style="margin-top:4px">Pronto para mais um passo rumo ao C2?</div></div></div>
  ${typeof missionsCard === 'function' ? missionsCard() : ''}
  <div class="hero mt2"><div class="kick">Continuar · ${esc(b.code)} · ${esc(b.name)}</div><h2>${esc(ns.n ? ns.n + ' ' : '')}${esc(ns.title)}</h2><p>Unidade ${u.n} · ${esc(u.title)}${ns.pt ? ' — ' + esc(ns.pt) : ''}</p>
    <div class="row mt2" style="position:relative;gap:16px"><a class="btn lg" href="#/read/${ns.id}">${ic('play')} Continuar a lição</a><div class="grow" style="max-width:260px"><div class="xs" style="opacity:.9;margin-bottom:6px">Unidade ${Math.round(unitProg(u) * 100)}% concluída</div><div class="prog"><i style="width:${unitProg(u) * 100}%"></i></div></div></div></div>
  <div class="grid g3 mt2">
    <a class="card hov" href="#/vocab"><div class="mini"><span class="ic">${ic('cards')}</span><div class="grow"><div class="h3">Palavras do dia</div><div class="sm muted">${dl} de ${daily.length} aprendidas</div></div>${ring(daily.length ? dl / daily.length : 1, 46, 5)}</div></a>
    <a class="card hov" href="#/vocab/review"><div class="mini"><span class="ic or">${ic('refresh')}</span><div class="grow"><div class="h3">Revisão</div><div class="sm muted">${due ? due + ' palavras à tua espera' : 'Estás em dia'}</div></div>${due ? `<span class="tag">${due}</span>` : `<span class="tag ok">${ic('check')}</span>`}</div></a>
    <a class="card hov" href="#/real/${rlNext.id}"><div class="mini"><span class="ic vi">${ic('chat')}</span><div class="grow"><div class="h3">Vida Real</div><div class="sm muted">${esc(rlNext.title)} · ${rlDone}/${REAL.length} feitas</div></div>${ic('right')}</div></a>
  </div>${typeof homeExtra === 'function' ? homeExtra() : ''}
  <div class="row mt3" style="justify-content:space-between"><div class="h2">Os teus cursos</div><a class="sm" style="color:var(--p6);font-weight:700" href="#/courses">Ver tudo</a></div>
  <div class="grid g3 mt">${C.books.map(bookCard).join('')}</div>
  <div class="grid g2 mt2"><div class="card"><div class="row"><div class="h3 grow">Esta semana</div><span class="tag">${days.reduce((a, d) => a + ((S.days[d] || {}).xp || 0), 0)} XP</span></div>
    <div class="week mt">${days.map((d, i) => { const v = (S.days[d] || {}).xp || 0; return `<div class="${i === 6 ? 'td' : ''}"><i style="height:${Math.max(6, v / mx * 100)}%"></i><small>${new Date(d + 'T12:00').toLocaleDateString('pt-PT', { weekday: 'narrow' })}</small></div>`; }).join('')}</div></div>
    <div class="card"><div class="h3">Atalhos</div><div class="grid g2 mt">
      <a class="btn sec" href="#/practice">${ic('target')} Prática</a><a class="btn sec" href="#/dict">${ic('search')} Dicionário</a>
      <button class="btn sec" data-act="mistQuiz" data-arg="">${ic('alert')} Erros comuns</button><a class="btn sec" href="#/pics">${ic('image')} Imagens</a></div></div></div>`;
  return ['Início', h];
}
function bookCard(b, i) {
  const p = bookProg(b), cv = ['cv1', 'cv2', 'cv3'][C.books.indexOf(b)];
  const words = b.units.reduce((a, u) => a + u.words.length, 0);
  return `<a class="card hov bookc" href="#/course/${b.id}"><div class="cov ${cv}"><div class="xs" style="font-weight:700;letter-spacing:1.2px;opacity:.9">LIVRO ${C.books.indexOf(b) + 1}</div><div class="code">${esc(b.code)}</div><div style="color:#fff">${ring(p, 52, 5, '#fff')}</div></div>
    <div class="body"><div class="h3">${esc(b.name)}</div><div class="sm muted">${esc(b.desc)}</div><div class="row wrap" style="margin-top:auto;padding-top:6px"><span class="tag gr">${b.units.length} unidades</span><span class="tag gr">${words} expressões</span></div></div></a>`;
}

function pMore() {
  return ['Mais', `<div class="h1">Mais</div><div class="grid g2 mt2">${NAV.filter(n => n[0] !== 'sep' && !['home', 'courses', 'real', 'vocab'].includes(n[0])).map(n => `<a class="card hov" href="#/${n[0]}"><div class="mini"><span class="ic">${ic(n[2])}</span><div class="h3">${n[1]}</div></div></a>`).join('')}<a class="card hov" href="#/pics"><div class="mini"><span class="ic">${ic('image')}</span><div class="h3">Imagens</div></div></a></div>`];
}
/* ---------- CURSOS ---------- */
function pCourses() {
  return ['Cursos', `<div class="h1">Os teus cursos</div><p class="muted mt">Os três manuais completos, transformados em lições interativas: lê a teoria, ouve os exemplos, faz os exercícios do livro com correção automática e decora o vocabulário.</p>
    <div class="grid g3 mt2">${C.books.map(bookCard).join('')}</div>`];
}
function pCourse(bid) {
  const b = BOOK[bid]; if (!b) return pCourses();
  const cv = ['cv1', 'cv2', 'cv3'][C.books.indexOf(b)];
  const secs = b.units.reduce((a, u) => a + u.sections.length, 0), exs = b.units.reduce((a, u) => a + u.practice.length, 0), words = b.units.reduce((a, u) => a + u.words.length, 0);
  let h = `<div class="chero ${cv}"><div class="kick" style="color:rgba(255,255,255,.85)">${esc(b.sub)}</div><div class="h1" style="margin-top:6px">${esc(b.code)} · ${esc(b.name)}</div><p style="opacity:.92;margin-top:6px;max-width:600px">${esc(b.desc)}</p>
    <div class="stats"><div><b>${b.units.length}</b><span>UNIDADES</span></div><div><b>${secs}</b><span>LIÇÕES</span></div><div><b>${exs}</b><span>EXERCÍCIOS</span></div><div><b>${words}</b><span>EXPRESSÕES</span></div><div><b>${Math.round(bookProg(b) * 100)}%</b><span>CONCLUÍDO</span></div></div></div>`;
  let part = null;
  for (const u of b.units) {
    if (u.part !== part) { part = u.part; const pn = b.parts.find(p => p.title === part); h += `<div class="part"><span class="pn">Parte ${pn ? pn.n : ''}</span><span class="h2">${esc(part)}</span><span class="muted sm">${esc(u.part_pt)}</span></div><div class="grid g3">`; }
    const p = unitProg(u);
    h += `<a class="card hov ucard ${p >= 1 ? 'done' : ''}" href="#/unit/${u.id}"><div class="row"><span class="num">${p >= 1 ? ic('check') : String(u.n).padStart(2, '0')}</span><div class="grow"><h3>${esc(u.title)}</h3><div class="xs muted">${esc(u.pt)}</div></div></div>
      <div class="row xs faint"><span>${u.sections.length} lições</span>·<span>${u.practice.length} exercícios</span>${u.words.length ? `·<span>${u.words.length} expressões</span>` : ''}</div><div class="prog ${p >= 1 ? 'ok' : ''}"><i style="width:${p * 100}%"></i></div></a>`;
    const nx = b.units[b.units.indexOf(u) + 1];
    if (!nx || nx.part !== part) h += '</div>';
  }
  return [b.name, h];
}

/* ---------- UNIDADE ---------- */
function pUnit(uid, tab = 'lessons') {
  const u = UNIT[uid]; if (!u) return pCourses();
  const b = BOOK[u.book], p = unitProg(u);
  const nxt = u.sections.find(s => !secDone(s.id));
  const tabs = [['lessons', 'Lições', u.sections.length], ['vocab', 'Vocabulário', u.words.length], ['ex', 'Exercícios do livro', u.practice.length], ['mist', 'Erros comuns', u.mistakes.length], ['videos', 'Vídeos', u.watch.length], ['review', 'Revisão', u.review.length]].filter(t => t[2] || t[0] === 'lessons');
  let h = `<a class="row sm muted" style="font-weight:700" href="#/course/${b.id}">${ic('left')} ${esc(b.code)} · ${esc(b.name)}</a>
  <div class="card mt" style="padding:26px"><div class="uhead"><div class="big">${String(u.n).padStart(2, '0')}</div><div class="grow" style="min-width:260px"><div class="kick">${esc(u.part)}</div><div class="h1" style="margin-top:4px">${esc(u.title)}</div><div class="muted" style="font-family:S;font-style:italic;font-size:17px">${esc(u.pt)}</div>
    ${u.quote ? `<div class="quote">${esc(u.quote)}</div>` : ''}</div><div style="text-align:center">${ring(p, 84, 8)}<div class="xs faint mt">concluído</div></div></div>
    ${u.objectives.length ? `<div class="mt2 kick">Nesta unidade vais</div><div class="objs">${u.objectives.map(o => `<div>${ic('check')}<span>${o}</span></div>`).join('')}</div>` : ''}
    ${u.summary ? `<p class="sm muted mt">${u.summary}</p>` : ''}
    <div class="row mt2 wrap">${nxt ? `<a class="btn" href="#/read/${nxt.id}">${ic('play')} ${u.sections.some(s => secDone(s.id)) ? 'Continuar' : 'Começar'}: ${esc(nxt.n)} ${esc(nxt.title)}</a>` : `<span class="tag ok">${ic('check')} Todas as lições lidas</span>`}
      ${u.words.length ? `<button class="btn sec" data-act="learnUnit" data-arg="${u.id}">${ic('cards')} Aprender o vocabulário</button>` : ''}</div></div>
  <div class="tabs mt2">${tabs.map(([k, t, n]) => `<button class="${tab === k ? 'on' : ''}" data-act="utab" data-arg="${u.id}|${k}">${t}<span class="n">${n}</span></button>`).join('')}</div><div class="mt">`;
  if (tab === 'lessons') {
    let nextMarked = false;
    h += `<div class="card" style="padding:8px">${u.sections.map(s => { const d = secDone(s.id), nx = !d && !nextMarked; if (nx) nextMarked = true; return `<a class="secrow ${d ? 'done' : ''} ${nx ? 'next' : ''}" href="#/read/${s.id}"><span class="sn">${d ? ic('check') : esc(s.n || '•')}</span><div class="grow"><div class="h3">${esc(s.title)}</div><div class="sm muted">${esc(s.pt)}</div></div>${s.words.length ? `<span class="tag gr">${s.words.length} expressões</span>` : ''}${ic('right')}</a>`; }).join('')}</div>`;
  } else if (tab === 'vocab') {
    const l = u.words.filter(isLearned).length;
    h += `<div class="card"><div class="row wrap"><div class="grow"><div class="h3">${u.words.length} expressões desta unidade</div><div class="sm muted">${l} aprendidas · ${u.words.filter(isMemo).length} decoradas</div></div>
      <button class="btn" data-act="learnUnit" data-arg="${u.id}">${ic('play')} ${l < u.words.length ? 'Aprender novas' : 'Praticar'}</button><button class="btn sec" data-act="flashUnit" data-arg="${u.id}">${ic('cards')} Cartões</button></div>
      <div class="prog mt"><i style="width:${l / u.words.length * 100}%"></i></div><div class="list mt">${u.words.map(id => wRow(id, W(id).ex ? `<div class="xs faint" style="font-family:S;font-style:italic;font-size:13.5px">${esc(W(id).ex)}</div>` : '')).join('')}</div></div>`;
  } else if (tab === 'ex') {
    h += `<div class="grid g2">${u.practice.map(p => { const r = S.ex[p.id]; return `<a class="card hov" href="#/ex/${p.id}"><div class="row"><span class="ib ${r ? '' : ''}" style="${r ? 'background:var(--ok50);color:var(--ok)' : ''}">${ic(p.open ? 'pen' : r ? 'check' : 'pen')}</span><div class="grow"><div class="h3">${esc(p.title)}</div><div class="sm muted">${p.instr ? strip(p.instr).slice(0, 80) : p.items.length + ' itens'}</div></div>${r ? `<span class="tag ok">${r.s}/${r.t}</span>` : p.open ? '<span class="tag vio">livre</span>' : `<span class="tag gr">${p.items.length}</span>`}</div></a>`; }).join('')}</div>`;
  } else if (tab === 'mist') {
    h += `<div class="card"><div class="row"><div class="grow"><div class="h3">Erros que quase toda a gente comete</div><div class="sm muted">Aprende a reconhecê-los e a corrigi-los.</div></div><button class="btn" data-act="mistQuiz" data-arg="${u.id}">${ic('play')} Quiz</button></div>
      <div class="mt">${u.mistakes.map(m => `<div class="box mistake"><div class="mk x"><span class="m">✗</span><span>${esc(m.x)}</span></div><div class="mk v"><span class="m">✓</span><b class="say" data-say="${esc(m.v)}">${esc(m.v)}</b></div>${m.e ? `<p class="sm muted">${esc(m.e)}</p>` : ''}</div>`).join('')}</div></div>`;
  } else if (tab === 'videos') {
    h += `<div class="grid g2">${u.watch.map(l => `<a class="watch" href="${esc(l.uri)}" target="_blank" rel="noopener"><span class="yt">${ic('play')}</span><div class="grow"><div class="h3" style="font-size:14px">${esc(l.text || l.uri)}</div><div class="xs faint">${esc(l.uri.replace(/^https?:\/\/(www\.)?/, '').split('/')[0])}</div></div>${ic('right')}</a>`).join('')}</div>`;
  } else if (tab === 'review') {
    const rv = S.rev[u.id] || {};
    h += `<div class="card"><div class="h3">Revisão da unidade: consegues…</div><p class="sm muted">Marca o que já dominas. Se tiveres dúvidas, volta à lição.</p><div class="list mt">${u.review.map((r, i) => `<label class="wrow" style="cursor:pointer"><button class="sw ${rv[i] ? 'on' : ''}" data-act="rev" data-arg="${u.id}|${i}"></button><span class="grow">${r}</span></label>`).join('')}</div></div>`;
  }
  return [u.title, h + '</div>'];
}
ACT.utab = arg => { const [u, t] = arg.split('|'); history.replaceState(null, '', `#/unit/${u}/${t}`); render(); };
ACT.rev = arg => { const [u, i] = arg.split('|'); (S.rev[u] ||= {})[i] = !(S.rev[u] || {})[i]; save(); render(); };
ACT.learnUnit = uid => { const u = UNIT[uid]; const fresh = u.words.filter(id => !isLearned(id)).slice(0, 8); if (fresh.length) startLesson({ items: buildLearn(fresh), mode: 'learn', words: fresh, title: u.title }); else startLesson({ items: buildReview(shuffle(u.words).slice(0, 12)), mode: 'review', title: u.title }); };
ACT.flashUnit = uid => flashcards(UNIT[uid].words, UNIT[uid].title);
ACT.mistQuiz = uid => {
  const pool = uid ? UNIT[uid].mistakes : C.books.flatMap(b => b.units.flatMap(u => u.mistakes));
  if (!pool.length) return toast('Não há erros comuns aqui.');
  startLesson({ items: shuffle(pool).slice(0, 10).map(m => ({ t: 'mist', m })), mode: 'quiz', title: 'Erros comuns', noRequeue: true });
};

/* ---------- LEITOR ---------- */
function blockHtml(b) {
  if (b.t === 'p') return `<p class="${b.cls || ''} ${b.sans ? 'sans' : ''}">${b.html}</p>`;
  if (b.t === 'li') return `<ul><li class="${b.sans ? 'sans' : ''}">${b.html}</li></ul>`;
  if (b.t === 'h') return `<h4>${strip(b.html)}</h4>`;
  if (b.t === 'table') {
    const hs = b.head.map(strip); const eni = hs.findIndex(h => /^ENGLISH|^EXAMPLE|^PHRASE|^IDIOM|^EXPRESSION|^CHUNK/i.test(h.replace(/\s/g, '')));
    const ptc = hs.findIndex(h => /PORTUGU/i.test(h));
    const sayCol = eni >= 0 ? eni : (ptc > 0 ? 0 : -1);
    const empty = hs.every(h => !h);
    return `<div class="tbl"><div class="scr"><table>${empty ? '' : `<tr>${hs.map(h => `<th>${esc(h)}</th>`).join('')}${sayCol >= 0 ? '<th></th>' : ''}</tr>`}${b.rows.map(r => { const t = sayCol >= 0 ? strip(r[sayCol] || '') : ''; return `<tr class="${t ? 'say' : ''}" ${t ? `data-say="${esc(t)}"` : ''}>${r.map(c => `<td>${c}</td>`).join('')}${sayCol >= 0 ? `<td class="spk">${t ? `<span class="ib sm">${ic('speaker')}</span>` : ''}</td>` : ''}</tr>`; }).join('')}</table></div></div>`;
  }
  if (b.t === 'box') {
    const lab = { mistake: 'Erro comum', pt: 'Nota em português', tip: 'Dica', native: 'Dica de nativo', careful: 'Cuidado', speak: 'Fala', culture: 'Cultura', remember: 'Lembra-te', exam: 'Dica de exame', style: 'Estilo', know: 'Sabias?' }[b.kind] || b.label || 'Nota';
    const icn = { mistake: 'alert', speak: 'mic', tip: 'spark', native: 'spark', careful: 'alert' }[b.kind] || 'book';
    return `<div class="box ${b.kind}"><div class="bl">${ic(icn)}${esc(b.label && b.kind === 'note' ? b.label : lab)}</div>${b.items.map(it => it.mark ? `<div class="mk ${it.mark}"><span class="m">${it.mark === 'x' ? '✗' : '✓'}</span><span ${it.mark === 'v' ? `class="say" data-say="${esc(strip(it.html))}"` : ''}>${it.html}</span></div>` : `<p>${it.p}</p>`).join('')}</div>`;
  }
  return '';
}
function pRead(sid) {
  const s = SEC[sid]; if (!s) return pCourses();
  const u = UNIT[s.unit], b = BOOK[s.book];
  S.last = sid; save();
  const i = s.idx, prev = u.sections[i - 1], next = u.sections[i + 1];
  const nextU = !next && b.units[u.idx + 1];
  const body = s.blocks.map(blockHtml).join('').replace(/<\/ul><ul>/g, '');
  const h = `<div class="reader"><div class="rd-top"><a class="ib" href="#/unit/${u.id}" title="Voltar à unidade">${ic('left')}</a><div class="grow"><div class="xs muted" style="font-weight:700">${esc(b.code)} · UNIDADE ${u.n} · ${esc(u.title.toUpperCase())}</div><div class="prog mt" style="height:6px"><i style="width:${(i + 1) / u.sections.length * 100}%"></i></div></div><span class="xs faint">${i + 1}/${u.sections.length}</span></div>
    <div class="rd-title"><div class="n">${esc(s.n ? 'LIÇÃO ' + s.n : 'INTRODUÇÃO')}</div><h1>${esc(s.title)}</h1>${s.pt ? `<div class="pt">${esc(s.pt)}</div>` : ''}</div>
    <div class="row sm faint mt" style="gap:8px">${ic('speaker')} Toca nos exemplos em inglês para os ouvir.</div>
    <div class="rd mt">${body}</div>
    <div class="rd-end"><div class="grow"><div class="h3">${secDone(sid) ? 'Lição concluída' : 'Terminaste de ler?'}</div><div class="sm muted">${s.words.length ? `Pratica as ${s.words.length} expressões desta lição e marca-a como concluída.` : 'Faz um mini-quiz rápido ou marca a lição como concluída.'}</div></div>
      ${s.words.length || u.mistakes.some(m => m.s === sid) ? `<button class="btn sec" data-act="secQuiz" data-arg="${sid}">${ic('target')} Mini-quiz</button>` : ''}
      <button class="btn" data-act="secDone" data-arg="${sid}">${ic('check')} ${next ? 'Concluir e seguir' : 'Concluir unidade'}</button></div>
    <div class="navrow">${prev ? `<a class="btn sec sm" href="#/read/${prev.id}">${ic('left')}<span>${esc(prev.title)}</span></a>` : '<span></span>'}${next ? `<a class="btn sec sm" href="#/read/${next.id}"><span>${esc(next.title)}</span>${ic('right')}</a>` : u.practice.length ? `<a class="btn sec sm" href="#/unit/${u.id}/ex"><span>Exercícios do livro</span>${ic('right')}</a>` : nextU ? `<a class="btn sec sm" href="#/unit/${nextU.id}"><span>Unidade ${nextU.n}</span>${ic('right')}</a>` : ''}</div></div>`;
  setTimeout(() => {
    $$('.rd i').forEach(el => { if (el.closest('.box.pt') || el.closest('tr.say') || el.closest('[data-say]')) return; const t = el.textContent.trim(); if (t.length > 1 && /[a-z]/i.test(t)) { el.classList.add('say'); const host = el.closest('td, p.ex'); el.onclick = () => say(host ? joinItalics(host) : t); } });
    $$('.rd tr.say').forEach(tr => tr.onclick = () => say(tr.dataset.say));
  }, 0);
  return [s.title, h];
}
function joinItalics(host) { const all = [...host.querySelectorAll('i')].map(x => x.textContent).join(' ').replace(/\s+/g, ' ').trim(); return all.length < 240 ? all : host.textContent.slice(0, 240); }
ACT.secDone = sid => {
  const s = SEC[sid], u = UNIT[s.unit];
  if (!S.sec[sid]) { S.sec[sid] = Date.now(); addXP(10); day().read++; const ns = activity(); if (ns) toast(`${S.streak} dia${S.streak > 1 ? 's' : ''} seguido${S.streak > 1 ? 's' : ''}! 🔥`); }
  save(); sfx.ok();
  const next = u.sections[s.idx + 1];
  location.hash = next ? '#/read/' + next.id : '#/unit/' + u.id + (u.practice.length ? '/ex' : '');
};
ACT.secQuiz = sid => {
  const s = SEC[sid], u = UNIT[s.unit];
  const ws_ = shuffle(s.words).slice(0, 8);
  const items = [...ws_.map(id => ex(id, false)), ...u.mistakes.filter(m => m.s === sid).map(m => ({ t: 'mist', m }))];
  if (ws_.length >= 4) items.push({ t: 'match', ids: ws_.slice(0, 5) });
  startLesson({ items: shuffle(items), mode: 'learn', words: ws_, title: s.title, onDone: () => { if (!S.sec[sid]) { S.sec[sid] = Date.now(); addXP(10); day().read++; activity(); save(); } } });
};

/* ---------- EXERCÍCIOS DO LIVRO ---------- */
let EXS = null;
function pEx(pid) {
  const p = EX[pid]; if (!p) return pCourses();
  const u = UNIT[p.unit], b = BOOK[u.book], r = S.ex[pid];
  const items = p.items.map((it, i) => {
    let q = it.q || '';
    let body = '';
    if (it.k === 'gap') { let g = 0; q = q.replace(/<u class="gap"><\/u>/g, () => { const a = (it.a[g] || '').split(' / ')[0]; return `<input class="gapin" data-i="${i}" data-g="${g++}" style="width:${Math.max(90, Math.min(300, a.length * 10 + 30))}px" autocomplete="off" spellcheck="false">`; }); }
    else if (it.k === 'choice') body = `<div class="chs">${it.opts.map(o => `<button class="ch" data-i="${i}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
    else if (it.k === 'text') body = `<textarea class="ta" data-i="${i}" rows="1" placeholder="Escreve a frase corrigida / reescrita…" spellcheck="false"></textarea>`;
    else body = `<textarea class="ta" data-i="${i}" rows="2" placeholder="Escreve (ou diz em voz alta) a tua resposta…"></textarea>`;
    return `<div class="exq" id="q${i}"><span class="no">${i + 1}</span><div class="grow"><div class="q">${q || '<span class="muted">Tarefa livre</span>'}</div>${body}<div class="res" id="r${i}"></div></div></div>`;
  }).join('');
  const sib = u.practice, k = sib.indexOf(p), nx = sib[k + 1];
  const h = `<a class="row sm muted" style="font-weight:700" href="#/unit/${u.id}/ex">${ic('left')} ${esc(b.code)} · Unidade ${u.n} · ${esc(u.title)}</a>
    <div class="card mt" style="padding:24px"><div class="kick">Exercício ${k + 1} de ${sib.length}${p.open ? ' · tarefa livre' : ''}</div><div class="h1" style="margin-top:4px;font-size:26px">${esc(p.title)}</div>${p.instr ? `<p class="muted mt">${p.instr}</p>` : ''}
    ${r ? `<div class="mt"><span class="tag ok">${ic('check')} Melhor resultado: ${r.s}/${r.t}</span></div>` : ''}
    <div class="mt">${items}</div><div id="exscore"></div>
    <div class="row mt2 wrap">${p.open ? `<button class="btn" data-act="exOpen" data-arg="${pid}">${ic('check')} Marcar como feito</button>` : `<button class="btn lg" data-act="exCheck" data-arg="${pid}">${ic('check')} Verificar respostas</button><button class="btn sec" data-act="exShow" data-arg="${pid}">Ver soluções</button>`}
      <span class="grow"></span>${nx ? `<a class="btn sec" href="#/ex/${nx.id}">Próximo ${ic('right')}</a>` : `<a class="btn sec" href="#/unit/${u.id}">Voltar à unidade</a>`}</div></div>`;
  EXS = { pid, sel: {}, self: {} };
  return [p.title, h, true];
}
function exBind() {
  $$('.ch').forEach(b => b.onclick = () => { const i = b.dataset.i; EXS.sel[i] = b.dataset.o; $$(`.ch[data-i="${i}"]`).forEach(x => x.classList.toggle('sel', x === b)); sfx.tap(); });
  $$('.ta').forEach(t => t.oninput = () => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; });
  $$('.gapin').forEach(inp => inp.onkeydown = e => { if (e.key === 'Enter') { const all = $$('.gapin'); const n = all[all.indexOf(inp) + 1]; if (n) n.focus(); else $('[data-act=exCheck]')?.click(); } });
  $$('.exq .q i').forEach(el => { el.style.cursor = 'pointer'; });
}
function exGrade(pid, reveal) {
  const p = EX[pid]; let ok = 0, tot = 0;
  p.items.forEach((it, i) => {
    const res = $('#r' + i), row = $('#q' + i); if (!res) return;
    if (it.k === 'open') return;
    tot++;
    let good = false, typo = false, sol = '';
    if (it.k === 'gap') {
      const ins = $$(`.gapin[data-i="${i}"]`); good = true;
      ins.forEach((inp, g) => { const j = judge(inp.value, it.a[g] || ''); const k = j !== 'no'; if (j === 'typo') typo = true; inp.classList.toggle('ok', k); inp.classList.toggle('bad', !k); if (!k) good = false; if (reveal && !k) inp.value = (it.a[g] || '').split(' / ')[0]; });
      sol = it.a.join(' … ');
    } else if (it.k === 'choice') {
      const s = EXS.sel[i]; good = s === it.a; sol = it.a;
      $$(`.ch[data-i="${i}"]`).forEach(b => { b.classList.remove('ok', 'bad'); if (b.dataset.o === it.a && (good || reveal)) b.classList.add('ok'); else if (b.dataset.o === s && !good) b.classList.add('bad'); });
    } else {
      const t = $(`.ta[data-i="${i}"]`); const j = judge(t.value, it.a); good = j !== 'no'; typo = j === 'typo'; sol = it.a;
      if (EXS.self[i]) good = true;
    }
    if (good) ok++;
    row.classList.toggle('ok', good); row.classList.toggle('bad', !good);
    res.innerHTML = good ? (typo || it.k === 'text' ? `<div class="ans">${ic('check')} ${typo ? 'Quase perfeito — resposta do livro: ' : 'Resposta do livro: '}${esc(sol)} ${sayIb(sol)}</div>` : '')
      : `<div class="ans wr">Resposta do livro: <b>${esc(sol)}</b> ${it.k === 'text' ? `<span class="self" data-act="exSelf" data-arg="${pid}|${i}">A minha resposta também está certa</span>` : ''}</div>`;
  });
  bindIn($('.page'));
  return { ok, tot };
}
ACT.exCheck = pid => {
  const { ok, tot } = exGrade(pid, false);
  const prev = S.ex[pid]; const first = !prev;
  if (!prev || ok > prev.s) S.ex[pid] = { s: ok, t: tot, at: Date.now() };
  if (first) { addXP(ok * 2 + 5); day().ex++; activity(); }
  day().ok += ok; day().bad += tot - ok; save();
  (ok === tot ? sfx.done : ok >= tot / 2 ? sfx.ok : sfx.bad)();
  $('#exscore').innerHTML = `<div class="score mt2">${ring(tot ? ok / tot : 1, 64, 7, ok === tot ? 'var(--ok)' : 'var(--p)')}<div class="grow"><div class="h2">${ok === tot ? 'Perfeito!' : ok >= tot * .7 ? 'Muito bem!' : 'Continua a praticar'}</div><div class="muted">${ok} de ${tot} certas${first ? ` · +${ok * 2 + 5} XP` : ''}. As respostas certas estão por baixo de cada frase.</div></div></div>`;
  $('#exscore').scrollIntoView({ behavior: 'smooth', block: 'center' });
};
ACT.exShow = pid => { exGrade(pid, true); };
ACT.exSelf = arg => { const [pid, i] = arg.split('|'); EXS.self[i] = true; ACT.exCheck(pid); };
ACT.exOpen = pid => { if (!S.ex[pid]) { S.ex[pid] = { s: 1, t: 1, at: Date.now() }; addXP(8); activity(); } save(); toast('Tarefa marcada como feita.'); render(); };

/* ---------- VIDA REAL ---------- */
function pReal(id) {
  if (id) {
    const r = REAL.find(x => x.id === id); if (!r) return pReal();
    return [r.title, `<div class="chat"><a class="row sm muted" style="font-weight:700" href="#/real">${ic('left')} Vida Real</a>
      <div class="art mt">${SCENE[r.scene] || ''}<div class="who"><span class="av">${AVATAR[r.id] || ''}</span>${esc(r.them)}<span class="tag">${esc(r.level)}</span></div></div>
      <div class="row mt2 wrap"><div class="grow" style="min-width:240px"><div class="h2">${esc(r.title)} <span class="muted" style="font-weight:600;font-size:15px">· ${esc(r.en)}</span></div><div class="sm muted mt">${esc(r.intro)}</div></div>
      <button class="btn sec sm" data-act="rlTr">${ic('translate')} ${S.settings.tr ? 'Esconder' : 'Mostrar'} tradução</button><button class="btn sec sm" data-act="rlRestart" data-arg="${r.id}">${ic('refresh')} Recomeçar</button></div>
      <div class="msgs" id="msgs"></div><div id="choices"></div></div>`, true];
  }
  const lv = ['B1', 'B2', 'B2+', 'C1', 'C2'];
  return ['Vida Real', `<div class="h1">Vida Real</div><p class="muted mt">Conversas do dia a dia, com as expressões dos teus manuais. Ouves a outra pessoa, escolhes a resposta mais natural e podes dizê-la em voz alta. Quando erras, explico porquê.</p>
    <div class="grid g3 mt2">${[...REAL].sort((a, b) => lv.indexOf(a.level) - lv.indexOf(b.level)).map(r => { const d = S.real[r.id]; return `<a class="card hov scn" href="#/real/${r.id}"><div class="art">${SCENE[r.scene] || ''}</div><div class="body"><div class="row"><span class="av" style="width:34px;height:34px">${AVATAR[r.id] || ''}</span><div class="grow"><div class="h3">${esc(r.title)}</div><div class="xs muted">${esc(r.en)}</div></div><span class="tag">${r.level}</span></div>
      <div class="row mt xs faint">${ic('chat')} ${r.lines.filter(l => l.who === 'you').length} respostas · ${r.chunks.length} expressões ${d ? `<span class="tag ok" style="margin-left:auto">${ic('check')} ${d.score}%</span>` : ''}</div></div></a>`; }).join('')}</div>`];
}
function rlStart(id) {
  const r = REAL.find(x => x.id === id); if (!r) return;
  RL = { r, i: 0, first: 0, choices: 0, wrongNow: false };
  rlStep();
}
ACT.rlRestart = id => { $('#msgs').innerHTML = ''; $('#choices').innerHTML = ''; rlStart(id); window.scrollTo({ top: 0, behavior: 'smooth' }); };
ACT.rlTr = () => { S.settings.tr = !S.settings.tr; save(); $$('.bub .tr').forEach(t => t.style.display = S.settings.tr ? '' : 'none'); $('[data-act=rlTr]').innerHTML = `${ic('translate')} ${S.settings.tr ? 'Esconder' : 'Mostrar'} tradução`; };
function bubble(me, en, pt, g) {
  const r = RL.r;
  const el = document.createElement('div'); el.className = 'msg' + (me ? ' me' : '');
  el.innerHTML = `<span class="av">${me ? AVATAR.me : AVATAR[r.id]}</span><div class="bub"><div>${esc(en)}</div>${pt ? `<div class="tr" style="${S.settings.tr ? '' : 'display:none'}">${esc(pt)}</div>` : ''}
    <div class="act"><button data-say="${esc(en)}" data-g="${g}">${ic('speaker')}</button><button data-say="${esc(en)}" data-slow="1" data-g="${g}">lento</button>${me && SRec ? `<button class="mic-b">${ic('mic')} dizer</button>` : ''}</div></div>`;
  $('#msgs').appendChild(el); bindIn(el);
  const mb = $('.mic-b', el);
  if (mb) mb.onclick = async () => { mb.textContent = 'a ouvir…'; try { const a = await listenOnce(); const p = a.length ? Math.round(Math.max(...a.map(x => sim(x, en))) * 100) : 0; mb.innerHTML = a.length ? `${p >= 75 ? '✓' : '↻'} ${p}%` : 'não ouvi'; (p >= 75 ? sfx.ok : sfx.bad)(); } catch (e) { mb.textContent = 'microfone indisponível'; toast(micError(e)); } };
  el.scrollIntoView({ behavior: 'smooth', block: 'end' });
  return el;
}
function rlStep() {
  if (!RL || route()[0] !== 'real') return;
  const r = RL.r, L = r.lines[RL.i], box = $('#choices');
  if (!L) return rlEnd();
  if (L.who === 'them') {
    const t = document.createElement('div'); t.className = 'msg'; t.innerHTML = `<span class="av">${AVATAR[r.id]}</span><div class="bub typing"><i></i><i></i><i></i></div>`;
    $('#msgs').appendChild(t); t.scrollIntoView({ behavior: 'smooth', block: 'end' });
    setTimeout(() => {
      if (!RL || RL.r !== r) return; t.remove(); bubble(false, L.en, L.pt, r.them_g);
      let fired = false; const adv = () => { if (fired || !RL || RL.r !== r) return; fired = true; RL.i++; setTimeout(rlStep, 250); };
      if (S.settings.auto && (CAP || ('speechSynthesis' in window && VOICES.length))) { say(L.en, false, r.them_g, adv); setTimeout(adv, Math.max(4000, L.en.length * 95)); } else setTimeout(adv, 700);
    }, 650 + Math.min(1200, L.en.length * 12));
    return;
  }
  RL.choices++; RL.wrongNow = false;
  const opts = shuffle(L.opts);
  box.innerHTML = `<div class="choices"><div class="kick">${ic('chat')} A tua resposta: escolhe a mais natural</div>${opts.map((o, k) => `<button class="choice" data-k="${k}"><span class="k">${k + 1}</span><span class="grow">${esc(o.en)}</span></button><div class="why" id="why${k}"></div>`).join('')}</div>`;
  $$('.choice', box).forEach(b => b.onclick = () => {
    const o = opts[+b.dataset.k];
    if (!o.ok) { b.classList.add('bad'); sfx.bad(); RL.wrongNow = true; $('#why' + b.dataset.k).textContent = o.why || ''; return; }
    sfx.ok(); if (!RL.wrongNow) RL.first++;
    box.innerHTML = ''; bubble(true, o.en, o.pt, 'm');
    RL.i++;
    let fired = false; const adv = () => { if (fired) return; fired = true; setTimeout(rlStep, 300); };
    if (S.settings.auto && (CAP || VOICES.length)) { say(o.en, false, 'm', adv); setTimeout(adv, Math.max(3500, o.en.length * 90)); } else setTimeout(adv, 500);
  });
  rlKeys = n => { const b = $$('.choice', box)[n]; if (b) b.click(); };
  box.scrollIntoView({ behavior: 'smooth', block: 'end' });
}
let rlKeys = null;
function rlEnd() {
  const r = RL.r, score = Math.round(RL.first / Math.max(1, RL.choices) * 100);
  const first = !S.real[r.id];
  S.real[r.id] = { score: Math.max(score, (S.real[r.id] || {}).score || 0), at: Date.now() };
  if (first) { addXP(15 + RL.first * 2); day().real++; activity(); }
  save(); sfx.done();
  const ids = r.chunks.map((_, i) => `rl-${r.id}-${i}`);
  $('#choices').innerHTML = `<div class="card fade" style="margin-bottom:40px"><div class="row">${ring(score / 100, 70, 7, score >= 80 ? 'var(--ok)' : 'var(--p)')}<div class="grow"><div class="h2">Conversa concluída!</div><div class="muted">${RL.first} de ${RL.choices} respostas certas à primeira${first ? ` · +${15 + RL.first * 2} XP` : ''}</div></div></div>
    <div class="kick mt2">Expressões desta conversa</div><div class="list mt">${ids.map(id => wRow(id)).join('')}</div>
    <div class="row mt2 wrap"><button class="btn" data-act="rlLearn" data-arg="${r.id}">${ic('plus')} Juntar à minha revisão</button><button class="btn sec" data-act="rlRestart" data-arg="${r.id}">${ic('refresh')} Repetir</button>
    ${(() => { const nx = REAL[(REAL.indexOf(r) + 1) % REAL.length]; return `<a class="btn sec" href="#/real/${nx.id}">Próxima: ${esc(nx.title)} ${ic('right')}</a>`; })()}</div></div>`;
  bindIn($('#choices')); $('#choices').scrollIntoView({ behavior: 'smooth', block: 'end' });
  RL = null;
}
ACT.rlLearn = id => { const r = REAL.find(x => x.id === id); const ids = r.chunks.map((_, i) => `rl-${r.id}-${i}`); startLesson({ items: buildLearn(ids, false), mode: 'learn', words: ids, title: r.title }); };

/* ---------- VOCABULÁRIO ---------- */
function pVocab(tab = 'daily') {
  const ids = dailySet(), due = dueIds(), dd = day();
  const learned = Object.keys(S.words).filter(id => WORDS[id] && S.words[id].s >= 1);
  const tabs = [['daily', 'Palavras do dia'], ['review', 'Revisão'], ['books', 'Por curso'], ['idioms', 'Idioms']];
  let h = `<div class="h1">Vocabulário</div><p class="muted mt">As expressões dos teus manuais, com repetição espaçada: o que erras volta mais cedo, o que sabes aparece cada vez menos.</p>
    <div class="grid g4 mt2"><div class="card"><div class="xs faint">APRENDIDAS</div><div class="h1">${learned.length}</div></div><div class="card"><div class="xs faint">DECORADAS</div><div class="h1">${learned.filter(isMemo).length}</div></div><div class="card"><div class="xs faint">PARA REVER</div><div class="h1">${due.length}</div></div><div class="card"><div class="xs faint">HOJE</div><div class="h1">${dd.learned}<span class="muted" style="font-size:16px"> / ${S.settings.goal}</span></div></div></div>
    <div class="tabs mt2">${tabs.map(([k, t]) => `<button class="${tab === k ? 'on' : ''}" onclick="location.hash='#/vocab/${k}'">${t}</button>`).join('')}<a href="#/pics" style="padding:9px 14px;font-weight:700;font-size:13.5px;color:var(--ink2)">Imagens</a></div><div class="mt">`;
  if (tab === 'daily') {
    const l = ids.filter(isLearned).length;
    h += `<div class="card"><div class="row wrap"><div class="grow"><div class="h3">Palavras obrigatórias de hoje</div><div class="sm muted">${l} de ${ids.length} aprendidas · tiradas dos manuais, pela ordem do curso</div></div>
      <button class="btn" data-act="learnDaily">${ic('play')} ${l >= ids.length ? 'Praticar outra vez' : 'Aprender agora'}</button>${l >= ids.length ? `<button class="btn sec" data-act="moreDaily">${ic('plus')} Mais 5</button>` : ''}</div>
      <div class="prog mt"><i style="width:${ids.length ? l / ids.length * 100 : 0}%"></i></div><div class="list mt">${ids.map(id => wRow(id, `<div class="xs faint">${esc(bookOf(id))}</div>`)).join('')}</div></div>`;
  } else if (tab === 'review') {
    h += `<div class="card"><div class="row wrap"><div class="grow"><div class="h3">${due.length ? due.length + ' palavras prontas para rever' : 'Nada para rever agora'}</div><div class="sm muted">Revê antes que as esqueças.</div></div>
      ${due.length ? `<button class="btn" data-act="review">${ic('play')} Rever agora</button>` : ''}<button class="btn sec" data-act="hard" ${learned.length ? '' : 'disabled'}>${ic('target')} Treinar os meus erros</button><button class="btn sec" data-act="free" ${learned.length >= 4 ? '' : 'disabled'}>${ic('refresh')} Treino livre</button></div>
      <div class="list mt">${due.slice(0, 40).map(id => wRow(id, `<div class="xs faint">${esc(bookOf(id))}</div>`)).join('') || '<div class="empty">Quando aprenderes palavras, elas aparecem aqui no dia certo para rever.</div>'}</div></div>`;
  } else if (tab === 'books') {
    h += C.books.map(b => `<div class="card mt"><div class="row"><div class="grow"><div class="h3">${esc(b.code)} · ${esc(b.name)}</div></div></div><div class="grid g3 mt">${b.units.filter(u => u.words.length).map(u => { const l = u.words.filter(isLearned).length; return `<a class="card hov" style="padding:14px" href="#/unit/${u.id}/vocab"><div class="h3" style="font-size:14px">${u.n}. ${esc(u.title)}</div><div class="xs muted">${l}/${u.words.length} aprendidas</div><div class="prog mt" style="height:6px"><i style="width:${l / u.words.length * 100}%"></i></div></a>`; }).join('')}</div></div>`).join('');
  } else if (tab === 'idioms') {
    const l = C.idioms.filter(isLearned).length;
    h += `<div class="card"><div class="row wrap"><div class="grow"><div class="h3">Banco de idioms (Mastering English, Apêndice A)</div><div class="sm muted">${l} de ${C.idioms.length} aprendidos</div></div><button class="btn" data-act="learnIdioms">${ic('play')} Aprender 8</button><button class="btn sec" data-act="flashIdioms">${ic('cards')} Cartões</button></div>
      <div class="list mt">${C.idioms.map(id => wRow(id, `<div class="dict-def">${esc(W(id).d)}</div>`)).join('')}</div></div>`;
  }
  return ['Vocabulário', h + '</div>'];
}
ACT.learnDaily = () => { const ids = dailySet(); const fresh = ids.filter(id => !isLearned(id)); startLesson({ items: buildLearn(fresh.length ? fresh : ids), mode: 'learn', words: fresh.length ? fresh : ids, title: 'Palavras do dia' }); };
ACT.moreDaily = () => { const more = DAILY_POOL.filter(id => !isLearned(id) && !S.daily.ids.includes(id)).slice(0, 5); if (!more.length) return toast('Já aprendeste tudo!'); S.daily.ids.push(...more); save(); startLesson({ items: buildLearn(more), mode: 'learn', words: more, title: 'Mais palavras' }); };
ACT.review = () => { const ids = dueIds().slice(0, 15); startLesson({ items: buildReview(ids), mode: 'review', title: 'Revisão' }); };
ACT.hard = () => { const ids = Object.keys(S.words).filter(id => WORDS[id] && (S.words[id].bad || 0) > 0).sort((a, b) => S.words[b].bad - S.words[a].bad).slice(0, 12); if (ids.length) startLesson({ items: buildReview(ids), mode: 'review', title: 'Os meus erros' }); else toast('Ainda não tens erros registados.'); };
ACT.free = () => { const ids = shuffle(Object.keys(S.words).filter(id => WORDS[id] && S.words[id].s >= 1)).slice(0, 15); if (ids.length >= 4) startLesson({ items: buildReview(ids), mode: 'review', title: 'Treino livre' }); };
ACT.learnIdioms = () => { const f = C.idioms.filter(id => !isLearned(id)).slice(0, 8); startLesson({ items: buildLearn(f.length ? f : shuffle(C.idioms).slice(0, 8)), mode: 'learn', words: f, title: 'Idioms' }); };
ACT.flashIdioms = () => flashcards(C.idioms, 'Idioms');
ACT.word = id => {
  const w = W(id); if (!w) return;
  const m = modal(`<div class="flash" style="box-shadow:none;border:0;padding:6px">${w.img ? `<div class="im">${IMG[w.img] || ''}</div>` : ''}<div class="w">${esc(w.w)}</div>${w.ipa ? `<div class="faint">/${esc(w.ipa)}/</div>` : ''}
    <div class="row">${sayBtn(w.w)}${sayBtn(w.w, '', true)}</div><div class="pt">${esc(w.pt)}</div>${w.d ? `<div class="dict-def">${esc(w.d)}</div>` : ''}
    ${w.ex ? `<div class="ex row"><span class="grow">${esc(w.ex)}${w.expt ? `<div class="xs muted" style="font-family:J">${esc(w.expt)}</div>` : ''}</span>${sayBtn(w.ex, 'slow')}</div>` : ''}
    <div class="xs faint">${esc(bookOf(id))} · ${isMemo(id) ? 'decorada' : isLearned(id) ? 'a aprender' : 'nova'}</div>
    ${SRec ? `<button class="mic" data-act="practice" data-arg="${id}" style="width:76px;height:76px">${ic('mic')}</button><div class="heard" id="heard">Treina a pronúncia: toca e diz a expressão.</div>` : ''}</div>
    <div class="row mt">${UNIT[w.u] ? `<a class="btn sec grow" href="#/read/${w.s}" data-close>Ver na lição</a>` : ''}<button class="btn grow" data-close>Fechar</button></div>`);
  if (S.settings.auto) say(w.w);
};
ACT.practice = async (id, b) => {
  const w = W(id), out = $('#heard'); b.classList.add('rec'); out.textContent = 'A ouvir…';
  try { const a = await listenOnce(); b.classList.remove('rec'); if (!a.length) { out.textContent = 'Não ouvi nada. Tenta outra vez.'; return; } const p = Math.round(Math.max(...a.map(x => sim(x, speakText(w.w)))) * 100); out.innerHTML = `Ouvi: “${esc(a[0])}” · <b style="color:${p >= 75 ? 'var(--ok)' : 'var(--bad)'}">${p}%</b>`; (p >= 75 ? sfx.ok : sfx.bad)(); }
  catch (e) { b.classList.remove('rec'); out.textContent = micError(e); }
};
function pPics(id) {
  if (id) {
    const t = PICS.themes.find(t => t.id === id); if (!t) return pPics();
    const l = t.words.filter(isLearned).length;
    return [t.title, `<a class="row sm muted" style="font-weight:700" href="#/pics">${ic('left')} Imagens</a><div class="row mt"><div class="h1 grow">${esc(t.title)}</div><button class="btn" data-act="picLearn" data-arg="${t.id}">${ic('play')} Aprender</button><button class="btn sec" data-act="picQuiz" data-arg="${t.id}">${ic('quiz')} Quiz de imagens</button></div><p class="muted">${esc(t.en)} · ${l}/${t.words.length} aprendidas</p>
      <div class="pics mt2">${t.words.map(w => `<div class="pic" data-act="word" data-arg="${w}">${IMG[W(w).img] || ''}<b>${esc(W(w).w)}</b><span>${esc(W(w).pt)}</span></div>`).join('')}</div>`];
  }
  return ['Imagens', `<div class="h1">Vocabulário com imagens</div><p class="muted mt">Para o vocabulário concreto do dia a dia: vês, ouves e decoras.</p><div class="pics mt2" style="grid-template-columns:repeat(auto-fill,minmax(170px,1fr))">${PICS.themes.map(t => { const l = t.words.filter(isLearned).length; return `<a class="pic" href="#/pics/${t.id}">${IMG[t.icon] || ''}<b>${esc(t.title)}</b><span>${l}/${t.words.length}</span></a>`; }).join('')}</div>`];
}
ACT.picLearn = tid => { const t = PICS.themes.find(t => t.id === tid); const f = t.words.filter(id => !isLearned(id)).slice(0, 8); startLesson({ items: buildLearn(f.length ? f : shuffle(t.words).slice(0, 8)), mode: 'learn', words: f, title: t.title }); };
ACT.picQuiz = tid => { const t = PICS.themes.find(t => t.id === tid); startLesson({ items: shuffle(t.words).slice(0, 10).map(id => ({ t: pick(['imgpick', 'imgname', 'imgname', 'listen']), id })), mode: 'quiz', title: 'Quiz · ' + t.title, noRequeue: true }); };
function flashcards(ids, title) {
  ids = shuffle(ids); let i = 0, flip = false;
  const m = modal('<div id="fc"></div>');
  const draw = () => {
    const w = W(ids[i]);
    $('#fc', m).innerHTML = `<div class="row"><div class="kick grow">${esc(title)} · cartão ${i + 1} de ${ids.length}</div><button class="ib" data-close>${ic('x')}</button></div>
      <div class="flash mt" style="min-height:240px;justify-content:center;cursor:pointer" id="fcc"><div class="w">${esc(w.w)}</div>${flip ? `<div class="pt">${esc(w.pt)}</div>${w.ex ? `<div class="ex">${esc(w.ex)}</div>` : ''}` : '<div class="faint sm">toca para ver o significado</div>'}</div>
      <div class="row mt"><button class="btn sec" id="fp">${ic('left')}</button>${sayBtn(w.w)}<span class="grow"></span><button class="btn" id="fn">Seguinte ${ic('right')}</button></div>`;
    bindIn(m); $('#fcc', m).onclick = () => { flip = !flip; draw(); };
    $('#fn', m).onclick = () => { i = (i + 1) % ids.length; flip = false; draw(); if (S.settings.auto) say(W(ids[i]).w); };
    $('#fp', m).onclick = () => { i = (i - 1 + ids.length) % ids.length; flip = false; draw(); };
  };
  draw(); if (S.settings.auto) say(W(ids[0]).w);
}

/* ---------- PRÁTICA ---------- */
const QZ = { src: 'learned', n: 15, timer: 0 };
function pPractice() {
  const seg = (k, opts) => `<div class="seg">${opts.map(([v, t]) => `<button class="${String(QZ[k]) === String(v) ? 'on' : ''}" data-act="qz" data-arg="${k}|${v}">${t}</button>`).join('')}</div>`;
  const nMist = C.books.reduce((a, b) => a + b.units.reduce((x, u) => x + u.mistakes.length, 0), 0);
  const nEx = Object.keys(EX).length, doneEx = Object.keys(S.ex).length;
  return ['Prática', `<div class="h1">Prática</div><p class="muted mt">Treina à tua maneira: desafios rápidos, erros comuns e todos os exercícios dos livros.</p>
    <div class="grid g3 mt2">
      <button class="card hov" style="text-align:left" data-act="challenge"><div class="mini"><span class="ic">${ic('bolt')}</span><div><div class="h3">Desafio rápido</div><div class="sm muted">10 perguntas variadas do que já aprendeste</div></div></div></button>
      <button class="card hov" style="text-align:left" data-act="mistQuiz" data-arg=""><div class="mini"><span class="ic or">${ic('alert')}</span><div><div class="h3">Erros comuns</div><div class="sm muted">${nMist} erros clássicos dos manuais</div></div></div></button>
      <button class="card hov" style="text-align:left" data-act="randEx"><div class="mini"><span class="ic gr">${ic('pen')}</span><div><div class="h3">Exercício do livro</div><div class="sm muted">${doneEx} de ${nEx} feitos · abre um ao calhas</div></div></div></button>
      <a class="card hov" href="#/drill/dictation"><div class="mini"><span class="ic">${ic('pen')}</span><div><div class="h3">Ditado</div><div class="sm muted">Ouve uma frase e escreve-a: treina o ouvido</div></div></div></a>
      <a class="card hov" href="#/drill/shadow"><div class="mini"><span class="ic vi">${ic('mic')}</span><div><div class="h3">Shadowing</div><div class="sm muted">Ouve e repete com o mesmo ritmo e entoação</div></div></div></a>
      <a class="card hov" href="#/speak"><div class="mini"><span class="ic gr">${ic('chat')}</span><div><div class="h3">Fala livre</div><div class="sm muted">Responde a perguntas reais em voz alta</div></div></div></a></div>
    <div class="card mt2"><div class="h2">Quiz personalizado</div>
      <div class="set"><b>Conteúdo</b>${seg('src', [['learned', 'O que aprendi'], ['b1', 'B1–B2'], ['b2', 'B2+'], ['c1', 'C1–C2'], ['idioms', 'Idioms'], ['real', 'Vida Real']])}</div>
      <div class="set"><b>Perguntas</b>${seg('n', [[10, '10'], [15, '15'], [25, '25']])}</div>
      <div class="set"><b>Tempo por pergunta</b>${seg('timer', [[0, 'Sem limite'], [20, '20 s'], [10, '10 s']])}</div>
      <button class="btn lg mt" data-act="quizGo">${ic('play')} Começar quiz</button></div>
    <div class="card mt2"><div class="h2">Todos os exercícios dos livros</div><div class="grid g3 mt">${C.books.map(b => { const ps = b.units.flatMap(u => u.practice), d = ps.filter(p => S.ex[p.id]).length; return `<a class="card hov" href="#/course/${b.id}" style="padding:16px"><div class="h3">${esc(b.code)} · ${esc(b.name)}</div><div class="sm muted">${d} de ${ps.length} feitos</div><div class="prog mt"><i style="width:${d / ps.length * 100}%"></i></div></a>`; }).join('')}</div></div>`];
}
ACT.qz = arg => { const [k, v] = arg.split('|'); QZ[k] = isNaN(+v) ? v : +v; render(); };
ACT.challenge = () => { const pool = Object.keys(S.words).filter(id => WORDS[id] && S.words[id].s >= 1); if (pool.length < 4) return toast('Aprende pelo menos 4 palavras primeiro.'); const ids = shuffle(pool).slice(0, 10); startLesson({ items: ids.map(id => ex(id, Math.random() < .5)), mode: 'review', title: 'Desafio rápido', noRequeue: true }); };
ACT.randEx = () => { const left = Object.keys(EX).filter(id => !S.ex[id] && !EX[id].open); location.hash = '#/ex/' + pick(left.length ? left : Object.keys(EX)); };
ACT.quizGo = () => {
  let pool = QZ.src === 'learned' ? Object.keys(S.words).filter(id => WORDS[id] && S.words[id].s >= 1) : QZ.src === 'idioms' ? C.idioms : QZ.src === 'real' ? Object.keys(WORDS).filter(k => k.startsWith('rl-')) : BOOK[QZ.src].units.flatMap(u => u.words);
  if (pool.length < 4) return toast('Aprende pelo menos 4 palavras primeiro, ou escolhe outro conteúdo.');
  const items = shuffle(pool).slice(0, QZ.n).map(id => ex(id, Math.random() < .5));
  if (QZ.src.length === 2) { const ms = BOOK[QZ.src].units.flatMap(u => u.mistakes); shuffle(ms).slice(0, Math.round(QZ.n / 5)).forEach(m => items.splice(Math.random() * items.length | 0, 0, { t: 'mist', m })); }
  startLesson({ items, mode: 'quiz', title: 'Quiz', noRequeue: true, timer: QZ.timer });
};

/* ---------- DICIONÁRIO ---------- */
const DF = { q: '', f: 'all' };
function pDict() {
  const fl = [['all', 'Tudo'], ['b1', 'B1–B2'], ['b2', 'B2+'], ['c1', 'C1–C2'], ['idiom', 'Idioms'], ['pic', 'Imagens'], ['real', 'Vida Real'], ['learn', 'Aprendidas'], ['memo', 'Decoradas']];
  return ['Dicionário', `<div class="h1">Dicionário</div><p class="muted mt">${Object.keys(WORDS).length} expressões dos teus manuais, com tradução, exemplos e pronúncia.</p>
    <div class="search mt2">${ic('search')}<input id="dq" placeholder="Procura em inglês ou português…" value="${esc(DF.q)}" autocomplete="off"></div>
    <div class="filters mt">${fl.map(([k, t]) => `<button class="${DF.f === k ? 'on' : ''}" data-act="df" data-arg="${k}">${t}</button>`).join('')}</div><div class="card mt" id="dres"></div>`];
}
function dictResults() {
  const q = norm(DF.q), f = DF.f, el = $('#dres'); if (!el) return;
  let ids = Object.keys(WORDS).filter(id => {
    const w = W(id);
    if (['b1', 'b2', 'c1'].includes(f) && !(UNIT[w.u] && UNIT[w.u].book === f)) return false;
    if (f === 'idiom' && w.u !== 'idiom') return false; if (f === 'pic' && !id.startsWith('pic-')) return false; if (f === 'real' && w.u !== 'real') return false;
    if (f === 'learn' && !isLearned(id)) return false; if (f === 'memo' && !isMemo(id)) return false;
    return !q || norm(w.w).includes(q) || norm(w.pt).includes(q);
  });
  if (q) ids.sort((a, b) => (norm(W(a).w).startsWith(q) ? 0 : 1) - (norm(W(b).w).startsWith(q) ? 0 : 1) || W(a).w.length - W(b).w.length);
  const n = ids.length; ids = ids.slice(0, 120);
  el.innerHTML = `<div class="xs faint">${n} resultado${n === 1 ? '' : 's'}${n > 120 ? ' · a mostrar 120' : ''}</div><div class="list mt">${ids.map(id => wRow(id, `<div class="xs faint">${esc(bookOf(id))}</div>`)).join('') || '<div class="empty">Nada encontrado.</div>'}</div>`;
  bindIn(el);
}
ACT.df = k => { DF.f = k; render(); };
document.addEventListener('input', e => { if (e.target.id === 'dq') { DF.q = e.target.value; dictResults(); } });

/* ---------- REFERÊNCIA ---------- */
function pRef(tab = 'irr') {
  const tabs = [['irr', 'Verbos irregulares'], ['quick', 'Referência rápida'], ['idioms', 'Banco de idioms']];
  let h = `<div class="h1">Referência</div><div class="tabs mt2">${tabs.map(([k, t]) => `<button class="${tab === k ? 'on' : ''}" onclick="location.hash='#/ref/${k}'">${t}</button>`).join('')}</div><div class="rd mt">`;
  if (tab === 'irr') h += C.irregular.map(t => blockHtml({ t: 'table', head: t.head, rows: t.rows })).join('');
  else if (tab === 'quick') h += C.quickref.map(b => b.t === 'p' ? (b.b && b.size > 9.2 ? `<h4>${strip(b.html)}</h4>` : `<p class="sans">${b.html}</p>`) : blockHtml(b)).join('');
  else h += `<div class="tbl"><div class="scr"><table><tr><th>Idiom</th><th>Meaning</th><th>Português</th><th></th></tr>${C.idioms.map(id => { const w = W(id); return `<tr class="say" data-say="${esc(w.w)}"><td><b>${esc(w.w)}</b></td><td><i>${esc(w.d)}</i></td><td>${esc(w.pt)}</td><td class="spk"><span class="ib sm">${ic('speaker')}</span></td></tr>`; }).join('')}</table></div></div>`;
  setTimeout(() => $$('.rd tr.say').forEach(tr => tr.onclick = () => say(tr.dataset.say)), 0);
  return ['Referência', h + '</div>'];
}

/* ---------- PROGRESSO ---------- */
function pStats() {
  const vals = Object.entries(S.words).filter(([id]) => WORDS[id]);
  const learned = vals.filter(([, w]) => w.s >= 1).length, memo = vals.filter(([, w]) => w.s >= 4).length;
  const ok = Object.values(S.days).reduce((a, d) => a + (d.ok || 0), 0), bad = Object.values(S.days).reduce((a, d) => a + (d.bad || 0), 0);
  const days = [...Array(14)].map((_, i) => ymd(new Date(Date.now() - (13 - i) * DAY)));
  const mx = Math.max(20, ...days.map(d => (S.days[d] || {}).xp || 0));
  const k = (icn, cls, v, t) => `<div class="card"><div class="mini"><span class="ic ${cls}">${ic(icn)}</span><div><div class="h1" style="font-size:24px">${v}</div><div class="xs muted">${t}</div></div></div></div>`;
  return ['Progresso', `<div class="h1">O teu progresso</div>
    <div class="grid g4 mt2">${k('flame', 'or', S.streak, `dias seguidos · recorde ${S.best}`)}${k('bolt', '', S.xp, 'pontos (XP)')}${k('book', '', Object.keys(S.sec).length + '/' + SECLIST.length, 'lições lidas')}${k('pen', 'gr', Object.keys(S.ex).length + '/' + Object.keys(EX).length, 'exercícios feitos')}
    ${k('cards', '', learned, 'expressões aprendidas')}${k('check', 'gr', memo, 'expressões decoradas')}${k('target', '', (ok + bad ? Math.round(ok / (ok + bad) * 100) : 0) + '%', 'respostas certas')}${k('chat', 'vi', Object.keys(S.real).length + '/' + REAL.length, 'conversas da Vida Real')}</div>
    <div class="card mt2"><div class="h3">Pontos nos últimos 14 dias</div><div class="week mt" style="height:150px">${days.map((d, i) => { const v = (S.days[d] || {}).xp || 0; return `<div class="${i === 13 ? 'td' : ''}"><span class="xs faint">${v || ''}</span><i style="height:${Math.max(4, v / mx * 100)}%"></i><small>${new Date(d + 'T12:00').getDate()}</small></div>`; }).join('')}</div></div>
    <div class="card mt2"><div class="h3">Progresso por curso</div>${C.books.map(b => `<div class="mt2"><div class="row sm"><b class="grow">${esc(b.code)} · ${esc(b.name)}</b><span class="muted">${Math.round(bookProg(b) * 100)}%</span></div><div class="prog mt"><i style="width:${bookProg(b) * 100}%"></i></div>
      <div class="row wrap mt" style="gap:4px">${b.units.map(u => `<a href="#/unit/${u.id}" title="${u.n}. ${esc(u.title)}" style="width:22px;height:22px;border-radius:6px;display:grid;place-items:center;font-size:10px;font-weight:800;background:${unitProg(u) >= 1 ? 'var(--ok)' : unitProg(u) > 0 ? 'var(--p200)' : 'var(--line2)'};color:${unitProg(u) >= 1 ? '#fff' : 'var(--ink2)'}">${u.n}</a>`).join('')}</div></div>`).join('')}</div>
    <p class="sm faint mt">Uma expressão fica <b>decorada</b> depois de várias revisões certas espaçadas no tempo (cerca de uma semana depois de a aprenderes).</p>`];
}

/* ---------- DEFINIÇÕES ---------- */
function pSettings() {
  const st = S.settings, sw = k => `<button class="sw ${st[k] ? 'on' : ''}" data-act="tog" data-arg="${k}"></button>`;
  const seg = (k, opts) => `<div class="seg">${opts.map(([v, t]) => `<button class="${String(st[k]) === String(v) ? 'on' : ''}" data-act="set" data-arg="${k}|${v}">${t}</button>`).join('')}</div>`;
  const vs = CAP ? NVOICES.filter(v => (v.lang || '').replace('_', '-').toLowerCase() === st.accent.toLowerCase()).map(v => ({ name: vname(v) })) : VOICES.filter(v => v.lang.replace('_', '-') === st.accent);
  return ['Definições', `<div class="h1">Definições</div>
    <div class="card mt2"><div class="h3">Perfil</div><div class="set"><b>O teu nome</b><input class="txt" id="nm" value="${esc(st.name)}" placeholder="Como te chamas?"></div></div>
    <div class="card mt"><div class="h3">Pronúncia e áudio</div>
      <div class="set"><b>Sotaque</b>${seg('accent', [['en-US', 'Americano'], ['en-GB', 'Britânico']])}</div>
      <div class="set"><b>Voz principal</b><select class="sel2" id="vs"><option value="">Automática</option>${vs.map(v => `<option ${st.voice === v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></div>
      <div class="set"><b>Velocidade</b>${seg('rate', [[.85, 'Lenta'], [1, 'Normal'], [1.15, 'Rápida']])}</div>
      <div class="set"><b>Ouvir automaticamente</b>${sw('auto')}</div>
      <div class="set"><span class="grow"><b>Exercícios de fala (microfone)</b><div class="xs muted">${CAP ? 'Usa o reconhecimento de voz do Android (Google).' : SRec ? 'Usa o reconhecimento de voz do Chrome/Edge (precisa de internet).' : 'Este navegador não tem reconhecimento de voz: usa o Chrome ou o Edge.'}</div></span>${sw('mic')}</div>
      <div class="set"><b>Traduções na Vida Real</b>${sw('tr')}</div>
      <div class="set"><b>Efeitos sonoros</b>${sw('sound')}</div>
      <button class="btn sec sm mt" data-say="Hello! This is how I sound. Let's get you to C2.">${ic('speaker')} Testar a voz</button></div>
    <div class="card mt"><div class="h3">Estudo</div><div class="set"><b>Meta diária (palavras novas)</b>${seg('goal', [[5, '5'], [10, '10'], [15, '15'], [20, '20'], [30, '30']])}</div></div>
    <div class="card mt"><div class="h3">O meu progresso</div><p class="sm muted mt">${CAP ? 'Guardado no telemóvel, dentro da aplicação. Para levar o progresso para outro aparelho, usa Copiar cópia.' : SERVER ? 'Guardado no ficheiro <b>progresso.json</b>, na pasta da aplicação.' : IN_FRAME ? 'Guardado neste navegador (telemóvel). O progresso daqui é separado do progresso do computador.' : 'Guardado neste navegador. Abre a aplicação com o server.py para o guardar no teu PC.'}</p>
      <div class="row mt wrap"><button class="btn sec sm" data-act="export">Exportar cópia</button><button class="btn sec sm" data-act="copyProg">Copiar cópia</button><button class="btn sec sm" data-act="pasteProg">Colar cópia</button><label class="btn sec sm">Importar cópia<input type="file" accept=".json" id="imp" hidden></label><button class="btn bad sm" data-act="reset">Apagar tudo</button></div></div>`, true];
}
ACT.tog = k => { S.settings[k] = !S.settings[k]; save(); render(); };
ACT.set = arg => { const [k, v] = arg.split('|'); S.settings[k] = isNaN(+v) ? v : +v; if (k === 'accent') S.settings.voice = ''; if (k === 'goal') S.daily = null; save(); render(); };
ACT.export = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' })); a.download = 'fluente-progresso-' + today() + '.json'; a.click(); };
ACT.copyProg = () => { const t = JSON.stringify(S); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Progresso copiado. Cola-o noutro aparelho em Colar cópia.')).catch(() => modal(`<div class="h3">Copia este texto</div><textarea class="ta" rows="8">${esc(t)}</textarea><button class="btn w mt" data-close>Fechar</button>`)); };
ACT.pasteProg = () => { const m = modal(`<div class="h3">Cola aqui a cópia do progresso</div><textarea class="ta" rows="8" id="pp"></textarea><div class="row mt"><button class="btn sec grow" data-close>Cancelar</button><button class="btn grow" id="ppg">Importar</button></div>`); $('#ppg', m).onclick = () => { try { const s2 = JSON.parse($('#pp', m).value); if (!s2 || !s2.words) throw 0; S = Object.assign(structuredClone(DEF), s2); S.settings = Object.assign({}, DEF.settings, s2.settings); save(); m.remove(); render(); toast('Progresso importado.'); } catch (e) { toast('Texto inválido.'); } }; };
ACT.reset = () => modal(`<div class="h2">Apagar todo o progresso?</div><p class="muted mt">Perdes XP, dias seguidos, lições lidas, exercícios e palavras aprendidas. Não dá para desfazer.</p><div class="row mt2"><button class="btn sec grow" data-close>Cancelar</button><button class="btn bad grow" data-act="resetGo">Apagar</button></div>`);
ACT.resetGo = () => { const st = S.settings; S = structuredClone(DEF); S.settings = st; save(); $$('.modal').forEach(m => m.remove()); render(); toast('Progresso apagado.'); };
document.addEventListener('change', e => {
  if (e.target.id === 'vs') { S.settings.voice = e.target.value; save(); say('This is my voice.'); }
  if (e.target.id === 'nm') { S.settings.name = e.target.value.trim(); save(); toast('Nome guardado.'); }
  if (e.target.id === 'imp') { const f = e.target.files[0]; if (!f) return; f.text().then(t => { const s = JSON.parse(t); if (!s || !s.words) throw 0; S = Object.assign(structuredClone(DEF), s); S.settings = Object.assign({}, DEF.settings, s.settings); save(); render(); toast('Progresso importado.'); }).catch(() => toast('Ficheiro inválido.')); }
});

/* ---------- MOTOR DE EXERCÍCIOS (lições) ---------- */
function poolFor(id) {
  const w = W(id);
  if (id.startsWith('pic-')) return PICS.themes.find(t => t.words.includes(id))?.words || [];
  if (w.u === 'idiom') return C.idioms;
  if (w.pool) return w.pool;
  if (w.u === 'real') return Object.keys(WORDS).filter(k => k.startsWith('rl-'));
  const s = SEC[w.s]; if (s && s.words.length >= 4) return s.words;
  return UNIT[w.u] ? UNIT[w.u].words : DAILY_POOL;
}
function distract(id, n = 3, filter = () => true, key = 'w') {
  const w = W(id), seen = new Set([norm(w[key])]), out = [];
  for (const pool of [shuffle(poolFor(id)), shuffle(UNIT[w.u] ? UNIT[w.u].words : []), shuffle(DAILY_POOL).slice(0, 400)]) {
    for (const o of pool) { if (out.length >= n) break; const x = W(o); if (!x || o === id || !filter(o)) continue; const k = norm(x[key]); if (!k || seen.has(k)) continue; seen.add(k); out.push(o); }
  }
  return out;
}
function possible(id, hard) {
  const w = W(id), t = [];
  if (!hard) { t.push('mc_en', 'mc_pt', 'listen'); if (w.img) t.push('imgpick', 'imgname'); }
  else {
    if (typeable(id)) t.push('type', 'ltype'); else t.push('mc_pt', 'listen');
    if (gapOf(id)) t.push('gap', 'gap');
    const n = (w.ex || '').split(' ').length; if (w.ex && n >= 4 && n <= 13 && w.expt) t.push('order');
    if (canSpeak()) t.push('speak');
    if (w.img) t.push('imgname');
  }
  return t;
}
const ex = (id, hard) => ({ t: pick(possible(id, hard)), id });
function buildLearn(ids, intro = true) {
  const seq = [];
  chunk(ids, 2).forEach(g => { g.forEach(id => { if (intro || !isLearned(id)) seq.push({ t: 'intro', id }); }); g.forEach(id => seq.push(ex(id, false))); });
  if (ids.length >= 4) seq.push({ t: 'match', ids: shuffle(ids).slice(0, 5) });
  shuffle(ids).forEach(id => seq.push(ex(id, true)));
  return seq;
}
function buildReview(ids) {
  const seq = ids.map(id => ex(id, Math.random() < .55));
  if (ids.length >= 5) seq.splice(Math.min(4, seq.length), 0, { t: 'match', ids: shuffle(ids).slice(0, 5) });
  return seq;
}
function startLesson(o) {
  o.items = (o.items || []).filter(it => it && (it.t === 'mist' || it.t === 'match' || W(it.id)));
  if (!o.items.length) return toast('Nada para praticar aqui.');
  LS = Object.assign({ i: 0, res: {}, ok: 0, bad: 0, start: Date.now(), errors: [], state: 'ask' }, o);
  document.body.style.overflow = 'hidden'; draw();
}
function closeLesson(silent) {
  clearInterval(LS && LS.tick); LS = null; $('.ls')?.remove(); document.body.style.overflow = '';
  if ('speechSynthesis' in window) speechSynthesis.cancel(); if (!silent) render();
}
function draw() {
  let el = $('.ls'); if (!el) { el = document.createElement('div'); el.className = 'ls'; document.body.appendChild(el); }
  const it = LS.items[LS.i];
  el.innerHTML = `<div class="ls-top"><button class="ib" id="lq" title="Sair">${ic('x')}</button><div class="prog"><i style="width:${LS.i / LS.items.length * 100}%"></i></div><span class="xs faint" style="font-weight:700">${esc(LS.title || '')}</span>${LS.timer ? '<span class="chip xp" id="tm"></span>' : ''}</div>
    <div class="ls-body"><div class="ls-in" id="qa"></div></div><div class="ls-foot" id="lf"><div class="in"></div></div>`;
  $('#lq').onclick = () => { if (LS.i === 0 || LS.state === 'end') return closeLesson(); const m = modal(`<div class="h2">Sair desta lição?</div><p class="muted mt">O progresso desta sessão perde-se.</p><div class="row mt2"><button class="btn sec grow" data-close>Continuar a lição</button><button class="btn bad grow" id="qy">Sair</button></div>`); m.style.zIndex = 95; $('#qy', m).onclick = () => { m.remove(); closeLesson(); }; };
  LS.ready = false; LS.check = null; LS.keys = null; LS.state = 'ask'; LS.correctText = '';
  (R[it.t] || R.mc_en)(it, $('#qa'));
  foot(); bindIn($('#qa'));
  clearInterval(LS.tick);
  if (LS.timer && !['intro'].includes(it.t)) {
    let left = LS.timer; const tm = $('#tm'); tm.textContent = left + 's';
    LS.tick = setInterval(() => { left--; tm.textContent = left + 's'; if (left <= 0) { clearInterval(LS.tick); if (LS.state === 'ask') answer({ ok: false, correct: LS.correctText, note: 'O tempo acabou.' }); } }, 1000);
  }
}
function foot(fb) {
  const f = $('#lf'), w = $('.in', f);
  f.className = 'ls-foot' + (fb ? (fb.ok ? ' ok' : ' bad') : '');
  const it = LS.items[LS.i];
  if (!fb) {
    const lab = it.t === 'intro' ? 'Continuar' : 'Verificar';
    const skip = ['speak', 'listen', 'ltype'].includes(it.t) ? `<button class="btn sec" id="skip">${it.t === 'speak' ? 'Agora não posso falar' : 'Agora não posso ouvir'}</button>` : '<span class="kbd">Enter para continuar · 1–4 para escolher</span>';
    w.innerHTML = `${skip}<button class="btn lg" id="go" ${LS.ready || lab === 'Continuar' ? '' : 'disabled'}>${lab}</button>`;
  } else {
    w.innerHTML = `<div class="fb"><span class="ic">${ic(fb.ok ? 'check' : 'x')}</span><div><h4>${fb.ok ? (fb.typo ? 'Quase perfeito!' : pick(['Muito bem!', 'Excelente!', 'Isso mesmo!', 'Perfeito!'])) : 'Resposta certa:'}</h4><p>${esc(fb.ok ? (fb.note || fb.correct || '') : fb.correct)}${!fb.ok && fb.note ? `<br><span class="muted">${esc(fb.note)}</span>` : ''}</p></div></div><button class="btn lg ${fb.ok ? 'ok' : 'bad'}" id="go">Continuar</button>`;
  }
  $('#go').onclick = go;
  const sk = $('#skip'); if (sk) sk.onclick = () => { if (it.t === 'speak') NOMIC = true; LS.items[LS.i] = { t: 'mc_en', id: it.id }; draw(); };
}
function setReady(v = true) { LS.ready = v; const g = $('#go'); if (g && LS.state === 'ask') g.disabled = !v; }
function go() {
  const it = LS.items[LS.i];
  if (LS.state === 'ask') { if (it.t === 'intro') return next(); if (!LS.ready || !LS.check) return; answer(LS.check()); }
  else if (LS.state === 'fb') next();
}
function rec(id, ok) { if (!id || !WORDS[id]) return; const r = LS.res[id] ||= { ok: 0, bad: 0 }; ok ? r.ok++ : r.bad++; }
function answer(r) {
  clearInterval(LS.tick);
  const it = LS.items[LS.i]; LS.state = 'fb';
  if (it.t !== 'match') { rec(it.id, r.ok); r.ok ? LS.ok++ : LS.bad++; }
  if (!r.ok) { sfx.bad(); LS.errors.push({ it, correct: r.correct }); if (!LS.noRequeue && !it.again && it.t !== 'mist') LS.items.push(Object.assign({}, it, { again: true })); }
  else sfx.ok();
  $$('#qa .opt, #qa input, #qa .tok').forEach(b => b.disabled = true);
  if (r.mark) r.mark();
  foot(r);
  if (it.id && S.settings.auto && !['listen', 'ltype'].includes(it.t)) say(['gap', 'order'].includes(it.t) ? W(it.id).ex : W(it.id).w);
  if (it.t === 'mist' && S.settings.auto) say(it.m.v);
}
function next() { LS.i++; if (LS.i >= LS.items.length) finish(); else draw(); }
function finish() {
  clearInterval(LS.tick);
  const d = day(), acc = LS.ok + LS.bad ? Math.round(LS.ok / (LS.ok + LS.bad) * 100) : 100;
  for (const [id, r] of Object.entries(LS.res)) applySRS(id, r, LS.mode);
  if (LS.words && LS.mode === 'learn') LS.words.forEach(id => { if (WORDS[id] && !(S.words[id] && S.words[id].s)) applySRS(id, { ok: 1, bad: 0 }, 'learn'); });
  const xp = LS.ok + (LS.mode === 'learn' ? 5 : 0) + (LS.bad === 0 ? 5 : 0);
  addXP(xp); d.ok += LS.ok; d.bad += LS.bad;
  const ns = activity();
  if (LS.onDone) LS.onDone();
  save(); sfx.done(); LS.state = 'end';
  const mins = Math.max(1, Math.round((Date.now() - LS.start) / MIN));
  const errs = LS.errors.filter((e, i, a) => a.findIndex(x => x.correct === e.correct) === i);
  const lw = (LS.words || []).filter(id => WORDS[id]);
  $('.ls').innerHTML = `<div class="ls-body"><div class="ls-in end"><div class="tro">${ic('trophy')}</div><div class="h1">${LS.mode === 'quiz' ? 'Quiz terminado!' : LS.mode === 'review' ? 'Revisão feita!' : 'Lição concluída!'}</div>
    ${ns ? `<span class="chip fl" style="font-size:15px">${ic('flame')} ${S.streak} dia${S.streak > 1 ? 's' : ''} seguido${S.streak > 1 ? 's' : ''}!</span>` : ''}
    <div class="stat3"><div><b>+${xp}</b><span>XP</span></div><div><b style="color:${acc >= 80 ? 'var(--ok)' : 'var(--p7)'}">${acc}%</b><span>acertos</span></div><div><b>${mins}′</b><span>tempo</span></div></div>
    ${errs.length ? `<div class="card" style="width:100%;text-align:left"><div class="h3">Para rever</div><div class="list mt">${errs.slice(0, 10).map(e => `<div class="wrow"><span class="grow"><span class="xs faint">${esc(e.it.t === 'mist' ? '✗ ' + e.it.m.x : e.it.id ? W(e.it.id).pt : '')}</span><br><b>${esc(e.correct)}</b></span>${sayIb(e.it.t === 'mist' ? e.it.m.v : W(e.it.id).w)}</div>`).join('')}</div></div>` : ''}
    ${lw.length && LS.mode === 'learn' ? `<div class="card" style="width:100%;text-align:left"><div class="h3">Expressões desta lição</div><div class="list mt">${lw.map(id => wRow(id)).join('')}</div></div>` : ''}
    <button class="btn lg w" id="endgo">Continuar</button></div></div>`;
  bindIn($('.ls')); $('#endgo').onclick = () => closeLesson();
}

/* renderizadores */
const R = {};
const qk = (icn, t) => `<div class="qk">${ic(icn)}${t}</div>`;
function options(box, list, ci, html = x => esc(x), cls = '') {
  box.innerHTML = list.map((o, i) => `<button class="opt ${cls}"><span class="k">${i + 1}</span>${html(o, i)}</button>`).join('');
  let sel = -1; LS.ci = ci; const btns = $$('.opt', box);
  btns.forEach((b, i) => b.onclick = () => { if (LS.state !== 'ask') return; sel = i; btns.forEach(x => x.classList.toggle('sel', x === b)); if (b.dataset.say) say(b.dataset.say); setReady(); });
  LS.keys = n => btns[n] && btns[n].click();
  return { get sel() { return sel; }, mark() { btns[ci].classList.add('right'); if (sel !== ci && sel >= 0) btns[sel].classList.add('wrong'); } };
}
function mcq(box, prompt, ds, id, field) {
  const opts = shuffle([id, ...ds]), ci = opts.indexOf(id);
  box.innerHTML = prompt + '<div class="opts" id="opts"></div>';
  const o = options($('#opts', box), opts.map(x => W(x)[field]), ci);
  LS.correctText = W(id)[field];
  LS.check = () => ({ ok: o.sel === ci, correct: W(id).w + ' — ' + W(id).pt, mark: () => o.mark() });
  return opts;
}
R.intro = (it, box) => {
  const w = W(it.id);
  box.innerHTML = `${qk('spark', 'Expressão nova')}<div class="flash">${w.img ? `<div class="im">${IMG[w.img] || ''}</div>` : ''}<div class="w">${esc(w.w)}</div>${w.ipa ? `<div class="faint">/${esc(w.ipa)}/</div>` : ''}<div class="row">${sayBtn(w.w)}${sayBtn(w.w, '', true)}</div><div class="pt">${esc(w.pt)}</div>${w.d ? `<div class="dict-def">${esc(w.d)}</div>` : ''}
    ${w.ex ? `<div class="ex row"><span class="grow">${esc(w.ex)}${w.expt ? `<div class="xs muted" style="font-family:J">${esc(w.expt)}</div>` : ''}</span>${sayBtn(w.ex, '', true)}</div>` : ''}<div class="xs faint">${esc(bookOf(it.id))}</div></div>`;
  if (S.settings.auto) setTimeout(() => say(w.w), 250);
};
R.mc_en = (it, box) => { const w = W(it.id); mcq(box, `${qk('book', 'O que significa?')}<div class="row">${sayBtn(w.w)}<span class="qw">${esc(w.w)}</span></div>`, distract(it.id, 3, () => true, 'pt'), it.id, 'pt'); if (S.settings.auto) setTimeout(() => say(w.w), 250); };
R.mc_pt = (it, box) => { const w = W(it.id); const opts = mcq(box, `${qk('translate', 'Como se diz em inglês?')}<div class="qw">${esc(w.pt)}</div>`, distract(it.id), it.id, 'w'); $$('.opt', box).forEach((b, i) => b.dataset.say = W(opts[i]).w); };
R.listen = (it, box) => { const w = W(it.id); mcq(box, `${qk('speaker', 'Ouve e escolhe')}<div class="row" style="justify-content:center;gap:14px">${sayBtn(w.w, 'big')}${sayBtn(w.w, '', true)}</div>`, distract(it.id), it.id, 'w'); setTimeout(() => say(w.w), 300); };
R.imgpick = (it, box) => {
  const w = W(it.id), opts = shuffle([it.id, ...distract(it.id, 3, o => !!W(o).img)]), ci = opts.indexOf(it.id);
  box.innerHTML = `${qk('image', 'Escolhe a imagem')}<div class="row">${sayBtn(w.w)}<span class="qw">${esc(w.w)}</span></div><div class="opts two" id="opts"></div>`;
  const o = options($('#opts', box), opts, ci, x => IMG[W(x).img] || '', 'img'); LS.correctText = w.w;
  LS.check = () => ({ ok: o.sel === ci, correct: w.w + ' — ' + w.pt, mark: () => o.mark() });
  if (S.settings.auto) setTimeout(() => say(w.w), 250);
};
R.imgname = (it, box) => { const w = W(it.id); const opts = mcq(box, `${qk('image', 'O que é isto em inglês?')}<div class="qimg">${IMG[w.img] || ''}</div>`, distract(it.id, 3, o => !!W(o).img), it.id, 'w'); $$('.opt', box).forEach((b, i) => b.dataset.say = W(opts[i]).w); };
function typing(box, it, prompt, target, ph) {
  box.innerHTML = prompt + `<input class="inp" id="ans" placeholder="${ph}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
  const inp = $('#ans', box); setTimeout(() => inp.focus(), 60);
  inp.oninput = () => setReady(inp.value.trim().length > 0);
  inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); go(); } };
  LS.correctText = target;
  LS.check = () => { const j = judge(inp.value, target); return { ok: j !== 'no', typo: j === 'typo', correct: strip(target) + (it.t === 'ltype' ? ' — ' + W(it.id).pt : ''), note: j === 'typo' ? 'Atenção à escrita: ' + strip(target) : '' }; };
}
R.type = (it, box) => { const w = W(it.id); typing(box, it, `${qk('pen', 'Escreve em inglês')}<div class="qw">${esc(w.pt)}</div>`, w.w, 'Escreve em inglês…'); };
R.ltype = (it, box) => { const w = W(it.id); typing(box, it, `${qk('speaker', 'Ouve e escreve')}<div class="row" style="justify-content:center;gap:14px">${sayBtn(w.w, 'big')}${sayBtn(w.w, '', true)}</div>`, w.w, 'Escreve o que ouviste…'); setTimeout(() => say(w.w), 300); };
R.gap = (it, box) => {
  const w = W(it.id), g = gapOf(it.id); if (!g) return R.mc_en(it, box);
  const ds = distract(it.id).filter(x => !/[\/…]/.test(W(x).w)), opts = shuffle([it.id, ...ds.slice(0, 3)]), ci = opts.indexOf(it.id);
  box.innerHTML = `${qk('pen', 'Completa a frase')}<div class="qs">${esc(g.before)}<span class="g" id="gp">&nbsp;</span>${esc(g.after)}</div>${w.expt ? `<div class="qt">${esc(w.expt)}</div>` : ''}<div class="opts two" id="opts"></div>`;
  const o = options($('#opts', box), opts.map(x => x === it.id ? g.word : W(x).w), ci);
  $$('.opt', box).forEach(b => { const f = b.onclick; b.onclick = () => { f(); $('#gp').textContent = b.textContent.slice(1); }; });
  LS.correctText = w.ex; LS.check = () => ({ ok: o.sel === ci, correct: w.ex, mark: () => o.mark() });
};
R.order = (it, box) => {
  const w = W(it.id), toks = w.ex.split(' '); if (toks.length < 3 || !w.expt) return R.mc_pt(it, box);
  const order = shuffle(toks.map((_, i) => i)); let built = [];
  box.innerHTML = `${qk('pen', 'Traduz para inglês')}<div class="qs" style="font-size:19px">${esc(w.expt)}</div><div class="slots" id="slots"></div><div class="bank" id="bank">${order.map(i => `<button class="tok" data-i="${i}">${esc(toks[i])}</button>`).join('')}</div>`;
  const bank = $('#bank', box), slots = $('#slots', box);
  const redraw = () => { slots.innerHTML = built.map((i, k) => `<button class="tok" data-k="${k}">${esc(toks[i])}</button>`).join(''); $$('.tok', slots).forEach(b => b.onclick = () => { if (LS.state !== 'ask') return; built.splice(+b.dataset.k, 1); redraw(); }); $$('.tok', bank).forEach(b => b.classList.toggle('used', built.includes(+b.dataset.i))); setReady(built.length === toks.length); };
  $$('.tok', bank).forEach(b => b.onclick = () => { if (LS.state !== 'ask' || built.includes(+b.dataset.i)) return; built.push(+b.dataset.i); redraw(); });
  LS.correctText = w.ex; LS.check = () => ({ ok: norm(built.map(i => toks[i]).join(' ')) === norm(w.ex), correct: w.ex });
};
R.speak = (it, box) => {
  const w = W(it.id); let best = 0;
  box.innerHTML = `${qk('mic', 'Diz em voz alta')}<div class="row" style="justify-content:center">${sayBtn(w.w)}<span class="qw">${esc(w.w)}</span></div><div class="qt" style="text-align:center">${esc(w.pt)}</div><button class="mic" id="mic">${ic('mic')}</button><div class="heard" id="heard">Toca no microfone e diz a expressão.</div>`;
  $('#mic', box).onclick = async () => {
    if (LS.state !== 'ask') return; const b = $('#mic', box), out = $('#heard', box); b.classList.add('rec'); out.textContent = 'A ouvir…';
    try { const a = await listenOnce(); b.classList.remove('rec'); if (!a.length) { out.textContent = 'Não ouvi nada. Tenta outra vez.'; return; } best = Math.max(...a.map(x => sim(x, speakText(w.w)))); out.innerHTML = `Ouvi: “${esc(a[0])}” · <b>${Math.round(best * 100)}%</b>`; setReady(); go(); }
    catch (e) { b.classList.remove('rec'); out.textContent = micError(e); }
  };
  LS.correctText = w.w; LS.check = () => ({ ok: best >= .72, correct: w.w, note: best >= .72 ? `Pronúncia: ${Math.round(best * 100)}%` : 'Ouve outra vez e repete devagar.' });
};
R.mist = (it, box) => {
  const m = it.m, opts = shuffle([m.v, m.x]), ci = opts.indexOf(m.v);
  box.innerHTML = `${qk('alert', 'Erro comum · qual está correta?')}<div class="opts" id="opts"></div>`;
  const o = options($('#opts', box), opts, ci, x => `<span style="font-family:S;font-size:17px">${esc(x)}</span>`);
  LS.correctText = m.v; LS.check = () => ({ ok: o.sel === ci, correct: m.v, note: m.e, mark: () => o.mark() });
};
R.match = (it, box) => {
  const ids = it.ids.filter(id => WORDS[id]); const left = shuffle(ids), right = shuffle(ids);
  box.innerHTML = `${qk('check', 'Liga os pares')}<div class="match"><div class="opts" id="ml">${left.map(id => `<button class="opt" data-id="${id}" data-side="l">${esc(W(id).w)}</button>`).join('')}</div><div class="opts" id="mr">${right.map(id => `<button class="opt" data-id="${id}" data-side="r">${esc(W(id).pt)}</button>`).join('')}</div></div>`;
  let sel = null, rest = ids.length; const missed = new Set();
  $$('.opt', box).forEach(b => b.onclick = () => {
    if (b.classList.contains('gone') || LS.state !== 'ask') return;
    if (b.dataset.side === 'l') say(W(b.dataset.id).w);
    if (!sel || sel.dataset.side === b.dataset.side) { $$('.opt.sel', box).forEach(x => x.classList.remove('sel')); sel = b; b.classList.add('sel'); return; }
    if (sel.dataset.id === b.dataset.id) {
      [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('right'); setTimeout(() => { x.classList.remove('right'); x.classList.add('gone'); }, 320); });
      rest--; sel = null; sfx.tap();
      if (!rest) { ids.forEach(id => rec(id, !missed.has(id))); LS.ok++; setTimeout(() => answer({ ok: true, note: missed.size ? `Pares completos (${missed.size / 2 | 0} erro${missed.size > 2 ? 's' : ''}).` : 'Todos certos à primeira!' }), 360); }
    } else { missed.add(sel.dataset.id); missed.add(b.dataset.id); sfx.bad(); [sel, b].forEach(x => { x.classList.add('wrong'); setTimeout(() => x.classList.remove('wrong', 'sel'), 420); }); sel = null; }
  });
};

/* teclado */
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (LS && LS.state !== 'end') {
    if (e.key === 'Enter') { e.preventDefault(); const g = $('#go'); if (g && !g.disabled) g.click(); }
    else if (/^[1-9]$/.test(e.key) && LS.state === 'ask' && LS.keys) LS.keys(+e.key - 1);
    else if (e.key === 'Escape') $('#lq')?.click();
  } else if (RL && /^[1-4]$/.test(e.key) && rlKeys) rlKeys(+e.key - 1);
});
window.addEventListener('beforeunload', () => save());
if (NAPP) {
  NAPP.addListener('backButton', () => {
    const m = $$('.modal'); if (m.length) { m[m.length - 1].remove(); return; }
    if (LS) { $('#lq')?.click(); return; }
    if (route()[0] !== 'home') { history.length > 1 ? history.back() : (location.hash = '#/home'); return; }
    NAPP.exitApp();
  });
  NAPP.addListener('pause', () => save());
}
window.__fl = { L: () => LS, W, S: () => S, render: () => render(), RL: () => RL };

window.__boot = async () => { await load(); checkStreak(); save(); render(); };
