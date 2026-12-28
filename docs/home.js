/* The name is rendered in its own surface. Catalog films play within their rows. */
(() => {
'use strict';

const {$, $$, root, still} = PAGE;
const viewfinder = $('.viewfinder');
const surface = $('.scope-chamber');
const canvas = $('#metal');
const pause = $('.nav button');
const films = $$('video[data-film]').map((v) => ({v, poster: v.poster}));
const engineFilms = films.map(({v, poster}, index) => ({v: index ? v.cloneNode(true) : v, poster}));
const NAME = 0, WIN = 1, PAN = 2, GATES = 3, REC = 4;
const seen = new Set();
if (matchMedia('(max-width:820px)').matches) films[GATES].v.poster = 'media/gates-m.webp';
let stage, paused = false, fallback = false;

function syncMedia() {
  for (const {v} of films) {
    const active = !paused && !still.matches && !document.hidden && seen.has(v);
    const useVideo = v !== films[NAME].v || (fallback && viewfinder.dataset.view === 'signature');
    if (!active || !useVideo) {
      if (useVideo || fallback) v.pause();
      continue;
    }
    if (!v.dataset.ready) {
      for (const source of $$('source', v)) source.src = source.dataset.src;
      v.dataset.ready = '1';
      v.load();
    }
    v.play().catch(() => {});
  }
}

// The rooms are stacked: a room that another one covers is still "on screen" for an observer, so go by the anchors.
const nav = $('.nav'), hello = $('#contact'), rooms = $$('.room').map((el) => ({el, mark: document.getElementById(el.dataset.anchor), v: $('video', el)}));
let was = '', due = 0;
function locate() {
  due = 0;
  const h = innerHeight, on = new Set(scrollY < h * .9 ? [films[NAME].v] : []);
  for (const {mark, v} of rooms) { const y = mark.getBoundingClientRect().top; if (y < h * .92 && y > -h * .96) on.add(v); }
  nav.classList.toggle('dark', hello.getBoundingClientRect().top < 32);
  const key = films.map(({v}) => +on.has(v)).join('');
  if (key === was) return;
  was = key; seen.clear(); on.forEach((v) => seen.add(v)); syncMedia();
}
const ask = () => { if (!due) due = requestAnimationFrame(locate); };
addEventListener('scroll', ask, {passive: true}); addEventListener('resize', ask); locate();

function stop(useFallback) {
  fallback = useFallback;
  syncMedia();
}

viewfinder.addEventListener('scopechange', () => {
  stage?.wake?.();
  syncMedia();
});
document.addEventListener('visibilitychange', syncMedia);
still.addEventListener('change', syncMedia);
pause.addEventListener('click', () => {
  paused = !paused;
  stage?.pause?.(paused);
  root.classList.toggle('paused', paused);
  pause.setAttribute('aria-label', paused ? pause.dataset.play : pause.dataset.pause);
  syncMedia();
});

const BOX = [240, 460, 2320, 960];
const FEET = [[355, 906], [600, 858], [880, 858], [1141, 850], [1359, 852], [1561, 850], [1689, 850], [1956, 906], [2126, 852]];
const PART = [.50, .66, .56, .48, .68, .55, .50, .68, .38];
let N, m, PK, A, seeds;
const peek = {k: 0, want: 0, now: 0, old: 0, mix: 1};

function layout(H) {
  const {VW, VH, C, frameOf} = H;
  const cx = VW * .5;
  const cy = VH * .46;
  const u = Math.max(.06, Math.min(VW * .945, VH * 2.95) / 1934);
  m = H.m = C(u / .48, .5, 1.2);
  N = {u, cx, w: 2560 * u, x: cx - 1281 * u, y: cy - 742 * u};
  N.floor = N.y + 930 * u;
  const ph = Math.max(18, Math.min(VH * .34, VW * .245));
  PK = frameOf(cx, cy, ph / .5625, ph, Math.max(6, ph * .055), m);
  A = Math.min(152 * m, PK.hw * .55);
}

/* the first drop, the ring on the water, the letters */
function intro(o, t, H) {
  const {C, L, S, out} = H, cx = N.cx, F = N.floor, r = 30 * m; if (t < .85) { const v = C((t - .1) / .75), y = L(-80, F - r, v * v); if (v > 0) o.link(cx, y - r * (.9 + 2.6 * v), cx, y, r * .04, r * .42, r); return; }
  const e = out((t - .85) / 1.25), half = e * 975 * N.u, w = L(r * .95, 5.5 * m, Math.sqrt(e)) * (1 - S(1.75, 2.5, t)); if (w > .1) o.link(cx - half, F, cx + half, F, w * .16, w, w * .16); o.ripple(cx, t - .85, 1.5); if (t < 1.5) { const a = (t - .85) / .5; o.link(cx, F, cx, F - r * 2.6 * Math.sin(Math.PI * C(a)), r * 1.1 * (1 - C(a)), r * .16 * (1 - 2.4 * C(a)), r * .42 * (1 - C(a) ** 2)); }
  FEET.forEach(([X, Y], i) => { const z = .72 + PART[i] * .6 + (i % 3) * .1, d = 1.18 + Math.abs(X - 1281) * .55 / 620, a = S(d - .22, d + .1, t), c = S(d + .26, d + .78, t); const x = N.x + X * N.u, e0 = S(d - .34, d, t) * (1 - S(d + .5, d + 1.05, t)); if (e0 > .01) o.drop(x, F, 13 * m * z * e0, 0, 2.3, .55); if (a > 0 && c < 1) o.link(x, F, x, L(F, N.y + (Y - 6) * N.u, a), 19 * m * z * (1 - c), L(11 * m * z, -8 * m, c), 10 * m * z * (1 - c)); });
}
const BURST = 4.15, FEW = new Set([1, 4, 7]);                                 // when the first screen is disturbed, and which letters
const glyph = (s, H, front, melted, sag, thin, ghost) => { s.glyph = {x: N.x, y: N.y, w: N.w, front, melt: melted, thin, ghost, fall: sag}; };

/* pointing at a project: the letters drain to the floor, run together, and stand up again as a frame with that project in it */
const PEEK = [null, [WIN, null], [PAN, null], [GATES, null], [REC, [1280, 676, 860]]];
function turn(o, H) {
  const {C, L, S} = H, s = o.s, k = peek.k, F = L(N.floor, PK.floor, S(.22, .76, k));
  s.k = 34 * m;
  const a = 1 - S(0, .10, k);
  s.floor = {y: F, k: 1, fade: H.VH * (H.wide ? .042 : .055)};
  if (k < .44) glyph(s, H, k > .06 ? 990 - 1060 * S(.05, .42, k) : 1600, .35 * S(.05, .4, k), 0, 10 * S(.06, .4, k), a > 0 ? S(.35, 1, a) : 0); if (a > 0 && H.got[NAME] >= 0) s.a = {i: NAME, alpha: a, rect: [N.x, N.y, N.w, N.w * 1340 / 2560]};
  const near = S(.30, .54, k), half = L(960, 40, near) * N.u, w = L(7 * m, 40 * m, near) * S(.10, .30, k) * (1 - S(.52, .60, k)); if (w > .3) o.link(N.cx - half, F, N.cx + half, F, w * .3, w, w * .3);
  FEET.forEach(([X, Y], i) => { const t = S(.06 + i % 3 * .03, .22 + i % 3 * .03, k), kb = .335 + (i * 5 % 9) * .012, after = C((k - kb) / .10), x0 = N.x + X * N.u, y0 = N.y + (Y - 6) * N.u; if (t > .02 && after < 1) Goo.thread(o, x0, y0, L(x0, N.cx, near * .6), L(y0 + 4, F, t), 12 * m * t, 13 * m * t, S(.20, kb, k), after, {ink: 1, rest: 20 * m, neck: [.36, .62, .42, .58, .34, .66, .45, .6, .38][i], beads: 1, home: 1}); });
  if (k > .48) { const lit = H.rise(o, PK, C((k - .48) / .52), Math.min(A * .62, PK.hh * .5) * S(.48, .56, k)), now = PEEK[peek.now], old = PEEK[peek.old]; if (lit > 0 && now) { if (old && peek.mix < 1) { s.a = H.pane(PK, old[0], lit, old[1]); s.b = H.pane(PK, now[0], peek.mix * lit, now[1]); } else s.b = H.pane(PK, now[0], lit, now[1]); } }
}

for (const [i, anchor] of $$('.idx a').entries()) {
  const on = () => { peek.want = i + 1; stage?.wake?.(); };
  const off = () => { if (peek.want === i + 1) peek.want = 0; };
  anchor.addEventListener('pointerenter', (event) => { if (event.pointerType !== 'touch') on(); });
  anchor.addEventListener('pointerleave', off);
  anchor.addEventListener('focus', () => { if (anchor.matches(':focus-visible')) on(); });
  anchor.addEventListener('blur', off);
}

function build(o, H) {
  const {C, S, clock: t, dt} = H, s = o.s;
  if (peek.want && peek.k >= .97 && peek.mix >= 1 && peek.want !== peek.now) {
    peek.old = peek.now;
    peek.now = peek.want;
    peek.mix = 0;
  }
  if (peek.want && peek.k < .5) peek.now = peek.want;
  peek.mix = Math.min(1, peek.mix + dt / .7);
  peek.k = t > 3.7 ? C(peek.k + (peek.want ? 1 : -1) * dt / (peek.want ? 1.15 : .95)) : 0;
  if (peek.k > 0) {
    turn(o, H);
    if (peek.now) s.warm = [PEEK[peek.now][0]];
    return peek.k > .97 ? H.nearFrame(PK, H.P.x, H.P.y) : null;
  }

  peek.old = 0;
  peek.mix = 1;
  const full = S(2.95, 3.7, t) * (H.got[NAME] >= 0 ? 1 : 0);
  s.k = 15 * m;
  s.glow = Math.min(15, 20 * N.u);
  s.floor = {y: N.floor, k: .84, fade: H.VH * .15};
  if (t > 1.1) {
    const front = (t - 1.3) * 620;
    glyph(s, H, front < 960 ? front : 1600, 0, 0, 0, S(.35, 1, full));
  }
  if (full > 0) s.a = {i: NAME, alpha: full, rect: [N.x, N.y, N.w, N.w * 1340 / 2560]};

  const warp = (X, Y) => [N.x + X * N.u, N.y + Y * N.u];
  const burst = t - BURST;
  if (seeds && burst > 0 && burst < Goo.END + .1) {
    s.spikes += Goo.burst(o, seeds, burst, H, {N, m, warp, power: .74, pick: (q) => FEW.has(q.n), sweep: .05, reach: 58});
  }
  if (seeds && t > BURST + Goo.END) s.spikes += Goo.reach(o, seeds, N, H, dt, full > .99);
  if (t < 3.7) intro(o, t, H);
  if (t > 6.4) {
    const cycle = (t - 6.4) / 5.6;
    const [X, Y] = FEET[[7, 0, 8, 5, 2][Math.floor(cycle) % 5]];
    H.drip(o, N.x + X * N.u, N.y + (Y + 4) * N.u, N.floor, 13 * m, (cycle % 1) * 5.6 - .4);
  }
  s.warm = [NAME];
  const near = H.nearName(N, BOX, H.P.x, H.P.y);
  if (near) near.bare = true;
  return near;
}

if (typeof Liquid !== 'function' || !window.Goo) {
  stop(true);
  return;
}

stage = Liquid({
  canvas,
  surface,
  films: engineFilms,
  shape: {src: 'media/name-shape.png', box: BOX, d: 60, T: 1600},
  active: () => viewfinder.dataset.view === 'signature',
  layout,
  build,
  plain: () => stop(true),
  start: (H) => {
    seeds = Goo.seeds(H.sdf, BOX, 1);
    if (!H.Q.has('t')) H.clock = 3.7;
    if (paused) H.pause(true);
  }
});
})();
