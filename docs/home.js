/* The page is one shot. The layout says where a window belongs on the screen; the camera flies there. */
(() => {
'use strict';
// Keep the current section when the reader changes language. Also works without WebGL.
const localeLinks = [...document.querySelectorAll('.nav a[lang]')];
const gallery = document.getElementById('gallery')
const featured = document.getElementById('work')
const stops = [...document.querySelectorAll('section.s')]
let liveStop = null
function studioFragment() {
  const target = document.getElementById(location.hash.slice(1))
  if (!target?.matches('#work, .feature-project')) return ''
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  return Math.abs(target.getBoundingClientRect().top - margin - padding) <= 2 ? location.hash : ''
}
function syncLanguage() {
  const threshold = innerHeight * .4
  let hash = studioFragment()
  if (!hash && gallery?.getBoundingClientRect().top <= threshold) {
    const target = liveStop || stops.findLast(panel => panel.getBoundingClientRect().top <= threshold)
    if (target) hash = '#' + target.id
  } else if (!hash && featured?.getBoundingClientRect().top <= threshold) {
    const card = [...featured.querySelectorAll('article')].find(item => {
      const bounds = item.getBoundingClientRect()
      return bounds.top <= threshold && bounds.bottom > threshold && bounds.width > innerWidth * .6
    })
    hash = '#' + (card?.id || featured.id)
  }
  for (const a of localeLinks) if (a.hash!==hash) a.hash=hash
}
function linkToFragment() {
  const target = document.getElementById(location.hash.slice(1))
  const hash = target?.matches('section.s, #work, .feature-project') ? location.hash : ''
  for (const a of localeLinks) a.hash=hash
}
linkToFragment()
addEventListener('hashchange',linkToFragment)
for (const a of localeLinks) {
  for (const event of ['pointerenter','focus','pointerdown','click'])
    a.addEventListener(event,syncLanguage)
}
addEventListener('scrollend',syncLanguage)

const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)], root = document.documentElement, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, lerp = (a, b, t) => a + (b - a) * t, bump = (x) => 4 * x * (1 - x);
const still = matchMedia('(prefers-reduced-motion:reduce)'), fine = matchMedia('(hover:hover) and (pointer:fine)');

/* ---- small things: copy, pause, buttons that lean */
const told = document.createElement('div'); told.className = 'sr'; told.setAttribute('role', 'status'); document.body.append(told);
$$('[data-copy]').forEach((b) => { const label = b.textContent; let t; b.addEventListener('click', async () => {
  clearTimeout(t); const src = document.getElementById(b.dataset.copy); let ok = true; try { await navigator.clipboard.writeText(src.textContent.trim()); } catch { const r = document.createRange(); r.selectNodeContents(src); const s = getSelection(); s.removeAllRanges(); s.addRange(r); ok = document.execCommand('copy'); }
  if (ok) { b.textContent = told.textContent = b.dataset.done; hit(.9); t = setTimeout(() => { b.textContent = label; told.textContent = ''; }, 2200); } }); });
if (fine.matches) $$('.btn').forEach((b) => { b.addEventListener('pointermove', (e) => { if (still.matches || paused) return; const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .16}px,${(e.clientY - r.top - r.height / 2) * .28}px)`; }); b.addEventListener('pointerleave', () => { b.style.transform = ''; }); });

/* ---- the lake */
const canvas = $('#lake'), secs = stops, pins = secs.map((s) => $('.pin', s)), wins = $$('.row .w'), count = wins.length, contact = secs.length - 1, sig = $('.sig'), text = $('.sig span').textContent.trim(), phone = matchMedia('(max-width:820px)').matches;
const stacked = matchMedia('(max-width:760px) and (max-aspect-ratio:13/10),(max-aspect-ratio:1/1)');
let E = null, paused = false, dead = true, clock = 0, cam = null;
const hits = [];
if (window.Lake?.FILMS === count && contact === count + 1) {
  try { E = window.Lake(canvas, {relief: phone ? [1280, 1280] : [3072, 1152]}); } catch (e) { console.error(e); }
}
function hit(k, x, z) { if (dead || paused || still.matches) return; hits.push([x ?? cam?.X ?? 0, z ?? .3, clock, .030 * k]); if (hits.length > 6) hits.shift(); }
if (!E) return;
dead = false;
const lakeTransition = canvas.style.transitionProperty;
const {GAP, CARD, HW} = E, MID = (count - 1) / 2 * GAP; let VW = 0, VH = 0, S = [], tops = [], nameKey = '', qual = 1, relief = '';
const box = (e) => { const r = e.getBoundingClientRect(); return {x: r.left, y: r.top, w: r.width, h: r.height, r: r.right, b: r.bottom}; };

function layout() {
  const shoreOffset = root.style.getPropertyValue('--shore-offset');
  root.style.removeProperty('--shore-offset');
  VW = root.clientWidth; VH = canvas.clientHeight; const tr = pins.map((p) => p.style.transform); pins.forEach((p) => { p.style.transform = ''; }); tops = secs.map((s) => s.offsetTop); const port = stacked.matches;
  S = secs.map((s, i) => {
    if (!i) {
      const a = box(wins[0]), b = box(wins[count - 1]), n = box(sig), o = box($('.open', s)), k = a.w / (2 * HW), foot = a.b;
      const cz = port ? 20 : 14, asp = port ? 1.42 : 4.35, nh = Math.max(0, Math.min(n.h, o.y - n.y));
      const pw = Math.min(n.w * (port ? .98 : .86), nh * asp * (port ? 1 : 1.06)), D = (n.y + nh * .5 - foot) / k, rho = clamp(D / (port ? 4.3 : 2.05), .6, 1.15), z = clamp(D / rho, .4, cz * .75), cy = rho * (cz - z), kz = k * cz / (cz - z), ww = pw / kz, wh = ww / (port ? 1.42 : 3.3);
      const room = nh > 46 && n.w > 120, lift = port ? MID - (n.w - pw) / 2 / kz : MID;
      const key = [port, z.toFixed(2), ww.toFixed(2), lift.toFixed(2)].join();
      if (room && key !== nameKey) { nameKey = key; E.name(port ? $$('.sig i').map((e) => e.textContent) : [text], 'Sig', lift, z, [ww, wh], Math.min(380, 1500 / ww)); }
      return {k, X: MID, sx: (a.x + b.r) / 2, foot, cz, cy, dof: 0, focus: 9, calm: null, near: o.y - 6, zmax: port ? z + wh / 2 + .4 : 4.1, wall: o.y - 10, haze: .12, z, gain: .10, horizon: 1.25, key: 1, nm: 1, room: +room};
    }
    const w = box($('.w', s)), t = box($('.say', s)), card = i === contact, k = w.w / (2 * (card ? CARD : HW)), left = t.x < w.x - 20;
    return {k, X: (i - 1) * GAP, sx: w.x + w.w / 2, foot: w.b, cz: 1.95, cy: port ? .52 : .50, dof: port ? .5 : .62, focus: 1.95, calm: port ? null : left ? [t.x + t.w * .72, w.x + w.w * .16] : [t.x - 4, w.r - w.w * .24], near: port ? t.y - 10 : null, zmax: 4.1, wall: port ? t.y - 6 : card ? VH : VH * 1.6, haze: port ? .82 : card ? .55 : .2, z: .5, gain: .17, horizon: .42, key: .88, nm: 0};
  });
  pins.forEach((p, i) => { p.style.transform = tr[i]; });
  if (shoreOffset) root.style.setProperty('--shore-offset', shoreOffset);
  let q = Math.min(2, devicePixelRatio || 1); q = Math.min(q, Math.sqrt((VW < 900 ? 1.5e6 : 3.4e6) / (VW * VH))); q = Math.max(q, .7); const r = port ? (qual > .7 ? [1280, 1280] : [896, 896]) : qual > .7 ? [3072, 1152] : [2048, 768]; if (relief !== r + '') { relief = r + ''; E.relief(...r); } E.size(VW, VH, q, qual > 1 ? qual : Math.max(.5, qual)); dirty = true;
}
// between two stops: the next window travels in a straight line on the screen
function between(a, b, e) {
  const dk = Math.log(b.k / a.k), k = Math.exp(Math.log(a.k) + dk * e) * (1 - (Math.abs(dk) < .5 ? .16 : 0) * bump(e)), w = Math.abs(dk) > .5 ? (k - a.k) / (b.k - a.k) : e, ax = a.sx + (b.X - a.X) * a.k, sx = lerp(ax, b.sx, w), ft = lerp(a.foot, b.foot, w), L = (n) => lerp(a[n], b[n], e), cz = L('cz'), cy = L('cy') * (1 + .22 * bump(e) * (Math.abs(dk) < .5));
  const mn = Math.min(VW, VH) / 2, rx = b.X - (sx - VW / 2) / k, q = (VH - ft) / (cy * k), zn = Math.min(cz * q / (1 + q), L('zmax')) + .02, zf = -.35, hx = VW / 2 / k * 1.04 + .05;
  return {k, X: b.X, rx, cy, cz, foot: ft, f: k / mn * cz, sh: [0, (VH / 2 - ft) / mn + cy * k / mn], ro: [rx, cy, cz], dom: [rx, (zn + zf) / 2, hx, (zn - zf) / 2], zn, side: [hx * .92, hx * 1.3, rx], dof: L('dof') , focus: L('focus'), gain: L('gain'), horizon: L('horizon'), key: L('key'), z: L('z'), wall: L('wall'), haze: L('haze')};
}
const lakeAt = (c, px, py) => { const q = (py - c.foot) / (c.cy * c.k), z = clamp(q > -.9 ? c.cz * q / (1 + q) : .05, .06, c.zn - .05); return [c.rx + (px - VW / 2) * (c.cz - z) / (c.k * c.cz), z]; };

/* ---- the films in the windows */
const films = wins.map(pane => {
  const number = pane.dataset.film;
  if (!number) return null;
  const video = document.createElement('video');
  video.muted = video.loop = video.playsInline = true;
  video.preload = 'none';
  video.src = `film/w${number}${phone ? '-m' : ''}.mp4`;
  return video;
});
const seen = new Array(count).fill(-1), want = new Array(count).fill(0), playing = new Array(count).fill(false);
const cardImage = $('.card img');
cardImage.loading = 'eager';
const poster = Promise.all([...wins.map((w) => $('img', w)), cardImage].map(async (im, i) => {
  await im.decode();
  if (!dead) E.picture(i, im, i === count ? .05 : 0);
})).then(() => true, () => false);
function roll(on) { films.forEach((v, i) => {
  if (!v) return;
  const play = on && Boolean(want[i]);
  if (play === playing[i]) return;
  playing[i] = play;
  if (play) { v.preload = 'auto'; v.play().catch(() => 0); } else v.pause();
}); }
let turn = 0; function thread() { let n = 0; for (let k = 0; k < count && n < 2; k++) { const i = (turn + k) % count, v = films[i]; if (v && want[i] && v.readyState > 1 && v.currentTime !== seen[i]) { seen[i] = v.currentTime; E.picture(i, v); n++; } } turn = (turn + 1) % count; }

/* ---- the hand */
const P = {x: 0, y: 0, on: 0, t: -1e9}, mg = [0, 0, 0]; let over = -1; const lit = new Array(count + 1).fill(1);
addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; P.x = e.clientX; P.y = e.clientY; P.on = 1; P.t = performance.now(); }, {passive: true}); document.addEventListener('pointerleave', () => { P.on = 0; });
addEventListener('pointerdown', (e) => { if (!cam) return; const [x, z] = lakeAt(cam, e.clientX, e.clientY); hit(1, x, z); }, {passive: true});
$$('.row a').forEach((a, i) => { for (const [on, off] of [['pointerenter', 'pointerleave'], ['focus', 'blur']]) { a.addEventListener(on, () => { over = i; hit(.5, i * GAP, .16); }); a.addEventListener(off, () => { if (over === i) over = -1; }); } });
pins.forEach((p, i) => p.addEventListener('focusin', () => {
  if (dead || !open || p.classList.contains('here')) return;
  scrollTo({top: tops[i], behavior: 'instant'});
  us = place().u;
  dirty = true;
  go();
}));

/* ---- one frame */
let raf = 0, last = 0, us = -1, activeSince = 0, dirty = true, frames = 0, slow = 0, tried = false, fixed = false, was = null, wasIn = -1, open = false;   // open: nothing is drawn before the first layout, however early the visitor scrolls or switches tabs
const place = () => { const y = scrollY; let i = 0; while (i < contact - 1 && y >= tops[i + 1]) i++; return {u: i + clamp((y - tops[i]) / (tops[i + 1] - tops[i])), down: Math.max(0, y - tops[contact])}; };
function frame(now) {
  raf = 0; if (!open || dead) return;
  const offset = Math.max(0, tops[0] - scrollY);
  if (offset >= innerHeight) {
    roll(false);
    root.classList.remove('gallery-active', 'landed');
    if (us >= 0) {
      us = wasIn = -1;
      cam = liveStop = null;
      pins.forEach(p => p.classList.remove('here'));
      root.style.removeProperty('--shore-offset');
    }
    dirty = true;
    return;
  }
  root.classList.add('gallery-active');
  const shift = Math.round(offset) + 'px';
  if (root.style.getPropertyValue('--shore-offset') !== shift) root.style.setProperty('--shore-offset',shift);
  const dt = clamp((now - last) / 1000 || .016, .001, .05); last = now;
  const calm = still.matches || paused, {u, down} = place();
  if (us < 0) { us = u; activeSince = now; }
  else if (calm || Math.abs(u - us) < .0004) us = u;
  else us += (u - us) * (1 - Math.exp(-dt * 9));
  if (!calm) { clock += dt; while (hits.length && clock - hits[0][2] >= 4) hits.shift(); }
  const at = calm ? Math.round(us) : us;
  const i = Math.min(contact - 1, Math.floor(at)), e = ss(.06, .94, at - i), a = S[i], b = S[i + 1], c = cam = between(a, b, e);
  c.foot -= down; c.sh[1] += down / (Math.min(VW, VH) / 2);
  const zed = (py) => { const q = (py - down - c.foot) / (c.cy * c.k); return c.cz * q / (1 + q); }, near = (n) => clamp(1 - Math.abs(at - n)), nm = S[0].room * (1 - ss(.10, .62, at));
  // which windows are on the screen, and how much metal still runs over them
  const deep = Math.max(0, c.wall - down - c.foot), wall = [zed(c.wall + 24), zed(c.wall - deep * c.haze)].map((z) => -Math.max(.03, z));
  const rise = films.map((_, n) => { const d = Math.abs(at - n - 1); return at < 1 ? (n ? 1 - ss(.42, .92, at) : 1) : 1 - ss(.40, .96, d); }).concat(ss(contact - .64, contact - .06, at));
  const film = films.map((_, n) => { const d = Math.abs(at - n - 1); return at < 1 ? (n ? ss(.30, .70, at) : 0) : ss(.12, .72, d); }).concat(0);
  for (let n = 0; n < count; n++) {
    const x = VW / 2 + (n * GAP - c.rx) * c.k, h = HW * c.k;
    want[n] = +(x + h > -40 && x - h < VW + 40 && rise[n] > .02 && !document.hidden);
    lit[n] += ((over < 0 || at > .3 ? 1 : over === n ? 1.12 : .34) - lit[n]) * (1 - Math.exp(-dt * 7));
  }
  const step = Math.round(us); if (step !== wasIn) { if (wasIn >= 0 && step > 0) hit(1.1, (step - 1) * GAP, .12); wasIn = step; }
  // the magnet: the hand when there is one, otherwise it wanders
  const idle = now - P.t > 5000 || !P.on || !fine.matches, wander = () => { const s = clock; if (e < .5 ? a.nm : b.nm) return [MID + 3.1 * Math.sin(s * .31 + 1.2), c.z + .42 * Math.sin(s * .47), .72 + .2 * Math.sin(s * .8)]; return [(e < .5 ? a.X : b.X) + .62 * Math.sin(s * .43 + 1), .36 + .16 * Math.sin(s * .61), .8 + .18 * Math.sin(s * .9)]; }, to = idle ? wander() : [...lakeAt(c, P.x, P.y), 1], sp = 1 - Math.exp(-dt * (idle ? 1.6 : 11));
  mg[0] += (to[0] - mg[0]) * sp; mg[1] += (to[1] - mg[1]) * sp; mg[2] += ((calm ? 0 : to[2]) - mg[2]) * (1 - Math.exp(-dt * 4));
  const wx = (px) => c.rx + (px - VW / 2) * (c.cz - .45) / (c.k * c.cz), quiet = [], shore = []; for (const [q, w] of [[a, 1 - e], [b, e]]) { if (q.calm) quiet.push([wx(q.calm[0]), wx(q.calm[1]), w]); if (q.near) shore.push([zed(q.near) - (q.nm ? 1.5 : .22), zed(q.near) - (q.nm ? .25 : -.04), w]); }
  const ft = films.map((_, n) => (at < 1 ? lerp(.055, n ? .02 : .13, ss(.2, 1, at)) : .13 * near(n + 1)) * rise[n] * (over === n && at < .3 ? 2 : 1)).concat(.035 * rise[count]);
  if (!calm || dirty || at !== frame.at) { E.step(calm ? 1 / 60 : dt, {clock, dom: c.dom, gain: c.gain, name: nm, nameLow: .014 + .05 * bump(clamp(nm)), nameHigh: .14 + .12 * bump(clamp(nm)), foot: ft, mag: mg, reach: lerp(.10, .055, clamp(at)), hits, calm: quiet, near: shore}); }
  if (!calm) thread(); roll(!calm);
  if (!calm || dirty || at !== frame.at || down !== frame.d) {
    E.render({t: clock, ro: c.ro, f: c.f, sh: c.sh, pitch: 0, dom: c.dom, name: nm, nameH: .15, rise, lit, film, key: c.key, horizon: c.horizon, warm: .6, lamp: [mg[0], mg[1], lerp(.9, .34, clamp(at))], heat: 0, flow: lerp(.0030, .0024, clamp(at)), rough: .02, hits, fade: [-1.2, -.1, wall[0], wall[1]], side: c.side, dof: qual < .7 ? 0 : c.dof, focus: c.focus}); dirty = false; frame.at = at; frame.d = down;
    pins.forEach((p, n) => { const d = at - n, o = 1 - ss(.08, .34, Math.abs(d)), x = calm ? 0 : -Math.sign(d) * ss(.06, .5, Math.abs(d)) * Math.min(140, VW * .09) * (n || d < 0 ? 1 : 0), y = n === contact ? -down : n ? 0 : -ss(.04, .6, d) * VH * .12; p.style.opacity = o.toFixed(3); p.style.transform = o > 0 ? `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)` : ''; p.classList.toggle('here', o > .5); });
    liveStop = secs[step];
    root.classList.toggle('landed', at > contact - .015);
  }
  // slow machines get fewer pixels, fast ones a few more. If fewer pixels do not help, something else is slow: give them back
  if (!calm && now - activeSince > 2800) { frames++; slow += dt; if (frames >= (slow > 1.6 ? 12 : 50)) { const f = slow / frames; frames = slow = 0; if (was && f > was.f * .88) { qual = was.q; was = null; fixed = true; layout(); } else if (f > 1 / 40 && qual > .4 && !fixed) { was = {q: qual, f}; qual = Math.max(.4, f > 1 / 20 ? qual * .6 : qual - .2); tried = true; layout(); } else if (!tried && f < 1 / 54 && (devicePixelRatio || 1) < 1.6 && VW > 900) { tried = true; qual = 1.4; layout(); } } }
  if (!calm) go();
}
const go = () => { if (open && !raf && !document.hidden && !dead) raf = requestAnimationFrame((t) => safe(() => frame(t))); };
const resetButtons = () => $$('.btn').forEach((b) => { b.style.transform = ''; });
addEventListener('scroll', go, {passive: true});
document.addEventListener('visibilitychange', () => { last = performance.now(); if (document.hidden) roll(false); go(); });
still.addEventListener('change', () => { if (still.matches) { roll(false); resetButtons(); } dirty = true; go(); });
let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (open && !dead) { safe(layout); go(); } }, 60); });
const pb = $('.nav button'); pb.addEventListener('click', () => {
  if (dead || still.matches) return;
  paused = !paused; root.classList.toggle('paused', paused); pb.setAttribute('aria-label', paused ? pb.dataset.play : pb.dataset.pause);
  if (paused) { roll(false); resetButtons(); }
  dirty = true; go();
});
const off = () => {
  if (dead) return;
  const section = open && scrollY >= tops[0] && secs[Math.round(place().u)];
  dead = true;
  liveStop = null;
  if (root.classList.contains('live')) canvas.style.transitionProperty = lakeTransition;
  root.classList.remove('live', 'landed', 'paused', 'gallery-active');
  root.style.removeProperty('--shore-offset');
  pins.forEach((p) => { p.style.opacity = p.style.transform = ''; p.classList.remove('here'); });
  roll(false);
  if (section) section.scrollIntoView({behavior: 'instant'});
};
const safe = (f) => { try { f(); } catch (e) { console.error(e); off(); } };   // if anything goes wrong the plain page shows, never a black one
canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); off(); });

(async () => {
  try { await Promise.race([document.fonts.load('400 100px Sig', text), new Promise((r) => setTimeout(r, 2500))]); } catch {}
  if (!await poster) { off(); return; }
  const deadline = performance.now() + 8000;
  while (!dead && !E.ready()) { if (E.failed || performance.now() > deadline) { off(); return; } await new Promise((r) => setTimeout(r, 30)); }
  if (dead) return;
  const anchor = document.getElementById(location.hash.slice(1));
  // Only lake sections change geometry; the studio keeps the browser's scroll position.
  const keep = secs.includes(anchor) ? anchor : secs.findLast(s => s.offsetTop <= scrollY);
  // The shore offset reveals the lake as it enters the viewport.
  canvas.style.transitionProperty = 'none';
  root.classList.add('live'); safe(layout); if (dead) return;
  open = true;
  if (keep) keep.scrollIntoView({behavior: 'instant'});
  last = performance.now();
  if (!document.hidden) safe(() => frame(last));
})().catch((e) => { console.error(e); off(); });
document.fonts.ready.then(() => { if (open && !dead) { safe(layout); go(); } });
window.__lake = {E, layout, frame, jump() { if (!open || dead) return; if (raf) cancelAnimationFrame(raf); us = place().u; dirty = true; safe(() => frame(performance.now())); }, get state() { return {us, cam, qual, S, tops, live: E.live, top: E.top, want, clock}; }};
})();
