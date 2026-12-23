/* Scroll plays five films on one sheet of glass. Each section is a hold and a crossing into the next.
   Without WebGL2, or with reduced motion, the page is a plain column of videos or stills. */
(() => {
'use strict';
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)], root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion:reduce)'), fine = matchMedia('(hover:hover) and (pointer:fine)');
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
root.classList.add('js');

// ---------- copy button
$$('[data-copy]').forEach((b) => { const label = b.textContent; let t; b.addEventListener('click', async () => { clearTimeout(t); const src = document.getElementById(b.dataset.copy); try { await navigator.clipboard.writeText(src.textContent.trim()); b.textContent = b.dataset.done; } catch { const r = document.createRange(); r.selectNodeContents(src); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } t = setTimeout(() => { b.textContent = label; }, 2200); }); });

// ---------- words: headings condense out of a blob, labels decode, sentences light up word by word (CSS)
const NS = 'http://www.w3.org/2000/svg', defs = document.createElementNS(NS, 'svg'); defs.setAttribute('width', 0); defs.setAttribute('height', 0); defs.setAttribute('aria-hidden', 'true'); defs.style.position = 'absolute'; document.body.append(defs);
let fid = 0;
const melt = (h) => {
  const f = document.createElementNS(NS, 'filter'), b = document.createElementNS(NS, 'feGaussianBlur'), m = document.createElementNS(NS, 'feColorMatrix'); f.id = 'melt' + fid++;
  for (const [k, v] of [['x', '-10%'], ['width', '120%'], ['y', '-30%'], ['height', '160%'], ['color-interpolation-filters', 'sRGB']]) f.setAttribute(k, v); m.setAttribute('type', 'matrix'); f.append(b, m); defs.append(f); h.style.filter = `url(#${f.id})`; h.style.opacity = 1;
  const big = parseFloat(getComputedStyle(h).fontSize) * .17, t0 = performance.now(), done = () => { h.style.filter = ''; f.remove(); };
  const step = (t) => { const p = clamp((t - t0) / 1200), e = 1 - (1 - p) ** 3, k = 1 + 17 * (1 - e) ** .5; b.setAttribute('stdDeviation', Math.max(.01, big * (1 - e)).toFixed(2)); m.setAttribute('values', `1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 ${k.toFixed(2)} ${(-(k - 1) * .42).toFixed(3)}`); if (p < 1) requestAnimationFrame(step); else done(); };
  setTimeout(done, 1700); requestAnimationFrame(step);                    // a throttled tab must never leave a heading blurred
};
const decode = (e) => { const s = e.textContent, pool = 'ABCDEFGHKMNRSTXYZ0123456789#/+-'; e.setAttribute('aria-label', s); let k = 0; const id = setInterval(() => { k += .45; e.textContent = [...s].map((c, i) => i < k ? c : pool[Math.random() * pool.length | 0]).join(''); if (k > s.length) { clearInterval(id); e.textContent = s; } }, 34); };
const io = new IntersectionObserver((es) => es.forEach((x) => { if (!x.isIntersecting) return; io.unobserve(x.target); x.target.classList.add('in'); if (still.matches) return; $$('h1,h2', x.target).forEach(melt); $$('[data-x]', x.target).forEach(decode); }), {threshold: .35});
$$('.say').forEach((e) => io.observe(e)); $$('.hello .pin').forEach((e) => io.observe(e));
if (fine.matches && !still.matches) $$('.btn').forEach((b) => { b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .16}px,${(e.clientY - r.top - r.height / 2) * .28}px)`; }); b.addEventListener('pointerleave', () => { b.style.transform = ''; }); });

// ---------- films
const vids = $$('video[data-film]'), pause = $('.nav button'); let paused = false;
const fetchFilm = (v) => { if (v.dataset.ready) return; v.dataset.ready = 1; $$('source', v).forEach((s) => { s.src = s.dataset.src; }); v.load(); };
const press = () => { pause.setAttribute('aria-label', paused ? pause.dataset.play : pause.dataset.pause); root.classList.toggle('paused', paused); };

const plain = () => {                                                      // the column: films play while they are on screen
  root.classList.remove('fx'); const sync = () => vids.forEach((v) => { if (v.dataset.seen === '1' && !paused && !document.hidden && !still.matches) { fetchFilm(v); v.play().catch(() => {}); } else v.pause(); });
  const seen = new IntersectionObserver((es) => { es.forEach((e) => { e.target.dataset.seen = e.isIntersecting ? '1' : '0'; }); sync(); }, {threshold: .12}); vids.forEach((v) => seen.observe(v));
  document.addEventListener('visibilitychange', sync); still.addEventListener('change', sync); pause.onclick = () => { paused = !paused; press(); sync(); };
};
const canvas = $('#glass'), E = still.matches || !window.Films ? null : Films(canvas);
if (!E) { plain(); return; }
root.classList.add('fx');

/* o: where the thing sits inside its 2560x1340 frame, as centre and size. in: the look it arrives in. lens: what the lens shows. t: the second it is at its best. go: how it leaves */
const S = [
  {f: 'name', o: [.5, .57, .76, .32], in: 'type', lens: 'dots', t: 2.2, e: 7.1, go: 'burst'},
  {f: 'window', o: [.5, .415, .60, .70], in: 'dots', lens: 'xray', t: 2.2, e: 6.3, go: 'vortex'},
  {f: 'pan', o: [.5, .415, .60, .68], in: 'scan', lens: 'pencil', t: 0, e: 99, go: 'terrain'},
  {f: 'gates', o: [.5, .42, .60, .74], in: 'pencil', lens: 'dither', t: 3.2, e: 6.9, go: 'groove'},
  {f: 'record', o: [.5, .49, .50, .72], in: 'type', lens: 'contour', t: 0, e: 99, go: 'vortex'},
];
const secs = $$('.s'), LAST = S.length; let tops = [], VW = 0, VH = 0, tall = false, qual = 1;
S.forEach((s, i) => {
  s.v = vids.find((v) => v.dataset.film === s.f); s.look = i ? 0 : 1; s.fresh = false; s.v.preload = 'auto'; s.v.removeAttribute('poster');
  const im = new Image(); im.src = `media/${s.f}.webp`; im.decode().then(() => { if (!s.live) { E.load(i, im); s.has = true; go(); } }).catch(() => {});
  const tick = () => { s.fresh = true; if (s.v.requestVideoFrameCallback) s.v.requestVideoFrameCallback(tick); };
  if (s.v.requestVideoFrameCallback) s.v.requestVideoFrameCallback(tick); else s.v.addEventListener('timeupdate', () => { s.fresh = true; });
});
const wake = (i, on) => {                                                  // on: visible now
  const s = S[i], v = s.v; if (on && !s.on) { fetchFilm(v); s.on = true; const at = () => { try { v.currentTime = s.t; } catch (_) {} }; if (v.readyState) at(); else v.addEventListener('loadedmetadata', at, {once: true}); }
  if (!on && s.on) { s.on = false; v.pause(); }
  if (s.on && !v.seeking && v.readyState > 1 && v.currentTime > s.e + .12) v.currentTime = s.t;       // the films grow out of nothing at both ends: never show the empty part
  if (s.on) { if (paused || document.hidden) v.pause(); else if (v.paused) v.play().catch(() => {}); if (s.fresh && v.readyState > 1 && !v.seeking) { s.fresh = false; if (E.load(i, v)) s.live = s.has = true; } }
};
const near = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const i = secs.indexOf(e.target); if (S[i]) fetchFilm(S[i].v); near.unobserve(e.target); } }), {rootMargin: '120% 0px'}); secs.forEach((s) => near.observe(s));

const AR = 2560 / 1340;
const fit = (o, cx, cy, w, h) => { const W = Math.min(w / o[2], h / o[3] * AR), H = W / AR; return [cx + (.5 - o[0]) * W, cy + (.5 - o[1]) * H, W, H]; };   // put the thing at cx,cy, no larger than w,h
function layout() {
  VW = innerWidth; VH = innerHeight; tall = VW <= VH || VW <= 820; tops = secs.map((s) => [s.offsetTop, s.offsetHeight]);
  S.forEach((s, i) => {
    const top = tall ? 62 : 74, b = secs[i].querySelector('.say').offsetTop - (tall ? 12 : 0);
    if (!i) s.r = fit(s.o, VW / 2, (top + b) / 2, VW * (tall ? .93 : .86), Math.max(110, b - top));
    else if (tall) { s.r = fit(s.o, VW / 2, (top + b) / 2, VW * .92, Math.max(120, b - top)); }
    else { const L = secs[i].classList.contains('l'); s.r = fit(s.o, VW * (L ? .295 : .705), VH * .50, VW * .505, VH * .74); }
    s.peek = fit(s.o, VW / 2, (top + secs[0].querySelector('.say').offsetTop) / 2, VW * .84, Math.max(110, secs[0].querySelector('.say').offsetTop - top));
  });
  let q = Math.min(2, devicePixelRatio || 1); q = Math.min(q, Math.sqrt((VW < 900 ? 1.5e6 : 3.4e6) / (VW * VH))) * qual; E.size(VW, VH, Math.max(.6, q));
}

// ---------- pointer: a lens over whatever is showing, ripples on the name, and a peek at each project
let mx = -1e4, my = -1e4, has = false, hits = [], lastHit = 0, clock = 0, lx = 0, ly = 0, la = 0, peek = {a: 0, b: 0, k: 1, want: 0};
addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; mx = e.clientX; my = e.clientY; has = true; if (clock - lastHit > .16 && scrollY < VH * .6) { hits.push([mx, my, clock, 5]); lastHit = clock; } }, {passive: true});
addEventListener('pointerdown', (e) => { if (e.target.closest('a,button')) return; hits.push([e.clientX, e.clientY, clock, 16]); }, {passive: true});
document.addEventListener('pointerleave', () => { has = false; });
$$('.idx a').forEach((a, i) => { const on = () => { peek.want = i + 1; go(); }, off = () => { if (peek.want === i + 1) peek.want = 0; }; a.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') on(); }); a.addEventListener('pointerleave', off); a.addEventListener('focus', () => { if (a.matches(':focus-visible')) on(); }); a.addEventListener('blur', off); });

// one film becomes the next. t: 0 to 1
function cross(a, ra, b, rb, t, mode, lookB, floor) {
  const L = [], q = 1 - ss(.03, .13, t), k = floor ? 0 : ss(.86, .97, t);
  if (q > 0) L.push({tex: a, rect: ra, alpha: q, swirl: mode === 'vortex' ? .5 * ss(0, .13, t) : 0}); if (k > 0) L.push({tex: b, rect: rb, alpha: k, from: lookB, to: lookB, sweep: 1});
  return {sheets: L, bits: {a, b: floor ? a : b, ra, rb, p: clamp((t - .05) / .85), mode, alpha: ss(.0, .07, t) * (floor ? 1 : 1 - ss(.93, 1, t)), floor}};
}
const push = (r, k) => [r[0], r[1], r[2] * k, r[3] * k], where = (y) => { let i = 0; for (let k = 0; k < tops.length; k++) if (y >= tops[k][0] - 1) i = k; const [t, h] = tops[i], hold = Math.max(1, h - VH); return {i, h: clamp((y - t) / hold), t: i === LAST ? 0 : clamp((y - t - hold) / VH)}; };

const links = $$('.nav .far'); let raf = 0, last = 0, shown = scrollY, born = 0, slow = 0, frames = 0, dead = false, mark = -1;
function frame(now) {
  raf = 0; if (dead) return; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
  if (!E.ready()) { if (E.failed) { dead = true; plain(); return; } go(); return; }
  if (!S[0].has) { go(); return; }
  if (!born) { born = now; canvas.classList.add('on'); }
  if (!paused) clock += dt; shown = paused ? scrollY : lerp(shown, scrollY, 1 - Math.exp(-dt * 9)); if (Math.abs(shown - scrollY) < .3) shown = scrollY;
  const w = where(shown), i = w.i, s = S[i]; let st;
  const up = new Set(); if (s) up.add(i); if (w.t > 0 && S[i + 1]) up.add(i + 1);
  // the peek: point at a project and the name turns into it
  const P = peek, atTop = i === 0 && w.h < .5 && w.t === 0; if (!atTop) P.want = 0; if (P.k >= 1 && P.b !== P.want) { P.a = P.b; P.b = P.want; P.k = 0; } if (P.k < 1) P.k = Math.min(1, P.k + dt / (P.b !== P.want ? .55 : 1.05)); if (i === 0 && (P.a || P.b)) { up.add(P.a); up.add(P.b); }
  S.forEach((_, k) => wake(k, up.has(k)));
  S.forEach((x, k) => { const here = k === i && w.t < .5 || k === i + 1 && w.t > .97; if (here) { if (paused) { x.look = 1; x.back = false; } else { const vt = x.v.currentTime; if (!x.back && x.look >= 1 && vt > x.e - 1.05 && !x.v.seeking) x.back = true; if (x.back) { x.look = Math.max(0, x.look - dt / 1.05); if (!x.look) { x.v.currentTime = x.t; x.back = false; } } else if (!x.v.seeking) x.look = Math.min(1, x.look + dt / 1.6); } } else if (!up.has(k) || (k === i + 1 && w.t < .9)) { x.look = k ? 0 : 1; x.back = false; } });
  const intro = paused ? 1 : clamp((now - born) / 2100);
  if (i === 0 && w.t === 0 && intro < 1) { const e = 1 - (1 - intro) ** 2.2; st = {sheets: [{tex: 0, rect: s.r, alpha: ss(.80, 1, e)}], bits: {a: 0, b: 0, ra: push(s.r, 1), rb: s.r, p: .5 + e * .5, mode: 'burst', alpha: ss(0, .25, intro) * (1 - ss(.93, 1, e))}}; }
  else if (i === 0 && w.t === 0 && (P.a || P.b)) { const ra = P.a ? S[P.a].peek : s.r, rb = P.b ? S[P.b].peek : s.r; if (P.k >= 1) st = {sheets: [{tex: P.b, rect: rb, alpha: 1}]}; else st = cross(P.a, ra, P.b, rb, P.k, S[Math.max(0, (P.b || P.a) - 1)].go, 'plain'); }
  else if (i === LAST) st = {sheets: [], bits: {a: LAST - 1, b: LAST - 1, ra: S[LAST - 1].r, rb: S[LAST - 1].r, p: 1, mode: 'vortex', alpha: 1, floor: true}};
  else if (w.t > 0) { const n = S[i + 1]; st = cross(i, push(s.r, 1.05), i + 1, n ? n.r : s.r, w.t, s.go, n && n.in, !n); }
  else {
    const r = push(s.r, 1 + .05 * w.h), sh = {tex: i, rect: r, alpha: 1, from: s.in, to: 'plain', sweep: ss(0, 1, s.look), in: s.lens, box: s.o}; st = {sheets: [sh]};
    const inside = has && fine.matches && Math.abs(mx - r[0] - (s.o[0] - .5) * r[2]) < r[2] * s.o[2] * .56 && Math.abs(my - r[1] - (s.o[1] - .5) * r[3]) < r[3] * s.o[3] * .62;
    const ox = r[0] + (s.o[0] - .5) * r[2], oy = r[1] + (s.o[1] - .5) * r[3], g = inside ? [mx, my] : [ox + r[2] * s.o[2] * .30 * Math.cos(clock * .62), oy + r[3] * s.o[3] * .15 * Math.sin(clock * .93)], k = 1 - Math.exp(-dt * (inside ? 12 : 3)); lx = la < .02 ? g[0] : lerp(lx, g[0], k); ly = la < .02 ? g[1] : lerp(ly, g[1], k);
    const vt = s.v.currentTime; la = lerp(la, (i ? s.look > .92 : intro >= 1 && s.look > .92) && (i || inside) && vt >= s.t - .1 && vt < s.e ? 1 : 0, 1 - Math.exp(-dt * 5)); if (la > .02) sh.lens = [lx, ly, Math.min(VW, VH) * (tall ? .17 : .155) * la * (1 + .06 * Math.sin(clock * 1.7)), ss(0, .5, la)];
  }
  if (w.t > 0 || i === LAST) la = 0;
  hits = hits.filter((h) => clock - h[2] < 2.4).slice(-4);
  E.render(Object.assign(st, {t: clock, hits, ptr: has ? [mx, my] : null, cell: tall ? 9 : clamp(VW / 128, 10, 16), edge: i === 0 && w.t === 0 && !P.a && !P.b ? [.09, .05, .22, .165] : [.09, .05, .17, 0]}));
  const m = Math.round(i + w.t) - 1; if (m !== mark) { mark = m; links.forEach((l, k) => { if (k === m) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); }); }
  if (!paused && now - born > 3000) { frames++; slow += dt; if (frames >= 50) { const f = slow / frames; frames = slow = 0; if (f > 1 / 34 && qual > .5) { qual = Math.max(.5, qual - (f > 1 / 20 ? .3 : .15)); layout(); } } }
  if (!paused || shown !== scrollY || P.k < 1) go();
}
const go = () => { if (!raf && !document.hidden && !dead) raf = requestAnimationFrame(frame); };
addEventListener('scroll', go, {passive: true}); document.addEventListener('visibilitychange', () => { last = performance.now(); go(); });
let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (innerWidth === VW && Math.abs(innerHeight - VH) < 90 && VW < 900) return; layout(); go(); }, 80); });
canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!dead) { dead = true; plain(); } });
still.addEventListener('change', () => { if (still.matches && !dead) { dead = true; plain(); } });
pause.onclick = () => { paused = !paused; press(); go(); };
layout(); document.fonts.ready.then(() => { layout(); go(); }); addEventListener('load', () => { layout(); go(); }); go();
window.__stage = {E, S, where, get q() { return qual; }, get state() { return born ? 1 : 0; }};
})();
