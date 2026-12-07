'use strict';
/* Fluente v3 — Histórias, Temas, Fala livre, Ditado, Shadowing, Vídeos, IA e Plano diário. */
const STORIES = window.STORIES || [], PACKS = window.PACKS || [], PROMPTS = window.PROMPTS || [], VIDEOS = window.VIDEOS || [];
const STO = Object.fromEntries(STORIES.map(s => [s.id, s])), PCK = Object.fromEntries(PACKS.map(p => [p.id, p]));
Object.assign(P, {
  tie: '<path d="M9 3h6l-1.5 3 2.5 11-4 4-4-4 2.5-11z"/>',
  phone: '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M11 18.5h2"/>',
  watch: '<circle cx="12" cy="12" r="6"/><path d="M12 9.5V12l1.5 1.5M9 6.5 9.8 2.5h4.4l.8 4M9 17.5l.8 4h4.4l.8-4"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>',
  chest: '<path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11z"/><path d="M8.5 12h2l1-2 1.5 4 1-2h1.5"/>',
  door: '<path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18"/><path d="M15 12h.01"/>',
  cup: '<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5v2.5M12 2.5v2.5"/>',
  plane: '<path d="M10.5 13.5 3 11l1-2 8 1 4.5-5.5a2 2 0 0 1 3 3L14 12l1 8-2 1-2.5-7.5L7 17v3l-1.5 1-1-3.5L1 16.5 2 15h3z"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
  house: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  heart: '<path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z"/>',
  ear: '<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5 2"/><path d="M10 9.5a2 2 0 0 1 4 0"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor" stroke="none"/>',
  robot: '<rect x="4" y="8" width="16" height="11" rx="4"/><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16h5"/>',
  eye: '<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>',
});

/* ---------- registo de palavras (histórias e temas entram na repetição espaçada) ---------- */
const DICTW = {};
for (const [id, w] of Object.entries(WORDS)) { const k = (w.w || '').toLowerCase().trim(); if (/^[a-z'-]+$/.test(k) && !DICTW[k]) DICTW[k] = id; }
for (const s of STORIES) { s.ids = s.g.map((g, i) => `st-${s.id}-${i}`); s.g.forEach(([w, pt], i) => { WORDS[s.ids[i]] = { w, pt, ex: '', u: 'story', s: s.t, pool: s.ids, sid: s.id }; }); }
for (const p of PACKS) { p.ids = p.x.map((x, i) => `pk-${p.id}-${i}`); p.x.forEach(([w, pt, ex], i) => { WORDS[p.ids[i]] = { w, pt, ex, u: 'pack', s: p.pt, pool: p.ids, pid: p.id }; }); }
for (const s of STORIES) s.g.forEach(([w], i) => { const k = w.toLowerCase(); if (/^[a-z'-]+$/.test(k) && !DICTW[k]) DICTW[k] = s.ids[i]; });

const LV = ['B1', 'B2', 'C1', 'C2'];
const LVC = { B1: ['#5BB6F7', '#2E9BF0'], B2: ['#3AA6F3', '#1B80D2'], C1: ['#6C8CF5', '#4A63D8'], C2: ['#3F5A8F', '#1E3358'] };
const bump = k => { const d = day(); d[k] = (d[k] || 0) + 1; };
const ytURL = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const ygURL = q => 'https://youglish.com/pronounce/' + encodeURIComponent(strip(q).replace(/…|\.\.\./g, ' ').replace(/[()?!.,]/g, ' ').replace(/\s+/g, ' ').trim()) + '/english';
const gtURL = q => 'https://translate.google.com/?sl=en&tl=pt&text=' + encodeURIComponent(q);
const extA = (url, label, cls = 'btn sec sm') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener">${label}</a>`;
function copyText(t, ok = 'Copiado!') {
  const fb = () => { const m = modal(`<div class="h3">Copia este texto</div><p class="sm muted mt">Mantém o dedo no texto › Selecionar tudo › Copiar.</p><textarea class="ta" rows="9">${esc(t)}</textarea><button class="btn w mt" data-close>Fechar</button>`); const ta = $('textarea', m); ta.focus(); ta.select(); };
  try { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast(ok)).catch(fb); } catch (e) { fb(); }
}
const SAVE_AND = fn => { save(); fn && fn(); missionCheck(); };

/* ---------- capas das histórias ---------- */
const TOPIC_IC = { business: 'watch', work: 'tie', family: 'house', faith: 'moon', religion: 'moon', travel: 'plane', health: 'chest', friendship: 'smile', technology: 'robot', tech: 'robot', education: 'book', study: 'book', law: 'door', psychology: 'eye', development: 'globe', literature: 'book', 'personal growth': 'star', food: 'cup', money: 'key', love: 'heart', community: 'house', environment: 'globe', society: 'globe', sport: 'bolt', culture: 'star', history: 'clock', science: 'spark' };
const topicIc = t => TOPIC_IC[t] || TOPIC_IC[(t || '').split(/[ /]/)[0]] || 'book';
function cover(s, big) {
  const [a, b] = LVC[s.lv] || LVC.B1, n = s.id.slice(1).replace(/^0+/, '');
  return `<div class="stc ${big ? 'big' : ''}" style="background:linear-gradient(140deg,${a},${b})"><span class="stn">${n}</span><span class="sti">${ic(topicIc(s.topic))}</span><span class="stl">${s.lv}</span></div>`;
}

/* ---------- HISTÓRIAS ---------- */
const SF = { lv: 'all', q: '' };
function pStories() {
  const done = STORIES.filter(s => S.st[s.id]).length;
  const list = STORIES.filter(s => (SF.lv === 'all' || s.lv === SF.lv) && (!SF.q || (s.t + ' ' + s.tpt + ' ' + s.topic).toLowerCase().includes(SF.q)));
  const nextS = STORIES.find(s => !S.st[s.id]) || STORIES[0];
  const words = STORIES.reduce((a, s) => a + s.g.length, 0), learned = STORIES.reduce((a, s) => a + s.ids.filter(isLearned).length, 0);
  return ['Histórias', `<div class="h1">100 histórias</div><p class="muted mt">Lê, ouve e aprende vocabulário novo em contexto. Toca em qualquer palavra para a ouvir e ver a tradução. As palavras <span class="gw">sublinhadas</span> são o vocabulário novo de cada história.</p>
    <div class="hero mt2 sthero"><div class="row wrap" style="position:relative;gap:18px">${cover(nextS, true)}<div class="grow" style="min-width:200px"><div class="kick">${done ? 'Continuar a ler' : 'Começa aqui'} · ${nextS.lv}</div><h2>${esc(nextS.t)}</h2><p>${esc(nextS.pt)}</p><a class="btn mt" href="#/story/${nextS.id}">${ic('book')} Ler agora</a></div></div></div>
    <div class="grid g3 mt2"><div class="card"><div class="xs faint">HISTÓRIAS LIDAS</div><div class="h1">${done}<span class="muted" style="font-size:16px"> / ${STORIES.length}</span></div><div class="prog mt"><i style="width:${done}%"></i></div></div>
      <div class="card"><div class="xs faint">VOCABULÁRIO DAS HISTÓRIAS</div><div class="h1">${learned}<span class="muted" style="font-size:16px"> / ${words}</span></div><div class="prog mt"><i style="width:${learned / words * 100}%"></i></div></div>
      <div class="card"><div class="xs faint">PALAVRAS LIDAS</div><div class="h1">${STORIES.filter(s => S.st[s.id]).reduce((a, s) => a + s.wc, 0).toLocaleString('pt-PT')}</div><div class="xs muted mt">de ${STORIES.reduce((a, s) => a + s.wc, 0).toLocaleString('pt-PT')} no total</div></div></div>
    <div class="row wrap mt2"><div class="seg">${[['all', 'Todas'], ...LV.map(l => [l, l])].map(([v, t]) => `<button class="${SF.lv === v ? 'on' : ''}" data-act="sf" data-arg="${v}">${t}</button>`).join('')}</div>
      <input class="ta grow" style="margin:0;min-width:180px;max-width:320px" id="sq" placeholder="Procurar título ou tema…" value="${esc(SF.q)}"></div>
    <div class="grid g3 mt">${list.map(s => { const st = S.st[s.id], l = s.ids.filter(isLearned).length; return `<a class="card hov stcard" href="#/story/${s.id}">${cover(s)}<div class="grow" style="min-width:0"><div class="h3">${esc(s.t)}</div><div class="xs muted">${esc(s.tpt)} · ${s.wc} palavras · ${Math.max(1, Math.round(s.wc / 130))} min</div>
      <div class="row wrap" style="gap:6px;margin-top:8px"><span class="tag gr">${esc(s.topic)}</span>${st ? `<span class="tag ok">${ic('check')} lida${st.q != null ? ' · ' + st.q + '/3' : ''}</span>` : ''}<span class="tag">${l}/${s.g.length} palavras</span></div></div></a>`; }).join('') || '<div class="empty">Nenhuma história encontrada.</div>'}</div>`];
}
ACT.sf = v => { SF.lv = v; render(); };
document.addEventListener('input', e => { if (e.target.id === 'sq') { SF.q = e.target.value.toLowerCase().trim(); clearTimeout(SF.t); SF.t = setTimeout(() => { const p = e.target.selectionStart; render(); const i = $('#sq'); if (i) { i.focus(); i.setSelectionRange(p, p); } }, 300); } });

/* leitor */
const wkey = w => w.toLowerCase().replace(/[’‘]/g, "'").replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '');
const SUF = ['', 's', 'es', 'ed', 'd', 'ing', 'ly', "'s", 'ies', 'ied', 'er'];
function glossTokens(term) { return term.toLowerCase().replace(/\(.*?\)/g, ' ').replace(/\bsb\b|\bsth\b|\bsomebody\b|\bsomething\b/g, ' ').split(/[ ,/]+/).map(wkey).filter(Boolean); }
function tokMatch(tok, g, last) {
  if (tok === g) return true;
  if (g.length >= 4 && tok.startsWith(g.replace(/e$|y$/, '')) && tok.length - g.length <= 3) return true;
  return last && SUF.some(x => tok === g + x);
}
function sentHtml(sent, s, used, si) {
  const parts = sent.split(/(\s+|—)/), toks = parts.map(p => /\S/.test(p) && p !== '—' ? wkey(p) : null);
  const mark = new Array(parts.length).fill(-1);
  s.g.forEach(([w], gi) => {
    if (used.has(gi)) return;
    const gt = glossTokens(w); if (!gt.length) return;
    const idx = toks.map((t, i) => t ? i : -1).filter(i => i >= 0);
    for (let a = 0; a + gt.length <= idx.length; a++) {
      if (gt.every((g, k) => tokMatch(toks[idx[a + k]], g, k === gt.length - 1 || gt.length === 1))) {
        if (idx.slice(a, a + gt.length).some(i => mark[i] >= 0)) continue;
        for (let i = idx[a]; i <= idx[a + gt.length - 1]; i++) mark[i] = gi;
        used.add(gi); break;
      }
    }
  });
  let h = '', open = -1;
  parts.forEach((p, i) => {
    if (mark[i] !== open) { if (open >= 0) h += '</span>'; if (mark[i] >= 0) h += `<span class="gw" data-gi="${mark[i]}">`; open = mark[i]; }
    h += toks[i] ? `<span class="w">${esc(p)}</span>` : esc(p);
  });
  if (open >= 0) h += '</span>';
  return `<span class="sn" data-si="${si}">${h}</span>`;
}
const splitSent = p => p.match(/[^.!?]+(?:[.!?]+["”’)]*|$)\s*/g) || [p];
let SR_ = null;
function pStory(id) {
  const s = STO[id]; if (!s) return pStories();
  const i = STORIES.indexOf(s), prev = STORIES[i - 1], nxt = STORIES[i + 1], st = S.st[s.id];
  const used = new Set(); let si = 0; const sents = [];
  const body = s.p.map(p => `<p>${splitSent(p).map(x => { sents.push(x.trim()); return sentHtml(x, s, used, si++); }).join('')}</p>`).join('');
  SR_ = { s, sents, i: -1, on: false, hide: false, ans: {} };
  return [s.t, `<a class="row sm muted" style="font-weight:700" href="#/stories">${ic('left')} Histórias</a>
    <div class="row wrap mt" style="gap:16px;align-items:flex-start">${cover(s, true)}<div class="grow" style="min-width:220px"><div class="kick">${s.lv} · ${esc(s.topic)} · ${s.wc} palavras</div><div class="h1" style="margin-top:4px">${esc(s.t)}</div><div class="muted">${esc(s.tpt)}</div><p class="sm muted mt">${esc(s.pt)}</p></div></div>
    <div class="player card mt2"><button class="pbtn" id="pplay" title="Ouvir a história">${ic('play')}</button><div class="grow"><div class="h3" style="font-size:14px">Ouvir a história</div><div class="xs muted" id="pinfo">Frase a frase, com destaque · toca numa frase para começar dali</div></div>
      <div class="seg" id="pspd">${[[.75, '0.75×'], [1, '1×']].map(([v, t]) => `<button class="${(SR_.rate || 1) === v ? 'on' : ''}" data-v="${v}">${t}</button>`).join('')}</div>
      <button class="ib" id="phide" title="Modo só ouvir (esconder o texto)">${ic('eye')}</button></div>
    <article class="story mt" id="story">${body}</article>
    <div class="card mt2"><div class="row"><div class="h2 grow">Vocabulário novo</div><span class="tag">${s.ids.filter(isLearned).length}/${s.g.length}</span></div>
      <div class="list mt">${s.ids.map(id => wRow(id)).join('')}</div>
      <div class="row wrap mt"><button class="btn" data-act="stLearn" data-arg="${s.id}">${ic('play')} Aprender estas palavras</button><button class="btn sec" data-act="stFlash" data-arg="${s.id}">${ic('cards')} Cartões</button></div></div>
    <div class="card mt2" id="squiz"><div class="h2">Compreensão</div><p class="sm muted">Responde às 3 perguntas para concluir a história.</p>
      ${s.q.map((q, qi) => { const o = shuffle(q.slice(1).map((t, k) => ({ t, ok: k === 0 }))); return `<div class="sq mt" data-qi="${qi}"><div class="row"><b class="grow">${qi + 1}. ${esc(q[0])}</b>${sayIb(q[0])}</div><div class="sqo">${o.map(x => `<button class="opt sm" data-ok="${x.ok ? 1 : 0}">${esc(x.t)}</button>`).join('')}</div></div>`; }).join('')}
      <div id="sqres"></div></div>
    <div class="navrow mt2">${prev ? `<a class="btn sec" href="#/story/${prev.id}">${ic('left')}<span>${esc(prev.t)}</span></a>` : '<span></span>'}${nxt ? `<a class="btn sec" href="#/story/${nxt.id}"><span>${esc(nxt.t)}</span>${ic('right')}</a>` : ''}</div>
    <div class="wpop" id="wpop" hidden></div>`, true];
}
PAGES2.stories = pStories; PAGES2.story = pStory;
function storyBind() {
  const s = SR_.s, art = $('#story'); if (!art) return;
  art.onclick = e => {
    const gw = e.target.closest('.gw'), w = e.target.closest('.w');
    if (gw) { const [term, pt] = s.g[+gw.dataset.gi]; return wpop(term, pt, s.ids[+gw.dataset.gi], gw); }
    if (w) { const k = wkey(w.textContent); const id = DICTW[k] || DICTW[k.replace(/(ies)$/, 'y')] || DICTW[k.replace(/(es|s|ed|d|ing)$/, '')]; return wpop(w.textContent.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, ''), id ? W(id).pt : null, id, w); }
  };
  art.ondblclick = e => { const sn = e.target.closest('.sn'); if (sn) playFrom(+sn.dataset.si); };
  $$('.sn', art).forEach(sn => sn.addEventListener('contextmenu', e => { e.preventDefault(); playFrom(+sn.dataset.si); }));
  $('#pplay').onclick = () => SR_.on ? stopPlay() : playFrom(SR_.i >= 0 && SR_.i < SR_.sents.length - 1 ? SR_.i : 0);
  $$('#pspd button').forEach(b => b.onclick = () => { SR_.rate = +b.dataset.v; $$('#pspd button').forEach(x => x.classList.toggle('on', x === b)); });
  $('#phide').onclick = () => { SR_.hide = !SR_.hide; art.classList.toggle('blur', SR_.hide); $('#phide').classList.toggle('on', SR_.hide); toast(SR_.hide ? 'Modo só ouvir: tenta perceber sem ler. Toca no olho para mostrar.' : 'Texto visível.'); };
  $$('.sq').forEach(q => $$('.opt', q).forEach(b => b.onclick = () => {
    if (q.dataset.done) return; q.dataset.done = 1; const ok = b.dataset.ok === '1';
    b.classList.add(ok ? 'right' : 'wrong'); if (!ok) $$('.opt', q).find(x => x.dataset.ok === '1').classList.add('right');
    (ok ? sfx.ok : sfx.bad)(); SR_.ans[q.dataset.qi] = ok;
    if (Object.keys(SR_.ans).length === s.q.length) storyDone();
  }));
}
function wpop(term, pt, id, anchor) {
  const p = $('#wpop'); if (!p) return;
  say(term, SR_ && SR_.rate < 1);
  const inRev = id && isLearned(id);
  p.innerHTML = `<div class="row"><div class="grow"><b style="font-size:17px">${esc(term)}</b><div class="muted">${pt ? esc(pt) : '<span class="faint">Sem tradução no dicionário da app</span>'}</div></div>${sayBtn(term)}${sayBtn(term, '', true)}<button class="ib" id="wpx">${ic('x')}</button></div>
    <div class="row wrap mt" style="gap:8px">${id ? (inRev ? `<span class="tag ok">${ic('check')} já na revisão</span>` : `<button class="btn sm" id="wpadd">${ic('plus')} Juntar à revisão</button>`) : ''}${extA(gtURL(term), ic('translate') + ' Tradutor')}${extA(ygURL(term), ic('video') + ' Ver nativos')}${anchor.closest('.sn') ? `<button class="btn soft sm" id="wpfrom">${ic('play')} Ler daqui</button>` : ''}</div>`;
  p.hidden = false; bindIn(p);
  $('#wpx').onclick = () => p.hidden = true;
  const fr = $('#wpfrom'); if (fr) fr.onclick = () => { p.hidden = true; playFrom(+anchor.closest('.sn').dataset.si); };
  const a = $('#wpadd'); if (a) a.onclick = () => { applySRS(id, { ok: 1, bad: 0 }, 'learn'); save(); toast('Adicionada à revisão.'); a.outerHTML = `<span class="tag ok">${ic('check')} na revisão</span>`; };
}
function playFrom(i) {
  SR_.on = true; $('#pplay').innerHTML = ic('stop'); $('#pplay').classList.add('on');
  const step = j => {
    if (!SR_ || !SR_.on || !$('#story')) return;
    $$('.sn.hl').forEach(x => x.classList.remove('hl'));
    if (j >= SR_.sents.length) { stopPlay(); SR_.i = -1; if (!S.st[SR_.s.id]) toast('Fim! Agora responde às perguntas.'); return; }
    SR_.i = j; const el = $(`.sn[data-si="${j}"]`); el.classList.add('hl');
    const r = el.getBoundingClientRect(); if (r.top < 80 || r.bottom > innerHeight - 120) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    $('#pinfo').textContent = `Frase ${j + 1} de ${SR_.sents.length}`;
    say(SR_.sents[j], (SR_.rate || 1) < 1, undefined, () => setTimeout(() => step(j + 1), 180));
  };
  step(i);
}
function stopPlay() {
  if (!SR_) return; SR_.on = false;
  try { NTTS ? NTTS.stop() : speechSynthesis.cancel(); } catch (e) { }
  const b = $('#pplay'); if (b) { b.innerHTML = ic('play'); b.classList.remove('on'); }
  $$('.sn.hl').forEach(x => x.classList.remove('hl'));
}
window.addEventListener('hashchange', () => { if (SR_ && SR_.on) stopPlay(); if (SP && SP.rec) spStop(true); });
function storyDone() {
  const s = SR_.s, sc = Object.values(SR_.ans).filter(Boolean).length, first = !S.st[s.id];
  S.st[s.id] = { at: Date.now(), q: Math.max(sc, (S.st[s.id] || {}).q || 0) };
  if (first) { addXP(15 + sc * 3); bump('story'); const ns = activity(); if (ns) toast(`${S.streak} dias seguidos! 🔥`); }
  SAVE_AND();
  const nxt = STORIES[STORIES.indexOf(s) + 1];
  $('#sqres').innerHTML = `<div class="done mt2"><div class="row"><span class="mini"><span class="ic gr">${ic('trophy')}</span></span><div class="grow"><div class="h3">${sc}/3 certas${first ? ` · +${15 + sc * 3} XP` : ''}</div><div class="sm muted">${sc === 3 ? 'Perfeito! Percebeste tudo.' : 'Relê o parágrafo e ouve outra vez as partes difíceis.'}</div></div></div>
    <div class="row wrap mt"><button class="btn" data-act="stLearn" data-arg="${s.id}">${ic('cards')} Decorar o vocabulário</button>${nxt ? `<a class="btn sec" href="#/story/${nxt.id}">Próxima história ${ic('right')}</a>` : ''}</div></div>`;
  bindIn($('#sqres')); sfx.done();
}
ACT.stLearn = sid => { const s = STO[sid]; const f = s.ids.filter(id => !isLearned(id)); const ids = (f.length ? f : shuffle(s.ids)).slice(0, 8); startLesson({ items: buildLearn(ids), mode: f.length ? 'learn' : 'review', words: f.length ? ids : null, title: s.t }); };
ACT.stFlash = sid => flashcards(STO[sid].ids, STO[sid].t);

/* ---------- TEMAS (frases por situação) ---------- */
function pPacks(id) {
  if (id && PCK[id]) return pPack(PCK[id]);
  const tot = PACKS.reduce((a, p) => a + p.ids.length, 0), l = PACKS.reduce((a, p) => a + p.ids.filter(isLearned).length, 0);
  return ['Temas', `<div class="h1">Inglês para a vida real</div><p class="muted mt">${PACKS.length} temas com ${tot} expressões que os nativos usam mesmo: entrevistas, trabalho, a tua loja, banco, saúde, amigos, vida muçulmana, Ramadão e muito mais. Cada frase tem tradução, exemplo, áudio e vídeos de nativos.</p>
    <div class="card mt2"><div class="row"><div class="grow"><div class="h3">O teu progresso nos temas</div><div class="sm muted">${l} de ${tot} expressões aprendidas</div></div>${ring(l / tot, 50, 5)}</div></div>
    <div class="grid g3 mt2">${PACKS.map(p => { const n = p.ids.filter(isLearned).length; return `<a class="card hov" href="#/pack/${p.id}"><div class="mini"><span class="ic">${ic(p.icon)}</span><div class="grow" style="min-width:0"><div class="h3">${esc(p.pt)}</div><div class="xs muted">${esc(p.en)} · ${p.ids.length} frases</div></div></div><div class="sm muted mt">${esc(p.d)}</div><div class="prog mt" style="height:6px"><i style="width:${n / p.ids.length * 100}%"></i></div><div class="xs faint" style="margin-top:6px">${n}/${p.ids.length} aprendidas</div></a>`; }).join('')}</div>`];
}
function pPack(p) {
  const n = p.ids.filter(isLearned).length;
  return [p.pt, `<a class="row sm muted" style="font-weight:700" href="#/packs">${ic('left')} Temas</a>
    <div class="row wrap mt" style="gap:14px"><span class="mini"><span class="ic" style="width:58px;height:58px;border-radius:18px">${ic(p.icon)}</span></span><div class="grow" style="min-width:200px"><div class="h1">${esc(p.pt)}</div><div class="muted">${esc(p.en)} · ${esc(p.d)}</div></div></div>
    <div class="card mt2"><div class="row wrap"><div class="grow" style="min-width:180px"><div class="h3">${n} de ${p.ids.length} aprendidas</div><div class="prog mt"><i style="width:${n / p.ids.length * 100}%"></i></div></div>
      <button class="btn" data-act="pkLearn" data-arg="${p.id}">${ic('play')} Aprender 8</button><button class="btn sec" data-act="pkFlash" data-arg="${p.id}">${ic('cards')} Cartões</button>
      <a class="btn sec" href="#/drill/shadow/${p.id}">${ic('mic')} Shadowing</a><a class="btn sec" href="#/drill/dictation/${p.id}">${ic('pen')} Ditado</a></div></div>
    <div class="card mt2"><div class="list">${p.ids.map(id => { const w = W(id); return `<div class="wrow pkrow">${wst(id)}<div class="grow" data-act="word" data-arg="${id}" style="cursor:pointer"><b>${esc(w.w)}</b><div class="sm muted">${esc(w.pt)}</div><div class="exl">${esc(w.ex)}</div></div>
      <div class="pkb">${sayIb(w.ex || w.w)}<a class="ib sm" href="${ygURL(w.w)}" target="_blank" rel="noopener" title="Ver nativos a dizer isto">${ic('video')}</a></div></div>`; }).join('')}</div></div>`];
}
PAGES2.packs = pPacks; PAGES2.pack = id => pPacks(id);
ACT.pkLearn = pid => { const p = PCK[pid]; const f = p.ids.filter(id => !isLearned(id)); const ids = (f.length ? f : shuffle(p.ids)).slice(0, 8); startLesson({ items: buildLearn(ids), mode: f.length ? 'learn' : 'review', words: f.length ? ids : null, title: p.pt, onDone: () => { bump('pack'); S.pk[pid] = Date.now(); } }); };
ACT.pkFlash = pid => flashcards(PCK[pid].ids, PCK[pid].pt);

/* ---------- FALA LIVRE ---------- */
let SP = null;
const SPF = { lv: 'all', tab: 'free' };
function chunkHit(text, ch) {
  const t = ' ' + norm(text) + ' ';
  return ch.split('/').some(c => { const n = norm(c.replace(/…|\.\.\./g, ' ')); if (!n) return false; if (t.includes(' ' + n + ' ')) return true; const w = n.split(' '); return w.length > 1 && t.includes(' ' + w.slice(0, -1).join(' ') + ' ') && t.includes(' ' + w[w.length - 1].slice(0, 4)); });
}
function pSpeak(id) {
  if (id) return pPrompt(id);
  const tabs = [['free', 'Fala livre'], ['journal', 'Diário'], ['ai', 'Praticar com IA']];
  let h = `<div class="h1">Falar</div><p class="muted mt">A fluência vem de falar muito, mesmo com erros. Aqui respondes a perguntas reais em voz alta, escreves um diário e treinas com IA.</p>
    <div class="tabs mt2">${tabs.map(([k, t]) => `<button class="${SPF.tab === k ? 'on' : ''}" data-act="spTab" data-arg="${k}">${t}</button>`).join('')}</div>`;
  if (SPF.tab === 'free') {
    const done = PROMPTS.filter(p => S.sp[p.id]).length;
    const list = PROMPTS.filter(p => SPF.lv === 'all' || p.lv === SPF.lv);
    h += `<div class="card mt"><div class="row wrap"><div class="grow" style="min-width:200px"><div class="h3">Como funciona</div><div class="sm muted">Escolhe uma pergunta, lê as expressões-alvo e fala durante 1–2 minutos. A app escreve o que disseste, conta as palavras e mostra que expressões usaste. Depois compara com a resposta modelo.</div></div>${ring(done / PROMPTS.length, 50, 5, 'var(--p)', done)}</div></div>
      <div class="seg mt2">${[['all', 'Todas'], ...LV.map(l => [l, l])].map(([v, t]) => `<button class="${SPF.lv === v ? 'on' : ''}" data-act="spLv" data-arg="${v}">${t}</button>`).join('')}</div>
      <div class="grid g2 mt">${list.map(p => { const r = S.sp[p.id]; return `<a class="card hov" href="#/speak/${p.id}"><div class="row" style="align-items:flex-start"><span class="tag ${p.lv >= 'C' ? 'vio' : ''}">${p.lv}</span><span class="xs faint grow">${esc(p.tp)}</span>${r ? `<span class="tag ok">${ic('check')} ${r.hit}/${p.ch.length}</span>` : ''}</div><div class="h3 mt" style="font-size:15px">${esc(p.q)}</div></a>`; }).join('')}</div>`;
  } else if (SPF.tab === 'journal') h += journalHtml();
  else h += aiHtml();
  return ['Falar', h];
}
ACT.spTab = k => { SPF.tab = k; render(); };
ACT.spLv = v => { SPF.lv = v; render(); };
function pPrompt(id) {
  const p = PROMPTS.find(x => x.id === id); if (!p) return pSpeak();
  const i = PROMPTS.indexOf(p), nxt = PROMPTS[i + 1];
  SP = { p, text: '', rec: false, t0: 0, secs: 0 };
  const mic = canSpeak();
  return ['Fala livre', `<a class="row sm muted" style="font-weight:700" href="#/speak">${ic('left')} Falar</a>
    <div class="card mt spq"><div class="row"><span class="tag">${p.lv}</span><span class="xs faint grow">${esc(p.tp)}</span>${sayIb(p.q)}</div><div class="h2 mt" style="line-height:1.3">${esc(p.q)}</div>
      <div class="xs faint mt">TENTA USAR ESTAS EXPRESSÕES</div><div class="chips2 mt" id="spch">${p.ch.map((c, k) => `<span class="chk" data-k="${k}">${esc(c)}</span>`).join('')}</div></div>
    <div class="card mt2" style="text-align:center"><div class="sptime" id="sptime">0:00</div>
      ${mic ? `<button class="mic" id="spmic">${ic('mic')}</button><div class="sm muted" id="spst">Toca no microfone e começa a falar. Toca outra vez para terminar.</div>` : `<div class="sm muted">${IN_FRAME ? 'O microfone não funciona nesta pré-visualização online. Na app (APK) ou no PC funciona.' : 'Reconhecimento de voz indisponível neste navegador.'} Podes escrever a tua resposta abaixo.</div>`}
      <div class="sptx mt" id="sptx" contenteditable="false"></div>
      <textarea class="ta" id="spta" rows="4" placeholder="…ou escreve aqui a tua resposta e carrega em Analisar"></textarea>
      <div class="row wrap mt" style="justify-content:center"><button class="btn sec" id="span">${ic('check')} Analisar</button><button class="btn sec" id="spmodel">${ic('eye')} Ver resposta modelo</button></div></div>
    <div id="spres"></div>
    <div class="card mt2"><div class="row"><span class="mini"><span class="ic vi">${ic('robot')}</span></span><div class="grow"><div class="h3">Continua com a IA</div><div class="sm muted">Copia este pedido e cola-o no Claude ou noutra IA com voz para uma conversa sobre o tema.</div></div></div><button class="btn sec w mt" data-act="aiCopy" data-arg="prompt:${p.id}">${ic('copy')} Copiar pedido para a IA</button></div>
    <div class="navrow mt2"><a class="btn sec" href="#/speak">${ic('left')}<span>Todas</span></a>${nxt ? `<a class="btn sec" href="#/speak/${nxt.id}"><span>Próxima pergunta</span>${ic('right')}</a>` : ''}</div>`, true];
}
PAGES2.speak = pSpeak;
function spBind() {
  const m = $('#spmic'); if (m) m.onclick = () => SP.rec ? spStop() : spStart();
  $('#span').onclick = () => { const t = ($('#spta').value || '').trim() || SP.text; if (!t) return toast('Fala ou escreve primeiro.'); spAnalyse(t, !$('#spta').value.trim()); };
  $('#spmodel').onclick = () => spModel();
}
function spTick() { if (!SP || !SP.rec) return; SP.secs = Math.round((Date.now() - SP.t0) / 1000); const e = $('#sptime'); if (e) e.textContent = Math.floor(SP.secs / 60) + ':' + String(SP.secs % 60).padStart(2, '0'); }
function spLive() {
  const tx = $('#sptx'); if (!tx) return; tx.textContent = (SP.text + ' ' + (SP.interim || '')).trim();
  SP.p.ch.forEach((c, k) => { const e = $(`.chk[data-k="${k}"]`); if (e) e.classList.toggle('hit', chunkHit(SP.text + ' ' + (SP.interim || ''), c)); });
}
async function spStart() {
  SP.rec = true; SP.text = ''; SP.interim = ''; SP.t0 = Date.now(); SP.secs = 0; SP.tick = setInterval(spTick, 500);
  $('#spmic').classList.add('rec'); $('#spst').textContent = 'A ouvir… fala à vontade. Toca para terminar.'; $('#spres').innerHTML = '';
  if (NSR) {
    while (SP && SP.rec) {
      try { const a = await nativeListen(); if (a && a[0] && SP.rec) { SP.text = (SP.text + ' ' + a[0]).trim(); spLive(); } }
      catch (e) { if (SP && SP.rec) { toast(micError(e)); spStop(true); } return; }
    }
    return;
  }
  const r = new SRec(); SP.r = r; r.lang = S.settings.accent; r.continuous = true; r.interimResults = true;
  r.onresult = e => { let fin = '', int = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; e.results[i].isFinal ? fin += ' ' + t : int += ' ' + t; } if (fin) SP.text = (SP.text + fin).trim(); SP.interim = int.trim(); spLive(); };
  r.onerror = e => { if (e.error === 'no-speech') return; if (SP.rec) { toast(micError(e.error)); spStop(true); } };
  r.onend = () => { if (SP && SP.rec) try { r.start(); } catch (e) { } };
  try { r.start(); } catch (e) { toast(micError(String(e))); spStop(true); }
}
function spStop(silent) {
  if (!SP) return; SP.rec = false; clearInterval(SP.tick);
  try { SP.r && SP.r.stop(); } catch (e) { } try { NSR && NSR.stop(); } catch (e) { }
  const m = $('#spmic'); if (m) m.classList.remove('rec');
  const st = $('#spst'); if (st) st.textContent = 'Toca no microfone para tentar outra vez.';
  if (SP.interim) { SP.text = (SP.text + ' ' + SP.interim).trim(); SP.interim = ''; }
  if (!silent) { if (SP.text) spAnalyse(SP.text, true); else toast('Não ouvi nada. Fala mais perto do telemóvel.'); }
}
function spAnalyse(text, spoken) {
  const p = SP.p, words = norm(text).split(' ').filter(Boolean), uniq = new Set(words);
  const hits = p.ch.map(c => chunkHit(text, c)), hit = hits.filter(Boolean).length;
  const secs = spoken ? Math.max(SP.secs, 1) : 0, wpm = secs ? Math.round(words.length / secs * 60) : 0;
  const varPct = words.length ? Math.round(uniq.size / words.length * 100) : 0;
  const tips = [];
  if (words.length < 40) tips.push('Tenta falar mais tempo: o objetivo é pelo menos 60–80 palavras (cerca de 1 minuto).');
  if (hit < p.ch.length) tips.push('Ainda não usaste: ' + p.ch.filter((c, k) => !hits[k]).map(c => '“' + c + '”').join(', ') + '. Tenta outra vez incluindo-as.');
  if (spoken && wpm && wpm < 80) tips.push('Ritmo lento (' + wpm + ' palavras/min). Não pares para pensar em cada palavra: usa “well…”, “let me think…” para ganhar tempo.');
  if (spoken && wpm > 170) tips.push('Estás a falar muito depressa. Abranda um pouco para soares mais claro.');
  if (varPct && varPct < 50 && words.length > 30) tips.push('Repetes muitas palavras. Experimenta sinónimos e ligadores (however, also, as a result).');
  if (!tips.length) tips.push('Excelente! Agora ouve a resposta modelo e faz shadowing dela para soares ainda mais natural.');
  const first = !S.sp[p.id];
  S.sp[p.id] = { at: Date.now(), hit: Math.max(hit, (S.sp[p.id] || {}).hit || 0), w: Math.max(words.length, (S.sp[p.id] || {}).w || 0) };
  if (first || hit === p.ch.length) { addXP(first ? 12 + hit * 2 : 4); }
  bump('speak'); activity(); SAVE_AND();
  (hit === p.ch.length ? sfx.done : sfx.ok)();
  $('#spres').innerHTML = `<div class="card mt2"><div class="h2">O teu resultado</div>
    <div class="grid g4 mt"><div class="stat"><b>${words.length}</b><span>palavras</span></div><div class="stat"><b>${spoken ? Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0') : '—'}</b><span>tempo</span></div><div class="stat"><b>${wpm || '—'}</b><span>palavras/min</span></div><div class="stat"><b style="color:${hit === p.ch.length ? 'var(--ok)' : 'var(--p7)'}">${hit}/${p.ch.length}</b><span>expressões</span></div></div>
    <div class="xs faint mt2">O QUE ${spoken ? 'DISSESTE' : 'ESCREVESTE'}</div><div class="said">${esc(text)}</div>
    <div class="xs faint mt2">DICAS</div><ul class="tips">${tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
    <div class="row wrap mt"><button class="btn sec" id="spmodel2">${ic('eye')} Resposta modelo</button><button class="btn sec" data-act="aiCopy" data-arg="fix:${p.id}">${ic('robot')} Pedir correção à IA</button></div></div>`;
  bindIn($('#spres')); $('#spmodel2').onclick = spModel; SP.last = text;
  $$('.chk').forEach((e, k) => e.classList.toggle('hit', hits[k]));
}
function spModel() {
  const p = SP.p; let box = $('#spmod');
  if (!box) { box = document.createElement('div'); box.id = 'spmod'; $('#spres').after(box); }
  const sents = splitSent(p.m).map(x => x.trim());
  box.innerHTML = `<div class="card mt2"><div class="row"><div class="h2 grow">Resposta modelo</div>${sayBtn(p.m)}${sayBtn(p.m, '', true)}</div>
    <div class="model mt">${sents.map(x => `<span class="ms" data-say="${esc(x)}">${esc(x)} </span>`).join('')}</div>
    <div class="xs faint mt">Toca numa frase para a ouvir e repete-a em voz alta (shadowing). Depois fecha a resposta e tenta outra vez, por palavras tuas.</div></div>`;
  bindIn(box); box.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* diário */
const JQ = ['What did you do today, and what was the best moment?', 'Describe a conversation you had today. What was it about?', 'What are you grateful for this week?', 'What is something you learned recently?', 'Describe a customer or person you met recently.', 'What would you do if you had a free week and no limits?', 'What is a problem you are trying to solve right now?', 'Write about a place you love and why.', 'What did you read, watch or listen to today?', 'What are your goals for this month?', 'Describe your perfect weekend.', 'What advice would you give your younger self?', 'Write about a memory from Ramadan or Eid.', 'What makes a good friend?'];
const jq = () => JQ[Math.floor(Date.now() / DAY) % JQ.length];
function journalHtml() {
  const t = today(), e = S.jr[t] || '', all = Object.entries(S.jr).filter(([d, v]) => v && d !== t).sort((a, b) => b[0] < a[0] ? -1 : 1);
  const n = e.trim() ? e.trim().split(/\s+/).length : 0;
  return `<div class="card mt"><div class="kick">Diário de hoje · ${new Date().toLocaleDateString('pt-PT', { day: 'numeric', month: 'long' })}</div><div class="row mt"><div class="h3 grow">${esc(jq())}</div>${sayIb(jq())}</div>
    <textarea class="ta" id="jr" rows="7" placeholder="Escreve 5 a 10 frases em inglês… Não te preocupes com erros.">${esc(e)}</textarea>
    <div class="row wrap mt"><span class="sm muted grow" id="jrn">${n} palavras${n >= 60 ? ' · ótimo!' : ' · objetivo: 60'}</span><button class="btn sec sm" data-act="jrSay">${ic('speaker')} Ouvir</button><button class="btn sec sm" data-act="aiCopy" data-arg="journal">${ic('robot')} Corrigir com IA</button><button class="btn sm" data-act="jrSave">${ic('check')} Guardar</button></div></div>
    ${all.length ? `<div class="card mt2"><div class="h3">Entradas anteriores</div><div class="list mt">${all.slice(0, 30).map(([d, v]) => `<div class="jre"><div class="xs faint">${new Date(d + 'T12:00').toLocaleDateString('pt-PT', { weekday: 'short', day: 'numeric', month: 'short' })}</div><div class="sm">${esc(v)}</div></div>`).join('')}</div></div>` : ''}`;
}
document.addEventListener('input', e => { if (e.target.id === 'jr') { const n = e.target.value.trim() ? e.target.value.trim().split(/\s+/).length : 0; const x = $('#jrn'); if (x) x.textContent = n + ' palavras' + (n >= 60 ? ' · ótimo!' : ' · objetivo: 60'); } });
ACT.jrSave = () => { const v = $('#jr').value.trim(), t = today(), first = !S.jr[t] && v; S.jr[t] = v; if (first) { addXP(10); bump('journal'); activity(); } SAVE_AND(); toast(first ? 'Guardado! +10 XP' : 'Guardado.'); };
ACT.jrSay = () => { const v = $('#jr').value.trim(); if (v) say(v); };

/* praticar com IA */
const AIP = [
  ['Parceiro de conversa', 'Conversa livre, com correções no fim', `You are my friendly English conversation partner. I'm a {lv} learner from Mozambique (Portuguese speaker). Talk with me naturally about everyday topics, ask me one question at a time, and keep your answers short (2–3 sentences) so I speak more than you. After every 5 of my messages, give me a short list of my mistakes with corrections and one more natural way to say each thing. Let's start: ask me how my day was.`],
  ['Entrevista de emprego', 'Simula uma entrevista real', `Act as a professional interviewer for a junior IT / software role. Interview me in English, one question at a time, like a real interview (start with "Tell me about yourself"). After each of my answers, rate it from 1 to 10, tell me what was good, correct my grammar, and suggest a stronger version. I'm a {lv} English learner.`],
  ['Cliente da minha loja', 'Treina vendas e reclamações', `Role-play: you are a customer contacting my watch shop, TimePoint Watches, in English. Sometimes be interested in buying, sometimes negotiate the price, and sometimes complain about a problem. Speak naturally, one message at a time. At the end, give me feedback on my customer service English and the phrases I should learn. I'm a {lv} learner.`],
  ['Corrige o meu inglês', 'Cola um texto teu para correção', `Please correct my English text below. First give the corrected version, then list each mistake with a short explanation in Portuguese, then give a more natural/advanced version (level C1). Text:\n\n`],
  ['Falar sobre a minha fé', 'Explicar o Islão com clareza e respeito', `You are a curious, respectful non-Muslim colleague. Ask me questions in English about Islam, Ramadan, prayer and Muslim daily life, one question at a time. Help me express myself clearly and naturally, and after each answer suggest better vocabulary. I'm a {lv} English learner.`],
  ['Debate', 'Argumentar e defender opiniões', `Let's have a debate in English. Choose a controversial but friendly topic (technology, education, business, society). Take the opposite side to me and challenge my arguments politely. Keep your messages short. Every 4 messages, point out my mistakes and teach me 3 useful debate expressions. My level is {lv}.`],
  ['Pronúncia e shadowing', 'Frases para ler em voz alta', `Give me 10 natural English sentences at {lv} level about everyday life and business, with the stressed syllables in CAPITALS and the linking between words marked with ‿. Then explain the 3 most common pronunciation problems for Portuguese speakers.`],
  ['Viagem e serviços', 'Aeroporto, hotel, banco, médico', `Role-play realistic situations in English: airport check-in, hotel, bank, doctor, police. You play the staff member. Start a new situation every time I write "next". Speak naturally (not too slowly), and after each situation, correct my mistakes and teach me 5 useful phrases. My level is {lv}.`],
];
const myLv = () => { const r = Object.keys(S.st).length + Object.keys(S.sp).length; const l = Object.keys(S.words).filter(id => WORDS[id] && S.words[id].s >= 1).length; return l > 1500 ? 'C1' : l > 500 ? 'B2' : 'B1/B2'; };
function aiHtml() {
  return `<div class="card mt"><div class="row"><span class="mini"><span class="ic vi">${ic('robot')}</span></span><div class="grow"><div class="h3">Pratica com uma IA</div><div class="sm muted">Copia um pedido e cola-o no Claude (de preferência no modo de voz) ou noutra IA. A IA faz de parceiro de conversa, entrevistador ou cliente, e corrige-te.</div></div></div></div>
    <div class="grid g2 mt2">${AIP.map(([t, d], i) => `<div class="card"><div class="h3">${esc(t)}</div><div class="sm muted">${esc(d)}</div><button class="btn sec w mt" data-act="aiCopy" data-arg="aip:${i}">${ic('copy')} Copiar pedido</button></div>`).join('')}</div>`;
}
ACT.aiCopy = arg => {
  const [k, v] = arg.split(':'); let t = '';
  if (k === 'aip') { t = AIP[+v][2].replace(/\{lv\}/g, myLv()); if (+v === 3) t += ($('#jr') && $('#jr').value) || (S.jr[today()] || '[cola aqui o teu texto]'); }
  else if (k === 'prompt') { const p = PROMPTS.find(x => x.id === v); t = `Let's practise speaking English. I'm a ${myLv()} learner. The topic is: "${p.q}". Ask me this question, listen to my answer, then ask me 3 follow-up questions one at a time. After that, correct my mistakes and show me how to use these expressions: ${p.ch.join(', ')}.`; }
  else if (k === 'fix') { const p = PROMPTS.find(x => x.id === v); t = `I'm a ${myLv()} English learner. I answered the question "${p.q}" by speaking, and this is the transcript (speech recognition, so ignore punctuation):\n\n"${SP && SP.last || ''}"\n\nPlease: 1) correct my mistakes and explain them briefly in Portuguese; 2) give a more natural C1 version of my answer; 3) give me 3 follow-up questions to keep practising.`; }
  else if (k === 'journal') { t = `Please correct my English diary entry. First the corrected version, then each mistake with a short explanation in Portuguese, then a more natural version at C1 level, and finally 5 useful words I could learn from it.\n\n${($('#jr') && $('#jr').value) || ''}`; }
  copyText(t, 'Pedido copiado! Cola-o na IA.');
};
PAGES2.ai = () => { SPF.tab = 'ai'; return pSpeak(); };

/* ---------- DITADO e SHADOWING ---------- */
function drillPool(src) {
  if (src && PCK[src]) return PCK[src].x.map(x => x[2]).filter(Boolean);
  const lvs = DR.lv === 'all' ? LV : [DR.lv];
  const out = [];
  STORIES.filter(s => lvs.includes(s.lv)).forEach(s => s.p.forEach(p => splitSent(p).forEach(x => { x = x.trim().replace(/["“”]/g, ''); const n = x.split(/\s+/).length; if (n >= 5 && n <= 16 && !/[;:]/.test(x)) out.push(x); })));
  if (DR.lv === 'all' || DR.lv === 'B1') PACKS.forEach(p => p.x.forEach(x => x[2] && out.push(x[2])));
  return out;
}
const DR = { lv: 'B1', mode: 'dictation', src: '', list: [], i: 0, ok: 0, n: 0 };
function pDrill(mode, src) {
  mode = mode === 'shadow' ? 'shadow' : 'dictation';
  if (DR.mode !== mode || DR.src !== (src || '') || !DR.list.length) { DR.mode = mode; DR.src = src || ''; DR.list = shuffle(drillPool(src)).slice(0, 10); DR.i = 0; DR.ok = 0; DR.n = 0; DR.sum = 0; }
  const dict = mode === 'dictation', s = DR.list[DR.i];
  const head = `<a class="row sm muted" style="font-weight:700" href="${src ? '#/pack/' + src : '#/practice'}">${ic('left')} ${src ? esc(PCK[src].pt) : 'Prática'}</a>
    <div class="h1 mt">${dict ? 'Ditado' : 'Shadowing'}</div><p class="muted">${dict ? 'Ouve a frase (quantas vezes quiseres) e escreve exatamente o que ouviste. Treina o ouvido e a ortografia.' : 'Ouve a frase e repete-a logo a seguir, imitando o ritmo, a entoação e as ligações entre palavras. É a técnica mais rápida para soar natural.'}</p>
    ${src ? '' : `<div class="seg mt">${[...LV.map(l => [l, l]), ['all', 'Misturar']].map(([v, t]) => `<button class="${DR.lv === v ? 'on' : ''}" data-act="drLv" data-arg="${v}">${t}</button>`).join('')}</div>`}`;
  if (!s) return [dict ? 'Ditado' : 'Shadowing', head + `<div class="card mt2" style="text-align:center"><div class="tro" style="margin:auto">${ic('trophy')}</div><div class="h2 mt">Sessão concluída!</div><p class="muted">${dict ? `${DR.ok} de ${DR.n} frases perfeitas` : `Média de semelhança: ${DR.n ? Math.round(DR.sum / DR.n) : 0}%`}</p><button class="btn mt" data-act="drAgain">${ic('refresh')} Mais 10 frases</button></div>`, true];
  return [dict ? 'Ditado' : 'Shadowing', head + `<div class="card mt2 drill"><div class="row"><span class="kick grow">Frase ${DR.i + 1} de ${DR.list.length}</span><span class="tag">${dict ? DR.ok + ' perfeitas' : (DR.n ? Math.round(DR.sum / DR.n) + '% média' : '—')}</span></div><div class="prog mt" style="height:6px"><i style="width:${DR.i / DR.list.length * 100}%"></i></div>
    <div class="row mt2" style="justify-content:center;gap:14px"><button class="pbtn lg" id="drp" title="Ouvir">${ic('speaker')}</button><button class="pbtn lg soft" id="drs" title="Ouvir devagar">${ic('slow')}</button></div>
    ${dict ? `<input class="inp mt2" id="dri" placeholder="Escreve o que ouviste…" autocomplete="off" autocapitalize="off" spellcheck="false"><div id="drr"></div><div class="row mt"><button class="btn sec" id="drk">Não sei</button><span class="grow"></span><button class="btn" id="drc">Verificar</button></div>`
      : `<div class="drtxt mt2 ${DR.hide ? 'blur' : ''}" id="drt">${esc(s)}</div><div class="row" style="justify-content:center"><button class="btn soft sm" id="drh">${ic('eye')} ${DR.hide ? 'Mostrar' : 'Esconder'} texto</button></div>
      ${canSpeak() ? `<button class="mic mt" id="drm">${ic('mic')}</button><div class="sm muted" id="drr" style="text-align:center">Ouve primeiro, depois toca no microfone e repete.</div>` : `<div class="sm muted mt" id="drr" style="text-align:center">${IN_FRAME ? 'Sem microfone nesta pré-visualização: repete em voz alta e avança.' : 'Repete em voz alta depois de ouvir.'}</div>`}
      <div class="row mt"><span class="grow"></span><button class="btn" id="drn">Seguinte ${ic('right')}</button></div>`}</div>`, true];
}
PAGES2.drill = (m, s) => pDrill(m, s);
ACT.drLv = v => { DR.lv = v; DR.list = []; render(); };
ACT.drAgain = () => { DR.list = []; render(); };
function diffHtml(target, got) {
  const T = target.split(/\s+/), G = norm(got).split(' '), Gs = [...G];
  let ok = 0;
  const h = T.map(t => { const ns = norm(t).split(' ').filter(Boolean); if (ns.length && ns.every(n => Gs.includes(n))) { ns.forEach(n => Gs.splice(Gs.indexOf(n), 1)); ok++; return `<span class="dok">${esc(t)}</span>`; } return `<span class="dbad">${esc(t)}</span>`; }).join(' ');
  return [h, ok / T.filter(t => norm(t)).length];
}
function drillBind() {
  const s = DR.list[DR.i]; if (!s) return;
  $('#drp').onclick = () => say(s); $('#drs').onclick = () => say(s, true);
  setTimeout(() => say(s), 350);
  if (DR.mode === 'dictation') {
    const i = $('#dri'), done = (give) => {
      if (DR.chk) { DR.i++; DR.chk = false; render(); return; }
      const [h, r] = diffHtml(s, give ? '' : i.value); DR.n++; const perfect = r === 1 && !give; if (perfect) DR.ok++;
      bump('drill'); if (perfect) addXP(2); SAVE_AND();
      (perfect ? sfx.ok : sfx.bad)(); DR.chk = true; i.disabled = true;
      $('#drr').innerHTML = `<div class="ans ${perfect ? 'ok' : 'wr'} mt"><div class="xs faint">${perfect ? 'PERFEITO!' : Math.round(r * 100) + '% das palavras certas'}</div><div style="font-size:17px;margin-top:4px">${h}</div></div>`;
      $('#drc').textContent = 'Seguinte'; $('#drk').style.visibility = 'hidden';
    };
    i.focus(); i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); done(); } };
    $('#drc').onclick = () => done(); $('#drk').onclick = () => done(true);
  } else {
    $('#drh').onclick = () => { DR.hide = !DR.hide; render(); };
    $('#drn').onclick = () => { if (!DR.scored) { DR.n++; bump('drill'); SAVE_AND(); } DR.scored = false; DR.i++; render(); };
    const m = $('#drm'); if (m) m.onclick = async () => {
      m.classList.add('rec'); $('#drr').textContent = 'A ouvir…';
      try {
        const a = await listenOnce(); m.classList.remove('rec');
        if (!a.length) { $('#drr').textContent = 'Não ouvi nada. Tenta outra vez.'; return; }
        const p = Math.round(Math.max(...a.map(x => sim(x, s))) * 100), [h] = diffHtml(s, a[0]);
        if (!DR.scored) { DR.n++; DR.sum += p; DR.scored = true; bump('drill'); if (p >= 80) addXP(2); SAVE_AND(); } else DR.sum += 0;
        (p >= 80 ? sfx.ok : sfx.bad)();
        $('#drr').innerHTML = `<b style="font-size:22px;color:${p >= 80 ? 'var(--ok)' : p >= 60 ? 'var(--p7)' : 'var(--bad)'}">${p}%</b><div class="sm mt">${h}</div><div class="xs faint mt">${p >= 80 ? 'Muito bem! Tenta mais uma vez, mais depressa.' : 'As palavras a vermelho não foram reconhecidas. Ouve devagar e repete.'}</div>`;
      } catch (e) { m.classList.remove('rec'); $('#drr').textContent = micError(e); }
    };
  }
}

/* ---------- VÍDEOS ---------- */
function pVideos() {
  return ['Vídeos', `<div class="h1">Vídeos e nativos</div><p class="muted mt">Ouvir inglês real todos os dias é essencial. Aqui encontras séries de vídeo recomendadas e uma pesquisa que mostra <b>excertos de vídeos reais</b> com nativos a dizer qualquer palavra ou expressão. Precisa de internet.</p>
    <div class="card mt2 ygbox"><div class="row"><span class="mini"><span class="ic vi">${ic('video')}</span></span><div class="grow"><div class="h3">Ouvir nativos a dizer…</div><div class="sm muted">Escreve uma palavra ou expressão e vê dezenas de excertos de vídeos (YouGlish) com essa frase, em contexto e com legendas.</div></div></div>
      <div class="row mt"><input class="ta grow" style="margin:0" id="ygq" placeholder="ex: I'm snowed under, take for granted…"><button class="btn" id="ygo">${ic('play')} Ver</button></div>
      <div class="row wrap mt" style="gap:6px">${['How have you been?', 'I look forward to', 'to be honest', 'take for granted', 'it turned out', 'I would appreciate it', 'make ends meet', 'in the long run'].map(x => `<a class="tag gr" href="${ygURL(x)}" target="_blank" rel="noopener">${esc(x)}</a>`).join('')}</div></div>
    <div class="h2 mt3">Séries recomendadas</div><div class="grid g2 mt">${VIDEOS.map(v => `<a class="card hov vcard" href="${ytURL(v.q)}" target="_blank" rel="noopener"><div class="vth">${ic('play')}</div><div class="grow" style="min-width:0"><div class="row"><div class="h3 grow">${esc(v.t)}</div><span class="tag">${esc(v.lv)}</span></div><div class="xs faint">${esc(v.by)}</div><div class="sm muted" style="margin-top:4px">${esc(v.d)}</div></div></a>`).join('')}</div>
    <div class="card mt2"><div class="h3">Como tirar o máximo dos vídeos</div><ol class="tips mt"><li>Vê uma vez <b>sem legendas</b> e tenta perceber a ideia geral.</li><li>Vê outra vez com <b>legendas em inglês</b> (nunca em português).</li><li>Escolhe 3 a 5 frases e faz <b>shadowing</b>: pausa e repete com a mesma entoação.</li><li>Junta as expressões novas à tua revisão (toca nelas no Dicionário ou nas Histórias).</li><li>Usa-as hoje numa conversa, no diário ou com a IA.</li></ol></div>`];
}
PAGES2.videos = pVideos;
function videoBind() { const go = () => { const q = $('#ygq').value.trim(); if (q) window.open(ygURL(q), '_blank', 'noopener'); }; $('#ygo').onclick = go; $('#ygq').onkeydown = e => { if (e.key === 'Enter') go(); }; }

/* ---------- PLANO DIÁRIO (missões) ---------- */
function missions() {
  const d = day(), daily = dailySet(), dl = daily.filter(isLearned).length, due = dueIds().length;
  const nextS = STORIES.find(s => !S.st[s.id]) || STORIES[0], nextP = PROMPTS.find(p => !S.sp[p.id]) || PROMPTS[0];
  const pk = PACKS.find(p => p.ids.some(id => !isLearned(id))) || PACKS[0];
  return [
    { t: 'Aprender as palavras do dia', s: `${dl}/${daily.length}`, ok: daily.length > 0 && dl >= daily.length, h: '#/vocab', ic: 'cards' },
    { t: 'Rever o que está pendente', s: due ? `${due} à espera` : 'em dia', ok: due === 0 || d.reviewed >= 10, h: '#/vocab/review', ic: 'refresh' },
    { t: 'Ler uma história', s: nextS.t, ok: (d.story || 0) >= 1, h: '#/story/' + nextS.id, ic: 'book' },
    { t: 'Falar 1 minuto', s: nextP.q.slice(0, 48) + (nextP.q.length > 48 ? '…' : ''), ok: (d.speak || 0) >= 1, h: '#/speak/' + nextP.id, ic: 'mic' },
    { t: 'Uma conversa ou um tema', s: 'Vida Real ou ' + pk.pt, ok: (d.real || 0) + (d.pack || 0) >= 1, h: '#/pack/' + pk.id, ic: 'chat' },
    { t: 'Treinar o ouvido', s: 'Ditado ou shadowing · 5 frases', ok: (d.drill || 0) >= 5, h: '#/drill/' + (new Date().getDate() % 2 ? 'dictation' : 'shadow'), ic: 'ear' },
  ];
}
function missionsCard() {
  const m = missions(), n = m.filter(x => x.ok).length;
  return `<div class="card mt2 plan"><div class="row"><div class="grow"><div class="kick">Plano de hoje</div><div class="h2" style="margin-top:2px">${n === m.length ? 'Plano concluído! 🎉' : `${n} de ${m.length} missões`}</div><div class="sm muted">${n === m.length ? 'Hoje treinaste tudo o que leva à fluência.' : 'Ler, ouvir, falar e rever — um pouco de cada, todos os dias.'}</div></div>${ring(n / m.length, 58, 6, n === m.length ? 'var(--ok)' : 'var(--p)', n + '/' + m.length)}</div>
    <div class="mis mt">${m.map(x => `<a class="mi ${x.ok ? 'ok' : ''}" href="${x.h}"><span class="mck">${x.ok ? ic('check') : ic(x.ic)}</span><span class="grow" style="min-width:0"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span>${x.ok ? '' : ic('right')}</a>`).join('')}</div></div>`;
}
function missionCheck() { const m = missions(), d = day(); if (!d.bonus && m.every(x => x.ok)) { d.bonus = 1; addXP(30); save(); setTimeout(() => { toast('Plano do dia concluído! +30 XP 🎉'); sfx.done(); }, 400); } }
function homeExtra() {
  const s = STORIES.find(x => !S.st[x.id]) || STORIES[0], p = PACKS[Math.floor(Date.now() / DAY) % PACKS.length], q = PROMPTS[Math.floor(Date.now() / DAY) % PROMPTS.length];
  return `<div class="row mt3" style="justify-content:space-between"><div class="h2">Para a fluência</div></div>
  <div class="grid g3 mt">
    <a class="card hov" href="#/story/${s.id}"><div class="mini"><span class="ic">${ic('book')}</span><div class="grow" style="min-width:0"><div class="h3">História · ${s.lv}</div><div class="sm muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(s.t)}</div></div></div></a>
    <a class="card hov" href="#/pack/${p.id}"><div class="mini"><span class="ic gr">${ic(p.icon)}</span><div class="grow" style="min-width:0"><div class="h3">Tema do dia</div><div class="sm muted">${esc(p.pt)}</div></div></div></a>
    <a class="card hov" href="#/speak/${q.id}"><div class="mini"><span class="ic vi">${ic('mic')}</span><div class="grow" style="min-width:0"><div class="h3">Pergunta do dia</div><div class="sm muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(q.q)}</div></div></div></a></div>`;
}

/* ---------- ligações pós-render ---------- */
const _render = render;
render = function () {
  _render();
  const [r] = route();
  if (r === 'story') storyBind();
  else if (r === 'speak' && route()[1]) spBind();
  else if (r === 'drill') drillBind();
  else if (r === 'videos') videoBind();
};
const _finish = finish;
finish = function () { _finish(); missionCheck(); };
window.__fl.SP = () => SP; window.__fl.DR = () => DR;
window.__boot();
document.addEventListener('click', e => { const p = $('#wpop'); if (p && !p.hidden && !e.target.closest('#wpop') && !e.target.closest('.story .w, .story .gw')) p.hidden = true; }, true);
