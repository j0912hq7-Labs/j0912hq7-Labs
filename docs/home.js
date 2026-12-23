/* home.js: five things and the metal between them. Name, window, screen, nine frames, record, and a still pool at the end.
   Every change moves differently: heavy drops, one long pull along the floor, frames peeling apart, frames closing into one drop, and a pour. */
(() => {
'use strict';
const {$, $$, root, still, arrive} = PAGE;
const vids = $$('video[data-film]'), secs = $$('.s'), says = secs.map((s) => $('.say', s)), pause = $('.nav button'), links = $$('.nav .far');
const press = (on) => { pause.setAttribute('aria-label', on ? pause.dataset.play : pause.dataset.pause); root.classList.toggle('paused', on); };

/* ---- without the engine: a plain column of films, or stills when motion is unwelcome */
let column = false;
const plain = (H) => {
  if (column) return; column = true; for (const e of [...says, $('.hello img'), $('.hello .foot')]) if (e) { e.style.opacity = e.style.pointerEvents = ''; } says.forEach(arrive);
  let off = H ? H.paused : false; const get = (v) => { if (!v.dataset.ready) { v.dataset.ready = 1; $$('source', v).forEach((s) => { s.src = s.dataset.src; }); v.load(); } };
  const sync = () => vids.forEach((v) => { if (v.dataset.seen === '1' && !off && !document.hidden && !still.matches) { get(v); v.play().catch(() => 0); } else v.pause(); });
  const seen = new IntersectionObserver((es) => { es.forEach((e) => { e.target.dataset.seen = e.isIntersecting ? '1' : '0'; }); sync(); }, {threshold: .12}); vids.forEach((v) => seen.observe(v));
  document.addEventListener('visibilitychange', sync); still.addEventListener('change', sync); pause.onclick = () => { off = !off; press(off); sync(); };
};

/* ---- the scenes */
const BOX = [240, 460, 2320, 960], FEET = [[355, 906], [600, 858], [880, 858], [1141, 850], [1359, 852], [1561, 850], [1689, 850], [1956, 906], [2126, 852]];
const LATE = [.03, .06, .00, .075, .02, .055, .01, .04, .07], GROUP = [0, 0, 0, 1, 1, 1, 2, 2, 2], PART = [.50, .66, .56, .48, .68, .55, .50, .68, .54], SHARE = [.27, .44, .29];
const SCREEN = [1280, 588, 734], NEST = [[1280, 534, 756, 462], [1278, 602, 656, 392], [1280, 652, 582, 342], [1280, 692, 524, 302]], DISC = [1280, 676, 578, 470];   // where things sit inside their 2560 x 1340 films
const LABEL = [DISC[2] / 2560, DISC[3] / 1340, 1.2], NAME = 0, WIN = 1, PAN = 2, GATES = 3, REC = 4;
let TUNNEL, N, R1, R2, R3, D, G, PK, A, m, tops = [], hs = [], pool, ends = [], begins = []; const peek = {k: 0, want: 0, now: 0, old: 0, mix: 1}; 
const film = (k) => ({v: vids.find((v) => v.dataset.film === k), poster: vids.find((v) => v.dataset.film === k).getAttribute('poster')});

function layout(H) {
  const {VW, VH, wide, C, frameOf} = H, ow = wide ? Math.min(VW * .78, VH * 1.42) : VW * .92, u = ow / 1934, cy = VH * (wide ? .335 : .285); m = H.m = C(u / .66, .5, 1.2);
  N = {u, w: 2560 * u, x: VW / 2 - 1281 * u, y: cy - 742 * u}; N.floor = N.y + 930 * u;
  const hw = wide ? Math.min(VW * .275, VH * .68) : VW * .435, tb = Math.max(6.5, hw * .032), hh = hw * .5625, top = 66, midY = wide ? VH * .485 : Math.max(hh + tb + top, VH * .30);
  R1 = frameOf(wide ? VW * .335 : VW / 2, midY, hw, hh, tb, m); R2 = frameOf(wide ? VW * .665 : VW / 2, midY, hw, hh, tb, m);
  const gw = wide ? hw * .97 : hw, gh = gw * .611; R3 = frameOf(wide ? VW * .335 : VW / 2, wide ? midY : Math.max(gh + tb + top, VH * .30), gw, gh, tb, m);
  const k = gw / NEST[0][2]; TUNNEL = [NEST[0][0], NEST[0][1], (gw - tb * .9) / k]; G = NEST.map(([x, y, w, h], j) => ({cx: R3.cx + (x - 1280) * k, cy: R3.cy + (y - NEST[0][1]) * k, hw: w * k, hh: h * k, tube: j ? Math.max(2.2, 7.5 * k) : tb, corner: j ? 84 * k : R3.corner}));
  const dw = wide ? Math.min(VW * .245, VH * .47) : Math.min(VW * .40, VH * .235), dk = dw / DISC[2]; D = {cx: wide ? VW * .665 : VW / 2, cy: wide ? VH * .49 : DISC[3] * dk + top + 14, hw: dw, hh: DISC[3] * dk, k: dk}; D.rect = [D.cx - DISC[0] * dk, D.cy - DISC[1] * dk, 2560 * dk, 1340 * dk];
  A = Math.min(152 * m * (wide ? 1 : .86), hw * .40);
  const ph = Math.min(VH * .205, (N.floor - 26 * m - 84) / 2) * (wide ? 1 : .8); PK = frameOf(VW / 2, N.floor - 26 * m - Math.max(6, ph * .055) - ph, ph / .5625, ph, Math.max(6, ph * .055), m); PK.floor = N.floor;
  tops = secs.map((s) => s.offsetTop / VH); hs = secs.map((s) => s.offsetHeight / VH); ends = tops.slice(1); begins = ends.map((e) => e - 1.38);
  pool = {h: VH * (wide ? .70 : .715), x: wide ? VW * .665 : VW * .5}; pool.y = pool.h + VH * .141;
  root.style.setProperty('--u1', Math.round(R1.floor + 22 * m + 8) + 'px'); root.style.setProperty('--u3', Math.round(R3.floor + 22 * m + 8) + 'px'); root.style.setProperty('--u4', Math.round(D.cy + D.hh + 26) + 'px');
}

/* the first drop, the ring on the water, the letters */
function intro(o, t, H) {
  const {VW, C, L, S, out} = H, cx = VW / 2, F = N.floor, r = 30 * m; if (t < .85) { const v = C((t - .1) / .75), y = L(-80, F - r, v * v); if (v > 0) o.link(cx, y - r * (.9 + 2.6 * v), cx, y, r * .04, r * .42, r); return; }
  const e = out((t - .85) / 1.25), half = e * 975 * N.u, w = L(r * .95, 5.5 * m, Math.sqrt(e)) * (1 - S(1.75, 2.5, t)); if (w > .1) o.link(cx - half, F, cx + half, F, w * .16, w, w * .16); o.ripple(cx, t - .85, 1.5); if (t < 1.5) { const a = (t - .85) / .5; o.link(cx, F, cx, F - r * 2.6 * Math.sin(Math.PI * C(a)), r * 1.1 * (1 - C(a)), r * .16 * (1 - 2.4 * C(a)), r * .42 * (1 - C(a) ** 2)); }
  FEET.forEach(([X, Y], i) => { const z = .72 + PART[i] * .6 + (i % 3) * .1, d = 1.18 + Math.abs(X - 1281) * .55 / 620, a = S(d - .22, d + .1, t), c = S(d + .26, d + .78, t); const x = N.x + X * N.u, e0 = S(d - .34, d, t) * (1 - S(d + .5, d + 1.05, t)); if (e0 > .01) o.drop(x, F, 13 * m * z * e0, 0, 2.3, .55); if (a > 0 && c < 1) o.link(x, F, x, L(F, N.y + (Y - 6) * N.u, a), 19 * m * z * (1 - c), L(11 * m * z, -8 * m, c), 10 * m * z * (1 - c)); });
}
const glyph = (s, H, front, melted, sag, thin, ghost) => { s.glyph = {x: N.x, y: N.y, w: N.w, front, melt: melted, thin, ghost, fall: sag}; };

/* 1. strokes run back into their feet, three heavy drops, one pool, one frame */
function drops(o, k, H) {
  const {C, L, S} = H, R = R1, F = R.floor, bx = R.cx, sum = [0, 0, 0], cx = [0, 0, 0], low = [0, 0, 0], foot = [], sagK = .8 * S(.10, .34, k), melted = S(.02, .34, k), s = o.s;
  s.k = L(15, 42, S(.10, .24, k)) * m; if (k <= .335) glyph(s, H, k > .05 ? 990 - 1060 * C((k - .05) / .28) ** 1.35 : 1600, melted, sagK, 22 * S(.06, .30, k), 0);
  FEET.forEach(([X, Y], i) => { const sag = 1 + melted * (.10 + .34 * (Math.sin(X * .0123 + 1.7) * .5 + .5) * (Math.sin(X * .0291 + 4.1) * .5 + .5)), x = N.x + X * N.u, y = N.y + (BOX[1] + (Y - BOX[1]) * sag + 70 * sagK ** 2) * N.u, j = GROUP[i]; foot[i] = [x, y]; cx[j] += x / 3; low[j] = Math.max(low[j], y); });
  const rj = SHARE.map((v) => A * Math.sqrt(v)); for (let j = 0; j < 3; j++) cx[j] = L(cx[j], bx, .16);
  FEET.forEach((_, i) => {
    const j = GROUP[i], [x, y] = foot[i], kb = .05 + LATE[i] * .8, a = S(kb, kb + .20, k), v = S(kb + .10, .33 + LATE[i] * .15, k), r0 = rj[j] * PART[i], w = S(.62, 1, v); if (a <= 0) return;
    const yh = low[j] + rj[j] * 1.12, X = L(x, cx[j], v), Y1 = L(y + r0 * (-.5 + 1.15 * a), yh, v), r = r0 * (.22 + .78 * a) * S(0, .25, a); sum[j] += r0 * r0 * w;
    if (w < .995) o.drop(X, Y1, r * Math.sqrt(1 - w)); const cut = S(.35, .97, v), q = S(.30, 1, cut); if (cut < 1) o.link(L(x, X, q), L(y - 5 * m, Y1, q), X, Y1, L(15, 5, cut) * m * a * (1 - S(.8, 1, cut)), L(r * .5, r * .16, cut) * (1 - S(.8, 1, cut)), r * .72);
  });
  let p2 = 0, jig = 0; [1, 0, 2].forEach((j, n) => {
    const r = Math.sqrt(sum[j]), yh = low[j] + rj[j] * 1.12, kr = [.345, .375, .40][n], kl = kr + .085, ke = [.475, .535, .575][n]; if (!r) return;
    if (k < kr) { o.drop(cx[j], yh, r, 0, L(1, .94, S(.30, kr, k)), L(1, 1.07, S(.30, kr, k))); return; }
    if (k < kl) { const v = (k - kr) / .085, y = L(yh, F - r, v * v); o.link(cx[j], y - r * (.85 + 1.25 * v), cx[j], y, r * .05, r * .46, r); return; }
    const a = k - kl, go = S(kl + .012, ke, k), w = S(.70, 1, go), rr = r * Math.sqrt(1 - w), sq = .46 * Math.exp(-a * 24) * Math.sin(a * 62), sy = L(L(1, .80, S(0, .03, a)) - sq, .66, go), x = L(cx[j], bx, go); p2 += r * r * w; o.ripple(cx[j], a * 8, 1.1); if (k > ke) jig -= .07 * Math.exp(-(k - ke) * 20) * Math.sin((k - ke) * 58);
    if (w < .995) o.drop(x, L(F - rr * sy, F - r * .7, w), rr, 0, 1 / Math.sqrt(sy), sy);
  });
  const p = Math.sqrt(p2), early = k < .235; let lit = 0; if (k < .624) { const sy = .66 + jig; o.drop(bx, F - p * sy, p, 0, 1 / Math.sqrt(sy), sy); } else lit = H.rise(o, R, C((k - .624) / .345), p, jig);
  if (lit > 0) s.b = H.pane(R, WIN, lit); s.mirror = .94 * S(.46, .56, k) * (1 - S(.65, .72, k)); if (s.mirror > 0 && !s.b) s.b = H.pane(R, WIN, 0);
  s.floor = {y: early ? N.floor : F, k: early ? 1 - S(.10, .23, k) : S(.24, .34, k) * (H.wide ? 1 : L(1, .55, S(.8, .95, k))), fade: early ? H.VH * (H.wide ? .042 : .055) : H.VH * (H.wide ? .13 : .016)};
}
const stand = (s, R, H) => { s.floor = {y: R.floor, k: H.wide ? 1 : .55, fade: H.VH * (H.wide ? .13 : .016)}; };

/* 2. the frame lets go from the top; its metal is pulled along the floor until the thread snaps */
function pull(o, k, H) {
  const {C, L, S, io, VW, wide} = H, s = o.s; s.k = 42 * m; stand(s, R1, H); s.floor.k = L(s.floor.k, 1, S(.1, .3, k) * (1 - S(.75, .95, k)));
  if (k < .345) { const lit = H.rise(o, R1, C(1 - k / .345), A); if (lit > 0) s.b = H.pane(R1, WIN, lit); return; }
  if (k > .645) { const lit = H.rise(o, R2, C((k - .645) / .33), A); if (lit > 0) s.b = H.pane(R2, PAN, lit, SCREEN); return; }
  const F = L(R1.floor, R2.floor, S(.4, .6, k)), a = io((k - .355) / .165), b = io((k - .485) / .15), part = S(.355, .43, k), whole = S(.60, .645, k), va = 1 - Math.abs(2 * a - 1), vb = 1 - Math.abs(2 * b - 1);
  const xa = wide ? L(R1.cx, R2.cx, a) : VW / 2 + VW * .30 * Math.sin(Math.PI * a) * (a < 1 ? 1 : 0), xb = wide ? L(R1.cx, R2.cx, b) : VW / 2 - VW * .30 * Math.sin(Math.PI * b), rb = A * Math.sqrt(.40 * part * (1 - whole)), ra = A * Math.sqrt(1 - .40 * part * (1 - whole)), sy = .66;
  const put = (x, r, v) => { const y = sy * (1 - .16 * v); o.drop(x, F - r * y, r, 0, 1 / Math.sqrt(sy) * (1 + .30 * v), y); }; put(xa, ra, va); if (rb > .5) put(xb, rb, vb);
  const gap = Math.abs(xa - xb), far = VW * (wide ? .20 : .34), t = C(gap / far), q0 = rb * .60, q1 = L(ra * .60, q0, .5); if (rb > .5 && gap > 1 && t < 1) o.link(xb, F - q0, xa, F - q1, q0, L(q0, -2.5 * m, S(.12, 1, t) ** .8), q1);
  for (const [j, z] of [[.36, 7], [.58, 10], [.73, 5]]) { const x = wide ? L(R1.cx, R2.cx, j) : 0, born = S(.80, 1.02, gap / far) * (k > .46 ? 1 : 0), left = wide ? 1 - S(-rb * .6, rb * .5, xb - x) : 0, ahead = wide && xa > x ? 1 : 0; if (born * left * ahead > .02) o.drop(x, F - z * m * .5, z * m * born * left, 0, 1.3, .62); }
}

/* 3. the frame slides across and peels into the nine: each one lags behind the last, with skins of metal between them */
function peel(o, k, H) {
  const {C, L, S, io, wide} = H, s = o.s, from = {cx: R2.cx, cy: R2.cy, hw: R2.hw, hh: R2.hh, tube: R2.tube, corner: R2.corner}, dim = 1 - S(.01, .15, k), lit = S(.80, .965, k); s.k = 26 * m; stand(s, R2, H);
  const at = (j, d = 0) => { const u = io((k + d - .11 - j * .055) / (.44 + j * .035)), g = G[j], e = {}; for (const f of ['cx', 'cy', 'hw', 'hh', 'corner']) e[f] = L(from[f], g[f], u); e.u = u; e.tube = j ? L(R2.tube * .86, Math.max(g.tube, 3.2 * m), S(.25, 1, u)) : L(R2.tube, g.tube, u); return e; };
  const E = [0, 1, 2, 3].map((j) => { const e = at(j), v = wide ? (at(j, .012).cx - e.cx) / H.VW * 14 : 0; e.hw *= 1 + Math.abs(v) * .34; e.hh *= 1 - Math.abs(v) * .10; return e; });
  E.forEach((e, j) => { if (j && k < .115 + j * .02) return; o.ring({x: e.cx, y: e.cy, hw: e.hw, hh: e.hh, corner: e.corner, tube: e.tube * (j ? S(.10, .22, k) : 1), ghost: j ? S(.45, 1, lit) : 0}); });
  for (let j = 0; j < 3; j++) { const a = E[j], b = E[j + 1], on = S(.12, .20, k); for (const [px, py] of [[1, -.35], [1, .45], [-1, .15], [-.35, -1], [.4, 1], [-.1, 1]]) { const f = (e) => [e.cx + (Math.abs(px) === 1 ? px * e.hw : px * e.hw), e.cy + py * e.hh], [x0, y0] = f(a), [x1, y1] = f(b), d = Math.hypot(x1 - x0, y1 - y0), w = (1 - C(d / (68 * m))) * (1 - S(.62, .92, b.u)); if (w > .02 && d > 2) o.link(x0, y0, x1, y1, a.tube * .95 * on, L(-4 * m, a.tube * .8, w) * on, b.tube * .95 * on); } }
  s.floor.y = L(R2.floor, R3.floor, E[0].u); if (dim > 0) s.b = H.pane(R2, PAN, dim, SCREEN); else if (lit > 0) s.b = H.pane(R3, GATES, lit, TUNNEL);
}

const label = (x, y, w, h) => { const a = w / DISC[2], b = h / DISC[3]; return [x - DISC[0] * a, y - DISC[1] * b, 2560 * a, 1340 * b]; };   // the record's film, stretched over the drop it comes out of
/* 4. the frames close one into the next, become a single drop, throw off a few beads, and spin out flat into a record */
function close(o, k, H) {
  const {C, L, S, io, wide} = H, s = o.s, dim = 1 - S(.01, .13, k); s.k = 40 * m; stand(s, R3, H); s.floor.k *= 1 - S(.45, .7, k); const x0 = G[2].cx, y0 = G[2].cy, travel = io((k - .43) / .34), X = L(x0, D.cx, travel), Y = L(y0, D.cy, travel) - Math.sin(Math.PI * travel) * H.VH * (wide ? .075 : .03); let mass = 0;
  for (let j = 3; j >= 0; j--) { const g = G[j], a = S(.07 + (3 - j) * .055, .33 + (3 - j) * .062, k), w = S(.72, 1, a), r = L(g.hw, A * .30, a), ry = L(g.hh, A * .30, a); mass += w * [.34, .26, .22, .18][j]; if (w >= 1) continue; const c = Math.min(L(g.corner, Math.min(r, ry), S(0, .7, a)), r, ry); o.ring({x: L(g.cx, X, a), y: L(g.cy, Y, a), hw: r, hh: ry, corner: c, tube: L(j ? Math.max(g.tube, 3.2 * m) : g.tube, A * .30, a) * (1 - w * .94), ghost: j ? 1 - S(.0, .11, k) : 0}); }
  const v = C((k - .47) / .33), flat = S(.70, .93, k), wob = .10 * Math.sin(C((k - .72) / .26) * Math.PI * 3) * Math.exp(-C((k - .72) / .26) * 2.6), r = A * .96 * Math.sqrt(mass), sp = Math.sin(Math.PI * travel), lit = S(.85, .97, k), sx = L(1 + .20 * sp * (wide ? 1 : .3), D.hw / Math.max(r, 1), flat) * (1 + wob), sy = L(1 - .12 * sp, D.hh / Math.max(r, 1), flat) * (1 - wob);
  if (r > 1) o.drop(X, Y, r, lit > 0 ? -S(.35, 1, lit) : 0, sx, sy);
  if (v > 0 && v < 1) for (let i = 0; i < 5; i++) { const w = i * 1.2566 + .5, d = .03 * i, p = C((v - d) / (1 - .12)); let rr = A * [.20, .15, .23, .13, .17][i] * S(0, .18, p) * (1 - S(.86, 1, p)); const dist = A * (.7 + 1.15 * Math.sin(Math.PI * p) ** .8 + .1 * i), an = w + p * 6.2, x = X + Math.cos(an) * dist * L(1, D.hw / D.hh, .5), y = Y + Math.sin(an) * dist * .82, l = Math.hypot(x - X, y - Y), room = l - r - rr; rr *= S(r * .84, r * 1.06, l); if (rr < .5) continue; o.drop(x, y, rr); if (room < 34 * m && l > r * .8) o.link(X + (x - X) * (r * .5 / l), Y + (y - Y) * (r * .5 / l), x, y, rr * 1.2, L(rr * .95, -2 * m, C(room / (34 * m))), rr * .8); }
  if (dim > 0) s.b = H.pane(R3, GATES, dim, TUNNEL); else s.b = {i: REC, alpha: lit, rect: label(X, Y, r * sx, r * sy)}; s.mirror = S(.70, .90, k); s.look = LABEL;
}

/* 5. the record goes soft and is poured into a pool that spreads until it is the whole floor */
function pour(o, k, H) {
  const {C, L, S, VH} = H, s = o.s, dim = 1 - S(.02, .15, k), up = S(.13, .33, k), r0 = A * .98, give = S(.40, .73, k), r = r0 * Math.sqrt(1 - give), px = L(D.cx, pool.x, S(.18, .42, k)), top = L(D.cy, D.cy - VH * .02, up), wob = .08 * Math.sin(k * 60) * Math.exp(-C((k - .15) / .3) * 3) * (k > .15 ? 1 : 0), sx = L(D.hw / r0, 1, up) * (1 + wob), sy = L(D.hh / r0, 1, up) * (1 - wob) * (1 + .10 * S(.3, .4, k)); s.k = 40 * m;
  if (r > .8) o.drop(px, top, r, -(1 - S(.0, .12, k)), sx, sy); s.b = {i: REC, alpha: dim, rect: label(px, top, r * sx, r * sy)}; s.mirror = 1 - S(.12, .34, k); s.look = LABEL;
  const Y = pool.y, t0 = .335, hit = .435, v = C((k - t0) / (hit - t0)), off = C((k - .715) / .075); if (k > t0 && off < 1) { const y0 = L(top + r * .55, Y, off * off), y1 = L(top + r0 * .9, Y, v * v), w = m * L(13, 5.5, S(.45, .72, k)) * (1 + .10 * Math.sin(k * 90)), head = v < 1 ? 17 * m * S(0, .16, v) : 9 * m; o.link(px, y0, px, y1, Math.max(w * .6, r * .55), L((Math.max(w * .6, r * .55) + head) / 2, Math.max(2.6 * m, w * .55), S(.12, .62, v)), v < 1 ? head : w * 1.05); if (v >= 1) o.drop(px, Y, 20 * m * (1 - S(.75, .82, k)) * S(hit, hit + .03, k), 0, 2.1, .42); }
  [hit, .492, .545, .60, .655, .71, .79].forEach((b, i) => o.ripple(px, (k - b) * 7, [1.5, .7, .8, .7, .75, .7, 1.2][i], Y, 3.4));
  const sp = C((k - hit) / (.95 - hit)); s.pool = [pool.h, px, 16 * sp ** 1.7 + (k > hit ? .12 : 0), S(hit, hit + .03, k)]; s.floor = {y: Y, k: .9 * S(.36, .46, k), fade: VH * .10};
}

/* pointing at a project: the letters drain to the floor, run together, and stand up again as a frame with that project in it */
const PEEK = [null, [WIN, null], [PAN, SCREEN], [GATES, [1280, 520, 850]], [REC, [1280, 676, 860]]];
function turn(o, H) {
  const {C, L, S, VW} = H, s = o.s, k = peek.k, F = N.floor; s.k = 34 * m; const a = 1 - S(0, .10, k); s.floor = {y: F, k: 1, fade: H.VH * (H.wide ? .042 : .055)};
  if (k < .44) glyph(s, H, k > .06 ? 990 - 1060 * S(.05, .42, k) : 1600, .35 * S(.05, .4, k), 0, 10 * S(.06, .4, k), a > 0 ? S(.35, 1, a) : 0); if (a > 0 && H.got[NAME] >= 0) s.a = {i: NAME, alpha: a, rect: [N.x, N.y, N.w, N.w * 1340 / 2560]};
  const near = S(.30, .54, k), half = L(960, 40, near) * N.u, w = L(7 * m, 40 * m, near) * S(.10, .30, k) * (1 - S(.52, .60, k)); if (w > .3) o.link(VW / 2 - half, F, VW / 2 + half, F, w * .3, w, w * .3);
  FEET.forEach(([X, Y], i) => { const t = S(.08 + i % 3 * .03, .26 + i % 3 * .03, k) * (1 - S(.34, .46, k)); if (t > .02) o.link(N.x + X * N.u, N.y + (Y - 6) * N.u, L(N.x + X * N.u, VW / 2, near * .6), F, 11 * m * t, 7 * m * t, 13 * m * t); });
  if (k > .48) { const lit = H.rise(o, PK, C((k - .48) / .52), Math.min(A * .62, PK.hh * .5) * S(.48, .56, k)), now = PEEK[peek.now], old = PEEK[peek.old]; if (lit > 0 && now) { if (old && peek.mix < 1) { s.a = H.pane(PK, old[0], 1, old[1]); s.b = H.pane(PK, now[0], peek.mix, now[1]); } else s.b = H.pane(PK, now[0], lit, now[1]); } }
}
$$('.idx a').forEach((a, i) => { const on = () => { peek.want = i + 1; }, off = () => { if (peek.want === i + 1) peek.want = 0; }; a.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') on(); }); a.addEventListener('pointerleave', off); a.addEventListener('focus', () => { if (a.matches(':focus-visible')) on(); }); a.addEventListener('blur', off); });

const fade = (e, a) => { a = Math.round(a * 100) / 100; if (e.dataset.a !== String(a)) { e.dataset.a = a; e.style.opacity = a; e.style.pointerEvents = a > .3 ? '' : 'none'; } if (a > .04) arrive(e); }; let mark = -1;
says.forEach((e, j) => e.addEventListener('focusin', () => { requestAnimationFrame(() => { if (!column && +e.dataset.a < .9 && ends.length) scrollTo({top: (j ? ends[j - 1] + .02 : 0) * innerHeight, behavior: 'instant'}); }); }));
function build(o, H) {
  const {S, C, L} = H, y = H.y, s = o.s; let i = 0; while (i < 5 && y >= ends[i]) i++; const k = i < 5 ? C((y - begins[i]) / 1.38) : 0;
  says.forEach((e, j) => fade(e, (j ? S(ends[j - 1] - .38, ends[j - 1] - .05, y) : 1) * (j < 5 ? 1 - S(begins[j] - .05, begins[j] + .19, y) : 1)));
  const on = Math.round(i + (k > .5 ? 1 : 0)) - 1; if (on !== mark) { mark = on; links.forEach((l, j) => { if (j === on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); }); }
  s.warm = [i + 1].filter((j) => j < 5 && H.got[j] <= 1e-9 || (j < 5 && k > .4)).filter((j) => j < 5);
  if (i === 0 && k === 0) {                                                 // the name
    if (peek.want && peek.k >= .97 && peek.want !== peek.now) { peek.old = peek.now; peek.now = peek.want; peek.mix = 0; } if (peek.want && peek.k < .5) peek.now = peek.want; peek.mix = Math.min(1, peek.mix + H.dt / .7); peek.k = C(peek.k + (peek.want ? 1 : -1) * H.dt / (peek.want ? 1.15 : .95)); const t = H.clock;
    if (peek.k > 0 && t > 3) { if (t < 4.2) H.clock = 4.2; turn(o, H); if (peek.now) s.warm = [PEEK[peek.now][0]]; return peek.k > .97 ? H.nearFrame(PK, H.P.x, H.P.y) : null; }
    const full = S(2.95, 3.7, t) * (H.got[NAME] >= 0 ? 1 : 0); s.k = 15 * m; s.glow = Math.min(15, 60 * N.u / 3); s.floor = {y: N.floor, k: 1, fade: H.VH * (H.wide ? .042 : .055)};
    if (t > 1.1) { const f = (t - 1.3) * 620; glyph(s, H, f < 960 ? f : 1600, 0, 0, 0, S(.35, 1, full)); } if (full > 0) s.a = {i: NAME, alpha: full, rect: [N.x, N.y, N.w, N.w * 1340 / 2560]};
    if (t < 4) intro(o, t, H); else if (t > 5) { const T = (t - 5) / 5.6, [X, Y] = FEET[[7, 0, 8, 5, 2][Math.floor(T) % 5]]; H.drip(o, N.x + X * N.u, N.y + (Y + 4) * N.u, N.floor, 13 * m, (T % 1) * 5.6 - .4); }
    s.warm.push(NAME); return H.nearName(N, BOX, H.P.x, H.P.y);
  }
  peek.k = peek.want = peek.now = 0; if (H.clock < 4) H.clock = 4;
  if (k > 0) {
    if (i === 0) { const full = 1 - S(0, .05, k); if (full > 0 && H.got[NAME] >= 0) { s.a = {i: NAME, alpha: full, rect: [N.x, N.y, N.w, N.w * 1340 / 2560]}; } drops(o, k, H); if (full > 0 && s.glyph) s.glyph.ghost = S(.35, 1, full); if (k < .06) s.glow = Math.min(15, 60 * N.u / 3); }
    else [null, pull, peel, close, pour][i](o, k, H); return null;
  }
  if (i === 5) { const d = Math.max(0, H.top - tops[5] * H.VH); H.lake(o, pool, H.top - tops[5] * H.VH); if (d) H.shift(s, -d); return null; }
  if (i === REC) { s.b = {i: REC, alpha: 1, rect: D.rect.slice()}; const dx = (H.P.x - D.cx) / D.hw, dy = (H.P.y - D.cy) / D.hh, l = Math.hypot(dx, dy) || 1, gx = D.cx + dx / l * D.hw, gy = D.cy + dy / l * D.hh; return {x: gx, y: gy, d: Math.hypot(H.P.x - gx, H.P.y - gy), in: l < 1, lens: l < 1}; }
  const R = [null, R1, R2, R3][i]; s.k = 42 * m; stand(s, R, H); o.ring(H.ringAt(R, 1)); s.b = i === WIN ? H.pane(R, WIN, 1) : i === PAN ? H.pane(R, PAN, 1, SCREEN) : H.pane(R, GATES, 1, TUNNEL);
  H.drip(o, R.cx + R.hw * [.38, -.52, .7, -.2][Math.floor(H.clock / 7.4) % 4], R.cy + R.hh + R.tube * .6, R.floor, 12 * m, (H.clock % 7.4) - 1); return H.nearFrame(R, H.P.x, H.P.y);
}
const H = Liquid({canvas: $('#metal'), films: ['name', 'window', 'pan', 'gates', 'record'].map(film), shape: {src: 'media/name-shape.png', box: BOX, d: 60, T: 1600}, layout, build, plain, start: (H) => { pause.onclick = () => { H.pause(!H.paused); press(H.paused); }; }});
})();
