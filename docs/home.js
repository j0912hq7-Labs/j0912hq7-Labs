/* home.js: five things and the metal between them. Name, window, screen, nine frames, record, and a still pool at the end.
   The metal is quiet and silver until something disturbs it; then black runs out of it, stabs, shivers, and crawls back in.
   Every change moves differently: heavy drops, one long pull along the floor, frames peeling apart, frames closing into one drop, and a pour. */
(() => {
'use strict';
const {$, $$, root, still, arrive} = PAGE;
const vids = $$('video[data-film]'), secs = $$('.s'), says = secs.map((s) => $('.say', s)), pause = $('.nav button'), links = $$('.nav .far');
const signature = $('.signature-frame');
const viewfinder = $('.viewfinder');
let heroFits = true;
const press = (on) => { pause.setAttribute('aria-label', on ? pause.dataset.play : pause.dataset.pause); root.classList.toggle('paused', on); };

/* ---- without the engine: a plain column of films, or stills when motion is unwelcome */
let column = false;
const plain = (H) => {
  if (column) return; column = true; for (const e of [...says, $('.hello img'), $('.hello .foot')]) if (e) { e.style.opacity = e.style.pointerEvents = ''; } says.forEach(arrive);
  let off = H ? H.paused : false; const get = (v) => { if (!v.dataset.ready) { v.dataset.ready = 1; $$('source', v).forEach((s) => { s.src = s.dataset.src; }); v.load(); } };
  const sync = () => vids.forEach((v) => { if (v.dataset.seen === '1' && !off && !document.hidden && !still.matches) { get(v); v.play().catch(() => 0); } else v.pause(); });
  const seen = new IntersectionObserver((es) => { es.forEach((e) => { e.target.dataset.seen = e.isIntersecting ? '1' : '0'; }); sync(); }, {threshold: .12}); vids.forEach((v) => seen.observe(v));
  const tint = () => { const r = $('#dove').getBoundingClientRect(); root.classList.remove('half'); tone(r.top < 40 && r.bottom > 40); }; addEventListener('scroll', tint, {passive: true}); tint();      // the bar on top takes the colour of the chapter under it
  document.addEventListener('visibilitychange', sync); still.addEventListener('change', sync); pause.onclick = () => { off = !off; press(off); sync(); };
};

/* ---- the scenes */
const BOX = [240, 460, 2320, 960], FEET = [[355, 906], [600, 858], [880, 858], [1141, 850], [1359, 852], [1561, 850], [1689, 850], [1956, 906], [2126, 852]];
const LATE = [.03, .06, .00, .075, .02, .055, .01, .04, .07], GROUP = [0, 0, 0, 1, 1, 1, 2, 2, 2], PART = [.50, .66, .56, .48, .68, .55, .50, .68, .54], SHARE = [.17, .53, .30], HANG = [.98, 1.42, 1.10], KR = [.388, .345, .415], KE = [.540, .475, .585];   // three drops that are not alike: size, how low they hang, when they let go
const NEST = [[1280, 534, 756, 462], [1278, 602, 656, 392], [1280, 652, 582, 342], [1280, 692, 524, 302]], DISC = [1280, 676, 578, 470];   // where things sit inside their 2560 x 1340 films
const LABEL = [DISC[2] / 2560, DISC[3] / 1340, 1.2], NAME = 0, WIN = 1, PAN = 2, GATES = 3, REC = 4;
let TUNNEL, N, R1, R2, R3, D, G, PK, A, m, tops = [], hs = [], pool, ends = [], begins = [], spans = [], seeds = null; const grown = [], peek = {k: 0, want: 0, now: 0, old: 0, mix: 1}; 
const film = (k) => ({v: vids.find((v) => v.dataset.film === k), poster: vids.find((v) => v.dataset.film === k).getAttribute('poster')});

function layout(H) {
  const {VW, VH, wide, C, frameOf} = H;
  const art = signature.getBoundingClientRect();
  const stage = says[0].getBoundingClientRect();
  heroFits = says[0].scrollHeight <= says[0].clientHeight + 1;
  const artWidth = art.width;
  const artHeight = art.height;
  const cx = art.left - stage.left + artWidth * .5;
  const cy = art.top - stage.top + artHeight * .44;
  const u = Math.max(.1, Math.min(artWidth * .91, artHeight * 2.95) / 1934);
  m = H.m = C(u / .48, .5, 1.2);
  N = {u, cx, w: 2560 * u, x: cx - 1281 * u, y: cy - 742 * u};
  N.floor = N.y + 930 * u;
  const hw = wide ? Math.min(VW * .275, VH * .68) : VW * .435, tb = Math.max(6.5, hw * .032), hh = hw * .5625, top = 66, midY = wide ? VH * .485 : Math.max(hh + tb + top, VH * .30);
  R1 = frameOf(wide ? VW * .335 : VW / 2, midY, hw, hh, tb, m); R2 = frameOf(wide ? VW * .665 : VW / 2, midY, hw, hh, tb, m);
  const gw = wide ? hw * .97 : hw, gh = gw * .611; R3 = frameOf(wide ? VW * .335 : VW / 2, wide ? midY : Math.max(gh + tb + top, VH * .30), gw, gh, tb, m);
  const k = gw / NEST[0][2]; TUNNEL = [NEST[0][0], NEST[0][1], (gw - tb * .9) / k]; G = NEST.map(([x, y, w, h], j) => ({cx: R3.cx + (x - 1280) * k, cy: R3.cy + (y - NEST[0][1]) * k, hw: w * k, hh: h * k, tube: j ? Math.max(2.2, 7.5 * k) : tb, corner: j ? 84 * k : R3.corner}));
  const dw = wide ? Math.min(VW * .245, VH * .47) : Math.min(VW * .40, VH * .235), dk = dw / DISC[2]; D = {cx: wide ? VW * .665 : VW / 2, cy: wide ? VH * .49 : DISC[3] * dk + top + 14, hw: dw, hh: DISC[3] * dk, k: dk}; D.rect = [D.cx - DISC[0] * dk, D.cy - DISC[1] * dk, 2560 * dk, 1340 * dk];
  A = Math.min(152 * m * (wide ? 1 : .86), hw * .40);
  const ph = Math.max(18, Math.min(artHeight * .34, artWidth * .245));
  PK = frameOf(cx, cy, ph / .5625, ph, Math.max(6, ph * .055), m);
  snap.pull = 0; snap.peel = null; tops = secs.map((s) => s.offsetTop / VH); hs = secs.map((s) => s.offsetHeight / VH); ends = tops.slice(1); spans = ends.map((e, i) => i ? 1.38 : Math.min(1.70, e - .06)); begins = ends.map((e, i) => e - spans[i]);
  pool = {h: VH * (wide ? .70 : .715), x: wide ? VW * .665 : VW * .5}; pool.y = pool.h + VH * .141;
  root.style.setProperty('--u1', Math.round(R1.floor + 22 * m + 8) + 'px'); root.style.setProperty('--u3', Math.round(R3.floor + 22 * m + 8) + 'px'); root.style.setProperty('--u4', Math.round(D.cy + D.hh + 26) + 'px');
}

/* the first drop, the ring on the water, the letters */
function intro(o, t, H) {
  const {C, L, S, out} = H, cx = N.cx, F = N.floor, r = 30 * m; if (t < .85) { const v = C((t - .1) / .75), y = L(-80, F - r, v * v); if (v > 0) o.link(cx, y - r * (.9 + 2.6 * v), cx, y, r * .04, r * .42, r); return; }
  const e = out((t - .85) / 1.25), half = e * 975 * N.u, w = L(r * .95, 5.5 * m, Math.sqrt(e)) * (1 - S(1.75, 2.5, t)); if (w > .1) o.link(cx - half, F, cx + half, F, w * .16, w, w * .16); o.ripple(cx, t - .85, 1.5); if (t < 1.5) { const a = (t - .85) / .5; o.link(cx, F, cx, F - r * 2.6 * Math.sin(Math.PI * C(a)), r * 1.1 * (1 - C(a)), r * .16 * (1 - 2.4 * C(a)), r * .42 * (1 - C(a) ** 2)); }
  FEET.forEach(([X, Y], i) => { const z = .72 + PART[i] * .6 + (i % 3) * .1, d = 1.18 + Math.abs(X - 1281) * .55 / 620, a = S(d - .22, d + .1, t), c = S(d + .26, d + .78, t); const x = N.x + X * N.u, e0 = S(d - .34, d, t) * (1 - S(d + .5, d + 1.05, t)); if (e0 > .01) o.drop(x, F, 13 * m * z * e0, 0, 2.3, .55); if (a > 0 && c < 1) o.link(x, F, x, L(F, N.y + (Y - 6) * N.u, a), 19 * m * z * (1 - c), L(11 * m * z, -8 * m, c), 10 * m * z * (1 - c)); });
}
const BURST = 4.15, FEW = new Set([1, 4, 7]);                                 // when the first screen is disturbed, and which letters
const glyph = (s, H, front, melted, sag, thin, ghost) => { s.glyph = {x: N.x, y: N.y, w: N.w, front, melt: melted, thin, ghost, fall: sag}; };

/* 1. the name breaks out in black barbs from left to right, shivers, loses its strength all at once, hangs in threads, falls as three heavy drops, runs into one pool; the black slides off and a frame climbs out of it */
const FIRE = [[.016, 0], [.050, .18], [.088, .25], [.138, .47], [.320, 1.35], [.352, Goo.END]], fire = Goo.knots(FIRE), melt = Goo.knots([[.118, 0], [.135, .02], [.405, .335], [1, 1]]);
const sagOf = (X, melted) => 1 + melted * (.10 + .34 * (Math.sin(X * .0123 + 1.7) * .5 + .5) * (Math.sin(X * .0291 + 4.1) * .5 + .5));
function drops(o, k0, H) {
  const {C, L, S} = H, k = melt(k0), T = fire(k0), R = R1, F = R.floor, bx = R.cx, sum = [0, 0, 0], cx = [0, 0, 0], low = [0, 0, 0], foot = [], sagK = .8 * S(.10, .34, k), melted = S(.02, .34, k), s = o.s, front = k > .05 ? 990 - 1060 * C((k - .05) / .28) ** 1.35 : 1600;
  s.k = L(15, 42, S(.10, .24, k)) * m; if (k <= .335) glyph(s, H, front, melted, sagK, 22 * S(.06, .30, k), 0);
  const warp = (X, Y) => [N.x + (X - melted * 7 * Math.sin(Y * .021 + X * .006)) * N.u, N.y + (BOX[1] + (Y - BOX[1]) * sagOf(X, melted) + 70 * sagK ** 2) * N.u];
  if (seeds && k <= .335) s.spikes = Goo.burst(o, seeds, T, H, {N, m, warp, front, sweep: .055, reach: 132, keep: true, stir: H.stir});
  FEET.forEach(([X, Y], i) => { const [x, y] = warp(X, Y), j = GROUP[i]; foot[i] = [x, y]; cx[j] += x / 3; low[j] = Math.max(low[j], y); });
  o.ink = 1; const rj = SHARE.map((v) => A * Math.sqrt(v)); for (let j = 0; j < 3; j++) cx[j] = L(cx[j], bx, .16);
  const land = (j, r) => { const kl = KR[j] + .085, a = k - kl, go = S(kl + .012, KE[j], k), w = S(.70, 1, go), sq = .30 * Math.exp(-a * 30) * Math.sin(a * 62), sy = L(L(1, .80, S(0, .03, a)) - sq, .66, go); return {a, w, sy, sx: 1 / Math.sqrt(sy), x: L(cx[j], bx, go), y: F - r * sy, r}; };        // a drop once it has landed: flatter, on its way to the pool
  const where = (j) => { const r = rj[j] * .99; if (k >= KR[j] + .085) return land(j, r); const yh = low[j] + rj[j] * HANG[j], v = C((k - KR[j]) / .085); return {x: cx[j], y: L(yh, F - r, v * v), r, sx: 1, sy: 1}; };                  // the three heavy drops, for the threads between them
  const edge = (p, q) => { const l = Math.hypot(q.x - p.x, q.y - p.y) || 1, R = p.r / Math.hypot((q.x - p.x) / l / p.sx, (q.y - p.y) / l / p.sy), e = Math.max(R * .5, R - 27 * m) / l; return [p.x + (q.x - p.x) * e, p.y + (q.y - p.y) * e]; };
  FEET.forEach((_, i) => {
    const j = GROUP[i], [x, y] = foot[i], kb = .05 + LATE[i] * .8, a = S(kb, kb + .20, k), v = S(kb + .10, .33 + LATE[i] * .15, k), r0 = rj[j] * PART[i], w = S(.62, 1, v); if (a <= 0) return;
    const yh = low[j] + rj[j] * HANG[j], X = L(x, cx[j], v), Y1 = L(y + r0 * (-.5 + 1.15 * a), yh, v), r = r0 * (.22 + .78 * a) * S(0, .25, a); sum[j] += r0 * r0 * w;
    if (w < .995) o.drop(X, Y1, r * Math.sqrt(1 - w));
    const snap = .52 + (i * 5 % 9) * .028, after = C((v - snap) / (1 - snap)), l = Math.hypot(X - x, Y1 - y), q = S(.12, .95, after); if (v < 1 && l > 2) Goo.thread(o, L(x, X, q), L(y - 5 * m, Y1, q), X, Y1, 15 * m * a * (1 - S(.75, 1, after)), r * .50, C(v / snap) ** 1.5, after, {rest: 20 * m, neck: [.36, .64, .58, .40, .66, .34, .61, .38, .63][i], beads: 2, home: 1});
  });
  if (k > .262 && k < .56) for (const [a, b, at] of [[1, 0, .392], [1, 2, .416]]) {                                        // a tongue creeps out of the big drop, sticks to its neighbour, is stretched thin and lets go off its middle
    const pa = where(a), pb = where(b), [x0, y0] = edge(pa, pb), [x1, y1] = edge(pb, pa), go = S(.262, .304, k), pull = S(.304, at, k), after = C((k - at) / .10), sag = m * (5 + 44 * (1 - pull) ** 1.3);
    if (go < 1) { const q = Math.max(go, .02), r = 17 * m * S(0, .3, go); const xi = L(pa.x, x0, .5), yi = L(pa.y, y0, .5); if (r > .8) o.thread(xi, yi, (x1 - xi) * L(.12, 1, q), (y1 - yi) * L(.12, 1, q), {r: r * 1.5, mid: r * .55, r2: r * .5, ink: 1, k: r * 2, bead: r * .62, by: sag * q * q}); continue; }
    const r = 36 * m * (1 - .5 * pull) * (1 - S(.7, 1, after)); Goo.thread(o, x0, y0, x1, y1, r, r, pull, after, {rest: 40 * m, neck: b ? .62 : .60, sag, beads: 3});
  }
  let p2 = 0, jig = 0; [1, 0, 2].forEach((j, n) => {
    const r = Math.sqrt(sum[j]), yh = low[j] + rj[j] * HANG[j], kr = KR[j], kl = kr + .085, ke = KE[j]; if (!r) return;
    const lumps = (x, y, q) => { for (let i = 0; i < 3; i++) { const an = j * 1.9 + i * 2.2 + k * (i ? 7 : -5), z = r * .50 * q; if (q > .02) o.drop(x + Math.cos(an) * r * .52, y + Math.sin(an) * r * .46, r * .56 + z * [.16, .06, .22][i]); } };
    if (k < kr) { o.drop(cx[j], yh, r * .97, 0, L(1, .94, S(.30, kr, k)), L(1, 1.07, S(.30, kr, k))); lumps(cx[j], yh, 1); return; }
    if (k < kl) { const v = (k - kr) / .085, y = L(yh, F - r, v * v); const up = Math.sin(Math.PI * v ** .7); o.drop(cx[j], y, r * .97, 0, L(.94, 1, v) - .05 * up, L(1.07, 1, v) + .08 * up); lumps(cx[j], y, 1 - v); return; }
    const {a, w, sy, x} = land(j, r), rr = r * Math.sqrt(1 - w); p2 += r * r * w; o.ripple(cx[j], a * 8, 1.1); if (k > ke) jig -= .045 * Math.exp(-(k - ke) * 30) * Math.sin((k - ke) * 58);
    o.ink = 1 - .55 * S(kl + .02, ke + .03, k); if (w < .995) o.drop(x, L(F - rr * sy, F - r * .7, w), rr, 0, 1 / Math.sqrt(sy), sy); o.ink = 1;
  });
  const p = Math.sqrt(p2), early = k < .235; let lit = 0; o.ink = 1 - S(.49, .655, k); if (k < .624) { const sy = .66 + jig; o.drop(bx, F - p * sy, p, 0, 1 / Math.sqrt(sy), sy); } else lit = H.rise(o, R, C((k - .624) / .345), p, jig); o.ink = 0;
  if (lit > 0) s.b = H.pane(R, WIN, lit); s.mirror = .94 * S(.46, .56, k) * (1 - S(.65, .72, k)); if (s.mirror > 0 && !s.b) s.b = H.pane(R, WIN, 0);
  s.floor = {y: early ? N.floor : F, k: early ? 1 - S(.10, .23, k) : S(.24, .34, k) * (H.wide ? 1 : L(1, .55, S(.8, .95, k))), fade: early ? H.VH * (H.wide ? .042 : .055) : H.VH * (H.wide ? .13 : .016)};
}
const stand = (s, R, H) => { s.floor = {y: R.floor, k: H.wide ? 1 : .55, fade: H.VH * (H.wide ? .13 : .016)}; };

/* 2. the frame lets go from the top; its metal is pulled along the floor until the thread snaps */
function pull(o, k, H) {
  const {C, L, S, io, VW, wide} = H, s = o.s; s.k = 42 * m; stand(s, R1, H); s.floor.k = L(s.floor.k, 1, S(.1, .3, k) * (1 - S(.75, .95, k)));
  if (k < .345) { const lit = H.rise(o, R1, C(1 - k / .345), A); if (lit > 0) s.b = H.pane(R1, WIN, lit); return; }
  if (k > .645) { const lit = H.rise(o, R2, C((k - .645) / .33), A); if (lit > 0) s.b = H.pane(R2, PAN, lit); return; }
  const far = VW * (wide ? .305 : .43), xs = (k) => { const a = S(0, 1, C((k - .355) / .185) ** .7), b = io((k - .51) / .125), d = VW * .25 * S(.355, .505, k) * (1 - S(.530, .625, k)); if (!wide) return [VW / 2 + d, VW / 2 - d, 0, 0]; return [L(R1.cx, R2.cx, a), L(R1.cx, R2.cx, b), 1 - Math.abs(2 * a - 1), 1 - Math.abs(2 * b - 1)]; };
  if (!snap.pull) { let z = .36; while (z < .52 && Math.abs(xs(z)[0] - xs(z)[1]) < far) z += .001; snap.pull = z; } const kb = snap.pull, F = L(R1.floor, R2.floor, S(.4, .6, k)), part = S(.355, .43, k), whole = S(.60, .645, k), [xa, xb, va, vb] = xs(k), side = xa < xb ? -1 : 1, sy = .66;
  const rb = A * Math.sqrt(.40 * part * (1 - whole)), ra = A * Math.sqrt(1 - .40 * part * (1 - whole)), T = Goo.knots([[kb - .034, 0], [kb, .18], [kb + .012, .25], [kb + .042, .47], [kb + .135, 1.40]])(k); o.ink = S(.365, .425, k) * (1 - S(.535, .635, k));
  const put = (x, r, v) => { const y = sy * (1 - .16 * v), sx = 1 / Math.sqrt(sy) * (1 + .30 * v); o.drop(x, F - r * y, r, 0, sx, y); return {x, y: F - r * y, r, sx, sy: y}; }, a = put(xa, ra, va), b = rb > .5 ? put(xb, rb, vb) : null; o.ink = 0; if (!b) return;
  const gap = Math.abs(xa - xb), way = gap - (b.r * b.sx + a.r * a.sx) * .86, on = S(-.2, .5, way / (60 * m)) * (1 - S(.35, 1, C((k - kb) / .085)));
  if (on > .02) {                                                          // each body grows a nose towards the other; two threads run from nose to nose, the thin one goes first
    const nose = (d, z) => { const r = d.r * .37 * (.55 + .45 * on), x = d.x + z * L(.56, .80, on) * d.r * d.sx, y = Math.min(F - r * 1.02, d.y + .16 * d.r * d.sy); o.ink = 1; o.drop(x, y, r, 0, 1.15, .95); o.ink = 0; return [x + z * r * .35, y, r]; }, [x0, y0, r0] = nose(b, side), [x1, y1, r1] = nose(a, -side), l = (x1 - x0) * side;
    for (const [n, late, fat, neck] of [[0, 0, .92, .40], [1, -.024, .44, .63]]) { const after = C((k - kb - late) / .085); if (l < 3 || after >= 1) continue;
      Goo.thread(o, x0, y0 - n * r0 * .42, x1, y1 - n * r1 * .42, r0 * fat, r1 * fat * .9, C(way / Math.max(1, (far - (b.r * b.sx + a.r * a.sx) * .86) * (n ? .80 : 1))), after, {ink: 1, rest: 165 * m, neck, sag: Math.min(32 * m, l * .15) * (n ? -.30 : 1), beads: 2 - n, flow: .7}); }
  }
  s.spikes += Goo.spray(o, [[b, side], [a, -side]].flatMap(([d, z], n) => [[-.06, .56, 1], [-.42, .30, 0], [.26, .26, 0], [-.80, .44, 1], [-1.16, .20, 0]].map(([t, len, main], i) => { const cx = Math.cos(t) * z, cy = Math.sin(t), nx = cx / d.sx, ny = cy / d.sy, q = Math.hypot(nx, ny); return {x: d.x + cx * d.r * d.sx, y: d.y + cy * d.r * d.sy, nx: nx / q, ny: ny / q, len: len * A * (n ? .92 : 1), r: [.155, .11, .10, .19, .12][i] * A * (n ? 1 : .85), main, f: (i * .37 + n * .21) % 1, late: (i * .43 + n * .3) % 1, curl: [.2, -.3, .3, -.2, .3][i]}; })), T, H, {stir: H.stir});
  for (const [j, z] of [[.36, 7], [.58, 10], [.73, 5]]) { const x = wide ? L(R1.cx, R2.cx, j) : 0, born = S(kb + .05, kb + .075, k), left = wide ? 1 - S(-rb * .6, rb * .5, xb - x) : 0; if (born * left > .02) { o.ink = 1; o.drop(x, F - z * m * .5, z * m * born * left, 0, 1.3, .62); o.ink = 0; } }
}

/* the skins between one frame and the next: which pair, where on the frame, how long they get, where they give way */
const SKIN = [[0, -1, -.68, .18, 118, .36, 1], [0, 1, .30, -.20, 150, .62, 1.1], [0, -1, .40, .12, 92, .66, .8], [1, 1, -.62, .16, 112, .40, .9], [1, -1, -.14, -.22, 164, .62, 1.15], [1, 1, .60, -.12, 134, .34, .8], [2, -1, .64, -.18, 104, .42, .85], [2, 1, -.12, .20, 150, .58, 1.1], [2, -1, -.50, .14, 126, .38, .8]];
/* the wave round the outer frame: long ones far apart, short ones beside them. It starts at the upper right corner and runs both ways round */
const WAVE = (() => { const rnd = Goo.seeded(77), a = []; for (const [at, len, side] of [[.17, 84, 2], [.31, 44, 0], [.74, 50, 1], [.87, 100, 2], [1.13, 92, 2], [1.30, 46, 1], [1.80, 74, 2], [2.13, 60, 1], [2.92, 58, 1], [3.17, 96, 2], [3.34, 48, 1]]) { a.push({at, len: len * (.94 + rnd() * .12), r: 17 + len * .11, back: .15, fat: .62, main: 1, f: rnd(), lean: (rnd() - .5) * .7, curl: (rnd() - .5) * .6}); for (let i = 0; i < side; i++) { const s = i ? -1 : 1; a.push({at: (at + s * (.048 + rnd() * .04) + 4) % 4, len: 17 + rnd() * 20, r: 12 + rnd() * 4, back: .15, fat: .6, main: 0, f: rnd(), lean: s * (.3 + rnd() * .35), curl: (rnd() - .5) * .6}); } } return a; })();
const PEEL = Goo.knots([[.138, 0], [.190, .18], [.212, .25], [.272, .50], [.460, 1.40], [.500, Goo.END + .31]]), snap = {pull: 0, peel: null};
/* 3. the frame slides across and peels into the nine: each one lags behind the last, with skins of metal between them */
function peel(o, k, H) {
  const {C, L, S, io, wide} = H, s = o.s, from = {cx: R2.cx, cy: R2.cy, hw: R2.hw, hh: R2.hh, tube: R2.tube, corner: R2.corner}, dim = 1 - S(.01, .15, k), lit = S(.80, .965, k); s.k = 26 * m; stand(s, R2, H);
  const at = (j, d = 0) => { const u = io((k + d - .11 - j * .055) / (.44 + j * .035)), g = G[j], e = {}; for (const f of ['cx', 'cy', 'hw', 'hh', 'corner']) e[f] = L(from[f], g[f], u); e.u = u; e.tube = j ? L(R2.tube * .86, Math.max(g.tube, 3.2 * m), S(.25, 1, u)) : L(R2.tube, g.tube, u); return e; };
  const E = [0, 1, 2, 3].map((j) => { const e = at(j), v = wide ? (at(j, .012).cx - e.cx) / H.VW * 14 : 0; e.hw *= 1 + Math.abs(v) * .34; e.hh *= 1 - Math.abs(v) * .10; return e; });
  const T = PEEL(k), wave = T > 0 && T < 1.7 ? [(S(0, .34, T) * .35 + C(T / .34) * .65) * 1.05 - .03, C((T - .95) / .58) * 1.08 - .04] : null; E.forEach((e, j) => { if (j && k < .115 + j * .02) return; o.ring({wave: j ? null : wave, x: e.cx, y: e.cy, hw: e.hw, hh: e.hh, corner: e.corner, tube: e.tube * (j ? S(.10, .22, k) : 1), ghost: j ? S(.45, 1, lit) : 0}); });
  const ends2 = (a, b, x, y, t) => [a.cx + x * a.hw, a.cy + y * a.hh, b.cx + x * b.hw, b.cy + (y + t) * b.hh], len2 = ([a, b, c, d]) => Math.hypot(c - a, d - b);
  if (!snap.peel) snap.peel = SKIN.map(([j, x, y, t, d]) => { const g = (z) => len2(ends2(at(j, z - k), at(j + 1, z - k), x, y, t)); let max = 0; for (let z = .12; z < .8; z += .01) max = Math.max(max, g(z)); const far = Math.min(d * m, max * .72); let z = .12; while (z < .86 && g(z) < far) z += .002; return [z, far]; });
  if (wide) SKIN.forEach(([j, x, y, t, , neck, fat], i) => { const a = E[j], b = E[j + 1], [kb, far] = snap.peel[i];
    for (const n of [0, 1]) { const after = C((k - kb + n * .022) / Math.min(.13, Math.max(.06, .82 - kb))), e = ends2(a, b, x, y + n * .10 * (t > 0 ? -1 : 1), t * (n ? -.4 : 1)), l = len2(e), on = S(far * .10, far * .36, l) * S(.125, .19, k), w = on * (1 - S(.70, 1, after)) * fat * (n ? .55 : 1); if (on <= .02 || after >= 1 || l < 5) continue; const ra = Math.max(a.tube, 7 * m) * 2.2, rb = Math.max(b.tube, 6 * m) * 2.2;
      Goo.thread(o, ...e, ra * on * fat * (n ? .62 : 1), rb * on * fat * (n ? .62 : 1), C(l / (far * (n ? .86 : 1))), after, {ink: 1, rest: 120 * m, neck: n ? 1 - neck : neck, sag: Math.min(46 * m, l * .30) * (n ? .45 : 1), beads: n ? 0 : 2, flow: 1.5}); if (w > .05) { o.seed(e[0], e[1], 26 * m * w); o.seed(e[2], e[3], 22 * m * w); } } });
  else for (const [x, from, kb, reach, size, lean] of [[.36, .225, .435, .74, 1.1, -.09], [-.42, .27, .50, .52, .92, .10], [-.06, .30, .465, .20, .72, 0]]) {          // on a phone the frames never part far enough for skins: the black hangs into the opening instead, gets thin, lets go, and its drop lands on the lower edge
    const f = E[3], y0 = f.cy - f.hh, y9 = f.cy + f.hh, u = S(from, kb, k) * .55 + C((k - from) / (kb - from)) * .45, after = C((k - kb) / .12), X = f.cx + x * f.hw, X1 = X + lean * f.hw * u, r = 19 * m * size * S(from - .03, from + .05, k), fall = C(after / .55) ** 2, land = C((after - .55) / .30), Y = L(y0 + f.hh * 2 * reach * u, y9, fall), l = Y - y0; if (r < .5 || k > kb + .12) continue;
    if (l > 4 && after < 1) Goo.thread(o, X, y0, X1, Y, r * 1.75, r * .95, C(u * 1.02), after, {ink: 1, rest: 90 * m, neck: .34, beads: 2, home: 0, flow: 1.6}); if (land < 1) { const w = S(0, .5, land); o.ink = 1; o.drop(X1, Y, r * L(.7, 1, u) * (1 - S(.25, 1, land)), 0, L(.90, 1.75, w), L(1.20, .60, w)); o.ink = 0; }
  }
  if (T > 0 && T < Goo.END + .30) s.spikes += Goo.spray(o, WAVE.filter((q) => wide || q.main).map((q) => { const f = E[0], w = f.hw - f.corner, h = f.hh - f.corner, c = q.at % 4, i = Math.floor(c), v = (c - i) * 2 - 1, [X, Y, nx, ny] = [[v * w, -f.hh, 0, -1], [f.hw, v * h, 1, 0], [-v * w, f.hh, 0, 1], [-f.hw, -v * h, -1, 0]][i], n = Math.hypot(nx - ny * q.lean, ny + nx * q.lean), all = 2 * (w + h), z = [(1 - v) * w, (1 + v) * h, 2 * h + (1 + v) * w, 2 * w + (1 - v) * h][i], room = nx ? (nx > 0 ? H.VW - f.cx : f.cx) - f.hw - f.tube : 1e3, len = Math.min(q.len * m * (ny > 0 ? .55 : 1), Math.max(10, room * .9));
    return {...q, late: C(Math.min(z, 2 * all - z) / all), x: f.cx + X + nx * f.tube * .8, y: f.cy + Y + ny * f.tube * .8, nx: (nx - ny * q.lean) / n, ny: (ny + nx * q.lean) / n, len, r: q.r * m}; }), T, H, {gap: .30, stir: H.stir});
  s.floor.y = L(R2.floor, R3.floor, E[0].u); if (dim > 0) s.b = H.pane(R2, PAN, dim); else if (lit > 0) s.b = H.pane(R3, GATES, lit, TUNNEL);
}

const label = (x, y, w, h) => { const a = w / DISC[2], b = h / DISC[3]; return [x - DISC[0] * a, y - DISC[1] * b, 2560 * a, 1340 * b]; };   // the record's film, stretched over the drop it comes out of
/* the ball's barbs: angle, length and root as parts of its radius */
const CROWN = [[-1.76, .60, .25, 1], [-1.42, .27, .15], [-2.06, .20, .12], [-.98, .42, .21, 1], [-.52, .66, .26, 1], [-.22, .28, .15], [-.76, .17, .11], [.26, .40, .20, 1], [.72, .58, .25, 1], [1.02, .24, .14], [1.52, .46, .22, 1], [1.80, .20, .12], [2.30, .64, .26, 1], [2.02, .26, .14], [2.62, .22, .13], [3.02, .38, .20, 1], [3.62, .54, .24, 1], [3.34, .22, .13], [3.92, .27, .14], [4.24, .36, .18, 1]].map(([an, len, r, main = 0], i) => ({an, len, r, main, f: i * .382 % 1, late: i * .618 % 1, lean: ((i * .53) % 1 - .5) * (main ? .24 : .7), curl: ((i * .71) % 1 - .5) * .7}));
const FACE = [[-.30, -.42, .25], [.24, -.52, .21], [.58, -.12, .23], [.10, -.02, .27], [-.60, .06, .22], [-.24, .36, .25], [.36, .44, .24], [.02, .74, .17]], CLOSE = Goo.knots([[.400, 0], [.470, .18], [.492, .25], [.548, .47], [.730, 1.35], [.765, Goo.END]]);
/* 4. the frames close one into the next and become a single black ball. It holds its breath, stabs in every direction, throws beads off its tips, loses its strength, crosses over and spreads flat into a record */
function close(o, k, H) {
  const {C, L, S, io, wide} = H, s = o.s, dim = 1 - S(.01, .13, k); s.k = 40 * m; stand(s, R3, H); s.floor.k *= 1 - S(.60, .78, k); const x0 = G[2].cx, y0 = G[2].cy, travel = io((k - .575) / .25), X = L(x0, D.cx, travel), Y = L(y0, D.cy, travel) - Math.sin(Math.PI * travel) * H.VH * (wide ? .06 : .03); let mass = 0; const ink = S(.17, .385, k) * (1 - S(.715, .862, k));
  for (let j = 3; j >= 0; j--) { const g = G[j], a = S(.05 + (3 - j) * .045, .25 + (3 - j) * .050, k), w = S(.72, 1, a), r = L(g.hw, A * .30, a), ry = L(g.hh, A * .30, a); mass += w * [.34, .26, .22, .18][j]; if (w >= 1) continue; const c = Math.min(L(g.corner, Math.min(r, ry), S(0, .7, a)), r, ry); if (a > .30 && a < 1) for (const [u, v] of [[-1, -.2], [.3, -1], [1, .3], [-.2, 1]]) o.seed(L(g.cx, X, a) + u * r, L(g.cy, Y, a) + v * ry, 46 * m * S(.30, .80, a)); o.ring({x: L(g.cx, X, a), y: L(g.cy, Y, a), hw: r, hh: ry, corner: c, tube: L(j ? Math.max(g.tube, 3.2 * m) : g.tube, A * .30, a) * (1 - w * .94), ghost: j ? 1 - S(.0, .11, k) : 0}); }
  const T = CLOSE(k), breath = 1 - .05 * S(.05, .17, T) * (1 - S(.18, .25, T)), flat = S(.770, .930, k), wob = .045 * Math.sin(C((k - .80) / .19) * Math.PI * 2) * (1 - S(.80, .99, k)), R0 = A * L(1, wide ? 1.32 : 1.12, S(.27, .40, k) * (1 - S(.62, .78, k))), r = R0 * .96 * Math.sqrt(mass) * breath, sp = Math.sin(Math.PI * travel), lit = S(.866, .975, k), sx = L(1 + .16 * sp * (wide ? 1 : .3), D.hw / Math.max(r, 1), flat) * (1 + wob), sy = L(1 - .10 * sp, D.hh / Math.max(r, 1), flat) * (1 - wob);
  o.ink = ink; if (r > 1) o.drop(X, Y, r, lit > 0 ? -S(.35, 1, lit) : 0, sx, sy); const len = Goo.env(T).len; o.ink = 0;
  if (T > 0 && T < Goo.END) {
    const on = CROWN.map((q) => { const c = Math.cos(q.an), n = Math.sin(q.an), a = c / sx, b = n / sy, l = Math.hypot(a, b), nx = a / l - b / l * q.lean, ny = b / l + a / l * q.lean, z = Math.hypot(nx, ny); return {...q, x: X + c * r * sx, y: Y + n * r * sy, nx: nx / z, ny: ny / z, len: q.len * R0, r: q.r * R0}; }); s.spikes += Goo.spray(o, on, T, H, {stir: H.stir});
    const z = len * S(.18, .25, T); if (z > .03) for (const [u, v, b] of FACE) { o.bump(X + u * r * .86, Y + v * r * .86, u * R0 * b * .85, v * R0 * b * .85, b * R0, b * R0 * 1.2 * z); s.spikes++; }
    on.filter((q) => q.main).forEach((q, i) => { if (i % 2) return; const n = i / 2, p = C((k - .490 - n * .005) / .215), rr = A * [.085, .055, .10, .070, .048][n] * S(0, .10, p) * (1 - S(.92, 1, p)); if (p <= 0 || p >= 1 || rr < .5) return;            // the beads: off the tip, a slow arc, then the ball takes them back
      const fly = A * [.95, .70, 1.10, .82, .62][n] * (1 - (1 - C(p / .62)) ** 2.4), tip = q.len * .96, side = q.curl * q.len * .9, back = S(.50, 1, p) ** 1.3, bx = L(q.x + q.nx * (tip + fly) - q.ny * (side + fly * q.curl), X, back), by = L(q.y + q.ny * (tip + fly) + q.nx * (side + fly * q.curl) + A * .34 * p * p, Y, back); o.dot(bx, by, rr, 1); const l = q.len * len, bend = q.curl * l * .66 * (1 - .6 * Goo.env(T).soft), tx = q.x + q.nx * l * .80 - q.ny * bend, ty = q.y + q.ny * l * .80 + q.nx * bend + l * .4 * Goo.env(T).soft; if (p < .58) Goo.thread(o, tx, ty, bx, by, 5.5 * m, Math.max(rr * .9, 5 * m), C(p / .24), C((p - .24) / .34), {ink: 1, rest: 44 * m, neck: [.42, .60, .36, .55, .45][n], beads: 1 + n % 2}); });
  }
  if (dim > 0) s.b = H.pane(R3, GATES, dim, TUNNEL); else s.b = {i: REC, alpha: lit, rect: label(X, Y, r * sx, r * sy)}; s.mirror = S(.80, .93, k); s.look = LABEL;
}

/* 5. the record goes soft and is poured into a pool that spreads until it is the whole floor */
function pour(o, k, H) {
  const {C, L, S, VH} = H, s = o.s, dim = 1 - S(.02, .15, k), up = S(.13, .33, k), r0 = A * .98, give = S(.40, .73, k), last = C((k - .765) / .075), r = Math.max(r0 * Math.sqrt(1 - give), 15 * m) * (last >= 1 ? 0 : 1), px = L(D.cx, pool.x, S(.18, .42, k)), top = L(L(D.cy, D.cy - VH * .02, up), pool.y - 10 * m, last * last), wob = .08 * Math.sin((k - .15) * 60) * Math.exp(-C((k - .15) / .3) * 3) * (k > .15 ? 1 : 0), sx = L(D.hw / r0, 1, up) * (1 + wob), sy = L(D.hh / r0, 1, up) * (1 - wob) * (1 + .10 * S(.3, .4, k)); s.k = 40 * m;
  if (r > .8) o.drop(px, top, r, -(1 - S(.0, .12, k)), sx, sy); s.b = {i: REC, alpha: dim, rect: label(px, top, r * sx, r * sy)}; s.mirror = 1 - S(.12, .34, k); s.look = LABEL;
  const Y = pool.y, t0 = .335, hit = .435, cutk = .690, v = C((k - t0) / (hit - t0)), after = C((k - cutk) / .100), w = m * L(13, 6, S(.45, .68, k)) * (1 + .06 * Math.sin(k * 70));
  if (k > t0 && after < 1) {                                                // the drop grows a long chin, the stream hangs from it, thins, lets go near the top
    const on = S(t0, .425, k), rn = r * .44 * S(0, .5, on), cy = top + r * L(.60, 1.40, on) * sy, y1 = L(cy + rn * .4, Y, v * v), l = y1 - cy, R = Math.max(rn * .30, Math.min(r, 8 * m)), R1 = 13 * m * S(0, .16, v), z = w * .80 / (.62 * Math.max(.1, Math.min(R, R1))); if (rn > .8) for (const [d, z] of [[.78, 1], [1.10, .64], [1.32, .40]]) o.drop(px, top + r * L(.60, d, on) * sy, rn * z, 0, .86, 1.25);
    if (l > 3 && R1 > .5) Goo.thread(o, px, cy, px, y1, R, R1, S(.62, cutk, k), after, {ink: 0, rest: l * Math.min(1, z * z), neck: .30, beads: 3, home: 1, flow: 1}); if (v < 1) o.drop(px, y1, 15 * m * S(0, .16, v), 0, .92, 1.12); }
  if (v >= 1) o.drop(px, Y, 21 * m * (1 - S(.76, .90, k)) * S(hit, hit + .03, k), 0, 2.1, .46);
  [hit, .492, .545, .60, .655, .745, .84].forEach((b, i) => o.ripple(px, (k - b) * 7, [1.5, .7, .8, .7, .75, .8, 1.3][i] * (1 - S(.90, .99, k)), Y, 3.4));
  const sp = C((k - hit) / (.95 - hit)); s.pool = [pool.h, px, 16 * sp ** 1.7 + (k > hit ? .12 : 0), S(hit, hit + .03, k)]; s.floor = {y: Y, k: .9 * S(.36, .46, k), fade: VH * .10};
}

/* pointing at a project: the letters drain to the floor, run together, and stand up again as a frame with that project in it */
const PEEK = [null, [WIN, null], [PAN, null], [GATES, [1280, 520, 850]], [REC, [1280, 676, 860]]];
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
$$('.idx a').forEach((a, i) => { const on = () => { peek.want = i + 1; }, off = () => { if (peek.want === i + 1) peek.want = 0; }; a.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') on(); }); a.addEventListener('pointerleave', off); a.addEventListener('focus', () => { if (a.matches(':focus-visible')) on(); }); a.addEventListener('blur', off); });

const fade = (e, a) => { a = Math.round(a * 100) / 100; if (e.dataset.a !== String(a)) { e.dataset.a = a; e.style.opacity = a; e.style.pointerEvents = a > .3 ? '' : 'none'; } if (a > .04) arrive(e); }; let mark = -1;
says.forEach((e, j) => e.addEventListener('focusin', (v) => { if (!v.target.matches(':focus-visible')) return; requestAnimationFrame(() => { if (!column && +e.dataset.a < .9 && ends.length) scrollTo({top: (j ? ends[j - 1] + .02 : 0) * H.VH, behavior: 'instant'}); }); }));
const bye = {t: 0, a: 0, full: 1}, leave = (o, H) => {
  if (!seeds || H.dt <= 0) { Goo.clear(); bye.a = 0; bye.full = 1; return; } bye.a = Math.max(0, bye.a - H.dt / .18); bye.full = Math.min(1, bye.full + H.dt / .22);
  if (bye.a > 0) Goo.burst(o, seeds, bye.t, H, {N, m, warp: (X, Y) => [N.x + X * N.u, N.y + Y * N.u], power: .74, pick: (q) => FEW.has(q.n) && (q.main !== undefined ? true : q.f < .5), sweep: .05, reach: 58, stir: 0, fade: bye.a});
  Goo.reach(o, seeds, N, H, H.dt * 2.5, false);
};
/* the second chapter is chocolate. Metal turns brown and gold as it crosses the middle of the screen, and silver again on its way back */
const cocoa = (s, i, k, H) => {
  const {L, S, VW, wide} = H, far = wide ? -VW * .4 : -VW * 1.3, mid = VW * .52; let a = 0, x = far;
  if (i === 1 && k > 0) { a = wide ? S(.330, .430, k) : S(.345, .460, k); x = wide ? L(mid, far, S(.600, .880, k)) : far; }
  else if (i === PAN) { a = 1 - (wide ? S(.400, .700, k) : S(.200, .560, k)); x = wide ? L(far, mid, S(0, .180, k)) : far; }
  else if (i === 0 && peek.k > 0) { const w = (peek.now === PAN ? peek.mix : 0) + (peek.old === PAN ? 1 - peek.mix : 0); a = S(.06, .42, peek.k) * w; }
  if (a > 0) s.coc = [a, x, wide ? VW * .085 : VW * .2, wide ? 1 : 0]; const on = a > .5 && x < VW * .1; if (on !== brown) { brown = on; tone(on); } if ((a > .04 && !on) !== half) { half = !half; root.classList.toggle('half', half); }
}; let brown = false, half = false; const bar = $('meta[name=theme-color]'), tone = (on) => { root.classList.toggle('cocoa', on); bar.content = on ? '#1b110b' : '#000'; };
let calm = 0;
function build(o, H) {
  const {S, C, L} = H, y = H.y, s = o.s; let i = 0; s.soft = !!H.soft; seeds = H.sdf && (grown[+H.wide] || (grown[+H.wide] = Goo.seeds(H.sdf, BOX, H.wide ? 1 : 1.25))); while (i < 5 && y >= ends[i]) i++; const k = i < 5 ? C((y - begins[i]) / spans[i]) : 0;
  calm = k > 0 ? 0 : H.paused ? calm : H.dt > 0 ? Math.min(1, calm + H.dt / .7) : 1; const still = H.calm = calm * calm * (3 - 2 * calm) * (i < 5 ? 1 - S(begins[i] - .06, begins[i] - .006, y) : 1);      // 0 while something changes, 1 when a screen is at rest
  says.forEach((e, j) => fade(e, (j ? S(ends[j - 1] - .38, ends[j - 1] - .05, y) : 1) * (j === 0 ? 1 - S(begins[0] - .15, begins[0] + .02, y) : j < 5 ? 1 - S(begins[j] - .05, begins[j] + .19, y) : 1)));
  const on = Math.round(i + (k > .5 ? 1 : 0)) - 1; if (on !== mark) { mark = on; links.forEach((l, j) => { if (j === on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); }); }
  cocoa(s, i, k, H); s.warm = [i + 1].filter((j) => j < 5 && H.got[j] <= 1e-9 || (j < 5 && k > .4)).filter((j) => j < 5);
  if (i === 0 && k === 0) {                                                 // the name
    if (viewfinder.dataset.view !== 'signature') {
      peek.raw = peek.k = 0;
      return null;
    }
    if (peek.want && peek.k >= .97 && peek.mix >= 1 && peek.want !== peek.now) { peek.old = peek.now; peek.now = peek.want; peek.mix = 0; } if (peek.want && peek.k < .5) peek.now = peek.want; peek.mix = Math.min(1, peek.mix + H.dt / .7); const t = H.clock; peek.raw = t > 3.7 ? C((peek.raw || 0) + (peek.want ? 1 : -1) * H.dt / (peek.want ? 1.15 : .95)) : 0; peek.k = Math.min(peek.raw, 1 - S(0, begins[0] * .92, y)); if (peek.k <= 0) { peek.old = 0; peek.mix = 1; }
    if (peek.k > 0) { if (t < BURST + Goo.END + .1) H.clock = BURST + Goo.END + .1; leave(o, H); turn(o, H); if (peek.now) s.warm = [PEEK[peek.now][0]]; return peek.k > .97 ? H.nearFrame(PK, H.P.x, H.P.y) : null; }
    const full = S(2.95, 3.7, t) * (H.got[NAME] >= 0 ? 1 : 0); s.k = 15 * m; s.glow = Math.min(15, 60 * N.u / 3); s.floor = {y: N.floor, k: 1, fade: H.VH * (H.wide ? .042 : .055)};
    if (t > 1.1) { const f = (t - 1.3) * 620; glyph(s, H, f < 960 ? f : 1600, 0, 0, 0, S(.35, 1, full)); } if (full > 0) s.a = {i: NAME, alpha: full, rect: [N.x, N.y, N.w, N.w * 1340 / 2560]};
    const flat = (X, Y) => [N.x + X * N.u, N.y + Y * N.u], b0 = t - BURST; if (seeds && b0 > 0 && b0 < Goo.END + .1) s.spikes += Goo.burst(o, seeds, b0, H, {N, m, warp: flat, power: .74, pick: (q) => FEW.has(q.n) && (q.main !== undefined ? true : q.f < .5), sweep: .05, reach: 58});
    bye.t = b0; bye.a = b0 > 0 && b0 < Goo.END ? 1 : 0; bye.full = full; if (seeds && t > BURST + Goo.END) s.spikes += Goo.reach(o, seeds, N, H, H.dt, full > .99);
    if (t < 4) intro(o, t, H); else if (t > 6.4 && still > .08) { const T = (t - 6.4) / 5.6, [X, Y] = FEET[[7, 0, 8, 5, 2][Math.floor(T) % 5]]; H.drip(o, N.x + X * N.u, N.y + (Y + 4) * N.u, N.floor, 13 * m * still, (T % 1) * 5.6 - .4); }
    s.warm.push(NAME); const near = H.nearName(N, BOX, H.P.x, H.P.y); if (near) near.bare = true; return near;
  }
  peek.raw = peek.k = peek.want = peek.now = peek.old = 0; peek.mix = 1; if (i > 0 || k > .3) { Goo.clear(); bye.a = 0; } else leave(o, H); if (H.clock < BURST + Goo.END + .1) H.clock = BURST + Goo.END + .1;
  if (k > 0) {
    if (i === 0) { const full = (1 - S(.106, .124, k)) * bye.full; if (full > 0 && H.got[NAME] >= 0) { s.a = {i: NAME, alpha: full, rect: [N.x, N.y, N.w, N.w * 1340 / 2560]}; } drops(o, k, H); if (full > 0 && s.glyph) s.glyph.ghost = S(0, .3, full); if (k < .13) s.glow = Math.min(15, 60 * N.u / 3); }
    else [null, pull, peel, close, pour][i](o, k, H); return null;
  }
  if (i === 5) { const d = Math.max(0, H.top - tops[5] * H.VH); H.lake(o, pool, H.top - tops[5] * H.VH); if (d) H.shift(s, -d); return null; }
  if (i === REC) { s.b = {i: REC, alpha: 1, rect: D.rect.slice()}; const dx = (H.P.x - D.cx) / D.hw, dy = (H.P.y - D.cy) / D.hh, l = Math.hypot(dx, dy) || 1, gx = D.cx + dx / l * D.hw, gy = D.cy + dy / l * D.hh; return {x: gx, y: gy, d: Math.hypot(H.P.x - gx, H.P.y - gy), in: l < 1, lens: l < 1}; }
  const R = [null, R1, R2, R3][i]; s.k = 42 * m; stand(s, R, H); o.ring(H.ringAt(R, 1)); s.b = i === WIN ? H.pane(R, WIN, 1) : i === PAN ? H.pane(R, PAN, 1) : H.pane(R, GATES, 1, TUNNEL);
  if (still > .08) H.drip(o, R.cx + R.hw * [.38, -.52, .7, -.2][Math.floor(H.clock / 7.4) % 4], R.cy + R.hh + R.tube * .6, R.floor, 12 * m * still, (H.clock % 7.4) - 1); return H.nearFrame(R, H.P.x, H.P.y);
}
const H = Liquid({
  canvas: $('#metal'),
  films: ['name', 'window', 'pan', 'gates', 'record'].map(film),
  shape: {src: 'media/name-shape.png', box: BOX, d: 60, T: 1600},
  words: '.manifest,.idx,.act .say,.hello .say,a,button',
  fits: () => heroFits,
  layout, build, plain,
  start: (stage) => {
    window.SEEDS = seeds = grown[+stage.wide] = Goo.seeds(stage.sdf, BOX, stage.wide ? 1 : 1.25);
    pause.onclick = () => { stage.pause(!stage.paused); press(stage.paused); };
  }
});
})();
