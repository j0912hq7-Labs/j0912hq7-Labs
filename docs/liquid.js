/* liquid.js: the hand that holds the metal. Clock, films, the drop under the mouse, picture quality, and what happens without WebGL2.
   The page says what to draw for a given scroll; the same scroll always gives the same picture, forwards or backwards. */
(() => {
'use strict';
const C = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), L = (a, b, x) => a + (b - a) * x, S = (a, b, x) => { x = C((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const io = (x) => { x = C(x); return x < .5 ? 4 * x * x * x : 1 - (2 - 2 * x) ** 3 / 2; }, out = (x) => 1 - (1 - C(x)) ** 3;
const root = document.documentElement, Q = new URLSearchParams(location.search);

/* a frame: a bar of metal bent into a rounded rectangle, and the film inside it */
const frameOf = (cx, cy, hw, hh, tube, m) => { const corner = tube * 2.5; return {cx, cy, hw, hh, tube, corner, L: 2 * (hw + hh - 2 * corner) + Math.PI * corner, floor: cy + hh + tube + 30 * m, m}; };
const pane = (R, i, alpha, film) => { const e = R.tube * .9, w = R.hw - e, h = R.hh - e, dn = R.tube * .17, clip = [R.cx - w, R.cy - h - dn, w * 2, h * 2]; let rect = clip; if (film) { const [fx, fy, half] = film, k = w / half; rect = [R.cx - fx * k, R.cy - dn - fy * k, 2560 * k, 1340 * k]; } return {i, alpha, clip, rect, corner: R.corner - e}; };

/* a drop that swells under an edge, thins its neck, lets go and lands. T is in seconds */
function drip(o, x, y, floor, r, T) {
  const way = Math.max(8, floor - y - r * 1.4), fall = Math.sqrt(way / 1500) + .16, t = T - 1.7, g = S(0, 1.7, T); if (T < 0) return;
  if (t < 0) { o.link(x, y - r * .5, x, y + r * (-.55 + 1.15 * g * g), r * .7, L(r * .7, r * .34, g * g), r * (.35 + .5 * g)); return; }
  const b = t / fall, far = r * 5.4, free = fall * Math.sqrt(Math.min(1, far / way)), Y = y + r * .6 + way * Math.min(1, b * b), l = Y - y; if (l > 2 && t < free + .40) Goo.thread(o, x, y - r * .2, x, Math.min(Y, floor - r * .5), r * .72, r * .74, C(l / far), C((t - free) / .40), {ink: 0, rest: r * 1.6, neck: .40, beads: 2, home: 1});
  const back = C(t / (free + .3)); if (back < 1) o.drop(x, y - r * .3, r * .6 * (1 - S(.4, 1, back))); if (b < 1) { const v = Math.sin(Math.PI * Math.min(1, b * 1.2)) * .10; o.drop(x, Y, r * .84, 0, 1 - v, 1 + v * 1.3); }
  if (b >= 1) { const a = t - fall, w = 1 - S(0, .7, a); if (w > .01) o.link(x - r * 2.2 * out(a * 2.4), floor, x + r * 2.2 * out(a * 2.4), floor, r * .04, r * .42 * w, r * .04); o.ripple(x, a, .55); }
}
/* the pool under a frame climbs into it. g runs 0 to 1 and the two ends meet at the top */
const ringAt = (R, g, extra) => ({x: R.cx, y: R.cy, hw: R.hw, hh: R.hh, corner: R.corner, tube: R.tube, front: g >= 1 ? 1e5 : R.tube * 4 + g * (R.L / 2 + R.tube * 3), ...extra});
function rise(o, R, k, pool, jig = 0) {                                     // k 0..1: the last third of every change that ends in a frame
  const g = C((k - .09) / .74), gg = g * g * (3 - 2 * g) * .6 + g * .4, sy = L(.66, .30, S(0, .63, k)) + jig, r = pool * Math.sqrt(1 - S(.10, .88, k)), up = S(.10, .63, k), grow = S(.03, .30, k);
  if (r > .6) o.drop(R.cx, L(R.floor - r * sy, R.cy + R.hh, up), r, 0, 1 / Math.sqrt(sy), sy);
  if (gg > 0) o.ring(ringAt(R, gg >= .999 && k >= 1 ? 1 : gg, {tube: R.tube * L(.25, 1, grow), young: 1 - S(.69, .97, k), lag: R.tube * 3.4 * Math.sin(Math.PI * C((k - .10) / .74))}));
  return S(.75, .98, k);                                                    // how far the film is lit
}

/* a still pool filling the lower part of the screen; now and then one drop falls, and the mouse leaves small rings. y0 is how far its section has been scrolled */
let rings = [], wet = 0;
function lake(o, pool, y0) {
  const {VW, VH, C, L} = this, H = this, m = H.m, s = o.s, T = H.clock % 6.4, i = Math.floor(H.clock / 6.4) % 3, x = H.wide ? VW * [.655, .70, .625][i] : VW * [.92, .90, .94][i], Y = pool.h + VH * [.141, .10, .19][i], fall = .62, t = (T - .4) / fall, q = H.calm ?? 1; s.k = 40 * m;
  if (t > 0 && t < 1) { const y = L(-60, Y - 10, t * t), r = 15 * m * q; o.link(x, y - r * (1 + 2.8 * t), x, y, r * .05, r * .42, r); } o.ripple(x, T - .4 - fall, 1.35 * q, Y, 3.6); { const a = T - .4 - fall; if (a > 0 && a < .7 && q > .9) o.link(x, Y, x, Y - 34 * m * Math.sin(Math.PI * C(a / .62)), 12 * m * (1 - C(a / .7)), 3 * m * (1 - 2 * C(a / .6)), 7 * m * (1 - C(a / .66) ** 2)); }
  s.pool = [pool.h, pool.x, 16, 1]; s.floor = {y: Y, k: .9, fade: VH * .10}; if (H.P.seen && !H.P.away && H.P.ty > pool.h - y0 + 8 && H.clock - wet > .22) { wet = H.clock; rings.push([H.P.x, H.clock, H.P.y + y0]); } rings = rings.filter((r) => H.clock - r[1] < 2.6).slice(-5); for (const r of rings) o.ripple(r[0], H.clock - r[1], .34, r[2], 2.6);
}

window.Liquid = (cfg) => {
  const cv = cfg.canvas, films = cfg.films, H = {cv, VW: 0, VH: 0, wide: true, m: 1, clock: 0, paused: false, y: 0, top: 0, got: films.map(() => -1), sdf: null, C, L, S, io, out, drip, rise, ringAt, frameOf, pane, lake, Q};
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const compact = matchMedia('(max-aspect-ratio: 95/100), (max-width: 819px)');
  let M = null, alive = false, dead = false, qual = 1, q = 1, sm = null, last = 0, born = 0, raf = 0, slow = 0, frames = 0, was = null, settled = false, drawn = NaN, asked = 0, lost = 0, hold = null, idle = 9, again = false, stuck = 0, pics = null, tq = null, pend = [];
  const stat = {ms: 0, gpu: 0, max: 0};
  const surface = cfg.surface;
  let visible = true;
  const canDraw = () => alive && visible && !document.hidden && (!cfg.active || cfg.active());
  const plain = () => {
    alive = false;
    cv.classList.remove('on');
    root.classList.remove('fx');
    films.forEach((_, i) => load(i, false));
    cfg.plain(H);
  };
  if (reduced.matches || Q.has('plain') || !window.Metal || !(M = Metal(cv))) { cfg.plain(H); return H; }
  const ready = (f) => { if (f.v.dataset.ready) return; f.v.dataset.ready = 1; for (const s of f.v.querySelectorAll('source')) s.src = s.dataset.src; f.v.preload = 'auto'; f.v.load(); };
  function load(i, on) { const f = films[i], v = f && f.v; if (!v || !M) return; if (on) ready(f); if (on && !H.paused && !document.hidden) { if (v.paused) v.play().catch(() => 0); } else if (!v.paused) v.pause(); if (on && v.readyState >= 2 && v.currentTime !== H.got[i] && !v.seeking && M.film(i, v)) H.got[i] = v.currentTime || 1e-9; }
  function layout() {
    H.VW = cv.clientWidth || root.clientWidth;
    H.VH = cv.clientHeight || innerHeight;
    H.wide = !compact.matches;
    cfg.layout(H);
    const pixelBudget = H.wide ? 3.7e6 : 1.05e6;
    q = Math.max(.5, Math.min(devicePixelRatio || 1, Math.sqrt(pixelBudget / (H.VW * H.VH)), 2) * qual);
    M.size(H.VW, H.VH, q);
  }

  /* the drop under the mouse: the only thing here with inertia */
  const P = H.P = {x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, on: 0, seen: false, small: 0, lens: 0, tie: null};
  if (matchMedia('(hover:hover) and (pointer:fine)').matches || Q.has('mouse')) {
    const target = surface || root;
    target.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const bounds = cv.getBoundingClientRect();
      P.tx = event.clientX - bounds.left;
      P.ty = event.clientY - bounds.top;
      if (!P.seen) {
        P.seen = true;
        P.x = P.tx;
        P.y = P.ty;
      }
      P.over = !!event.target.closest?.(cfg.words || 'a,button');
      P.away = false;
    }, {passive: true});
    target.addEventListener('pointerleave', () => { P.away = true; });
  }
  H.nearFrame = (R, x, y) => { const px = x - R.cx, py = y - R.cy, bx = R.hw - R.corner, by = R.hh - R.corner, ax = Math.abs(px), ay = Math.abs(py); let gx, gy; if (ax > bx && ay > by) { const l = Math.hypot(ax - bx, ay - by) || 1; gx = bx + (ax - bx) / l * R.corner; gy = by + (ay - by) / l * R.corner; } else if (ax - bx > ay - by) { gx = R.hw; gy = ay; } else { gx = ax; gy = R.hh; } gx = R.cx + Math.sign(px || 1) * gx; gy = R.cy + Math.sign(py || 1) * gy; return {x: gx, y: gy, d: Math.hypot(x - gx, y - gy) - R.tube, in: ax < R.hw && ay < R.hh, lens: ax < R.hw && ay < R.hh}; };
  H.nearName = (N, B, x, y) => { const s = H.sdf; if (!s) return null; const at = (X, Y) => { const i = Math.round((X - B[0]) / 2), j = Math.round((Y - B[1]) / 2); if (i < 0 || j < 0 || i >= s.w || j >= s.h) return 60; const o = (j * s.w + i) * 4; return (s.d[o] * 256 + s.d[o + 1]) / 65535 * 120 - 60; }, X = (x - N.x) / N.u, Y = (y - N.y) / N.u, d = at(X, Y); if (d > 58) return null; const gx = at(X + 8, Y) - at(X - 8, Y), gy = at(X, Y + 8) - at(X, Y - 8), l = Math.hypot(gx, gy) || 1; return {x: x - gx / l * (d + 14) * N.u, y: y - gy / l * (d + 14) * N.u, d: d * N.u, in: d < 6, tiny: d < 6}; };
  function mouse(o, n, dt) {
    if (!P.seen) return; const show = P.away || H.paused || root.scrollHeight < 10 ? 0 : 1, f = (r) => Math.min(1, dt * r); P.on += (show - P.on) * f(8); P.small += ((P.over ? 1 : n && n.tiny ? .72 : 0) - P.small) * f(10); P.lens += ((n && n.lens && !P.over ? 1 : 0) - P.lens) * f(9);
    const r = L(L(20, 46, P.lens), 0, P.small) * P.on * C(H.m, .8, 1.2); let ax = (P.tx - P.x) * 150 - P.vx * 24.5, ay = (P.ty - P.y) * 150 - P.vy * 24.5;
    if (n && !n.bare && !P.away && !P.tie && !n.in && n.d - r < 24 && P.small < .4) P.tie = {x: n.x, y: n.y, a: 0};
    if (P.tie) { const T = P.tie, l = Math.hypot(P.x - T.x, P.y - T.y), room = l - r; if (n && room < 26) { T.x += (n.x - T.x) * f(5); T.y += (n.y - T.y) * f(5); } T.a = Math.min(1, T.a + dt * 7); const hold = C(1 - room / 130); ax += (T.x - P.x) * 34 * hold; ay += (T.y - P.y) * 34 * hold;       // the place it touched stays put; the bridge gets thinner until it lets go
      const ux = (P.x - T.x) / (l || 1), uy = (P.y - T.y) / (l || 1); if (!n || P.away || room > 118 || n.in || P.small > .6) { P.snap = {x: T.x, y: T.y, t: 0, X: P.x - ux * r * .8, Y: P.y - uy * r * .8, r: Math.max(6, r * .5)}; P.tie = null; } else if (room < 12) o.link(T.x, T.y, P.x, P.y, 15 * T.a, 13 * T.a, r * .75); else window.Goo.thread(o, T.x, T.y, P.x - ux * r * .7, P.y - uy * r * .7, 15 * T.a, Math.max(5, r * .62) * T.a, C(room / 118), 0, {ink: 0, rest: 20}); }
    if (P.snap) { const Z = P.snap; Z.t += dt / .62; if (Z.t >= 1) P.snap = null; else { const ux = Z.X - Z.x, uy = Z.Y - Z.y; window.Goo.thread(o, Z.x, Z.y, Z.X + (P.x - Z.X) * S(0, .7, Z.t), Z.Y + (P.y - Z.Y) * S(0, .7, Z.t), 15 * (1 - S(.5, 1, Z.t)), Z.r, 1, Math.max(.001, Z.t), {ink: 0, rest: 20, beads: 3}); } }
    for (let i = 0; i < 2; i++) { P.vx += ax * dt / 2; P.vy += ay * dt / 2; P.x += P.vx * dt / 2; P.y += P.vy * dt / 2; } const v = Math.hypot(P.vx, P.vy), st = Math.min(.9, v / 1500) * r / (v || 1); if (r > .5) o.link(P.x - P.vx * st * 1.5, P.y - P.vy * st * 1.5, P.x, P.y, r * (1 - Math.min(.55, v / 2600)), r * .92, r, P.lens * .96); o.s.lens = r;
  }
  function pen() {
    const s = {t: H.clock, drops: [], shape: [], links: [], ripples: [], rings: [], tint: [], barbs: [], spikes: 0, k: 40, glow: 15, glyph: null, a: null, b: null, floor: null, pool: null, mirror: 0};
    const put = (x, y, ax, ay, r, mid, r2, share, bx, by, ink, k, coat, kind, bead) => s.barbs.push(x, y, ax, ay, r, mid, r2, share, bx, by, ink > .5 ? -16 : 16, Math.min(k, 32), coat, kind, 0, bead);
    const me = {s, ink: 0,                                                    // ink: how much of a drop is black, 0 to 1; the black leaves from the top
      barb: (x, y, ax, ay, {r, tip = .45, share = .34, bx = 0, by = 0, k = r, coat = 0, bead = 0, ink = 1}) => put(x, y, ax, ay, r, tip, tip, share, bx, by, ink, k, coat, 0, bead), thread: (x, y, ax, ay, {r, mid, r2, share = 0, bx = 0, by = 0, k = r, bead = 0, ink = 1}) => put(x, y, ax, ay, r, mid, r2, share, bx, by, ink, k, 0, 1, bead),
      bump: (x, y, ax, ay, r, h) => put(x, y, ax, ay, r, h, 0, 0, 0, 0, 1, 0, 0, 2, 0), seed: (x, y, coat) => put(x, y, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, coat, 3, 0), dot: (x, y, r, ink = 1) => { s.drops.push(x, y, r, 0); s.shape.push(1, 1, ink ? 1 : 0, 0); },
      drop: (x, y, r, c = 0, sx = 1, sy = 1) => { if (r > .3) { s.drops.push(x, y, r, c); s.shape.push(sx, sy, me.ink, (s.drops.length * .7) % 6.28); } }, link: (a, b, c, d, r0, r1, r2, g = 0) => { s.links.push(a, b, c, d, r0, r1, r2, g); s.tint.push(me.ink > .5 ? 1 : 0); }, ring: (r) => s.rings.push(r), ripple: (x, age, amp, y = 0, life = 1.9) => { if (age > 0 && age < life) s.ripples.push({x, age, amp, y}); }}; return me;
  }
  const shift = (s, d) => { for (let i = 1; i < s.drops.length; i += 4) s.drops[i] += d; for (let i = 1; i < s.links.length; i += 8) { s.links[i] += d; s.links[i + 2] += d; } for (const r of s.rings) r.y += d; for (let i = 1; i < s.barbs.length; i += 16) s.barbs[i] += d; for (const f of [s.a, s.b]) if (f) { const own = f.rect !== f.clip; f.rect[1] += d; if (f.clip && own) f.clip[1] += d; } if (s.floor) s.floor.y += d; if (s.pool) s.pool[0] += d; for (const r of s.ripples) if (r.y) r.y += d; };
  H.shift = shift;
  const go = () => { if (!raf && canDraw()) raf = requestAnimationFrame(tick); }; let bad = 0;
  const tick = (now) => { try { frame(now); bad = 0; } catch (e) { console.error('liquid.js', e); if (++bad > 2) { dead = true; plain(); } } };                    // a scene that throws again and again gives way to the plain page
  function frame(now) {
    raf = 0;
    if (!canDraw()) return;
    if (again) {
      again = false;
      layout();
      drawn = NaN;
    }
    if (M.failed) return plain();
    go();
    if (dead || !M.ready()) {
      if (!born && now - asked > 9000) plain();
      return;
    }
    const raw = (now - last) / 1000, dt = Math.min(.04, raw > 0 ? raw : .016); last = now; if (!born) { born = now; stat.start = Math.round(performance.now()); cv.classList.add('on'); }
    const y = scrollY / H.VH; if (sm === null) sm = y; sm += (y - sm) * (1 - Math.exp(-dt * 10)); if (Math.abs(y - sm) < .0004) sm = y; idle = Math.abs(y - sm) > .003 ? 0 : idle + dt; H.stir = hold ? (hold.still ? 0 : 1) : 1 - S(.02, .24, idle); if (!H.paused) H.clock += Math.min(.1, raw > 0 ? raw : .016);
    if (H.paused && !hold && frames > 2 && P.on < .01 && sm === y && sm === drawn) { cancelAnimationFrame(raf); raf = 0; return; } drawn = sm;      // paused and nothing moved: stop drawing
    if (hold) { sm = hold.y; if (hold.t !== undefined) H.clock = hold.t; } H.y = sm; H.top = hold ? hold.y * H.VH : scrollY; H.dt = hold && hold.mouse ? hold.mouse[2] : hold || H.paused ? 0 : dt; if (hold && hold.mouse) { P.tx = hold.mouse[0]; P.ty = hold.mouse[1]; }
    const o = pen(), near = cfg.build(o, H); if (!near && near !== null) { films.forEach((f, i) => load(i, false)); return; }
    const use = new Set([o.s.a && o.s.a.i, o.s.b && o.s.b.i, ...(o.s.warm || [])]);
    films.forEach((f, i) => { if (hold && hold.v !== undefined) { if (!use.has(i)) return; const v = f.v, t = hold.v % ((v.duration || 99) - .05); ready(f); v.pause(); if (!v.seeking && Math.abs(v.currentTime - t) > .012) v.currentTime = t; if (v.readyState >= 2 && !v.seeking && M.film(i, v)) H.got[i] = v.currentTime || 1e-9; } else load(i, use.has(i)); });
    if (!hold) mouse(o, near, dt); else if (hold.mouse) { const h = hold.mouse; if (!P.seen) { P.seen = true; P.x = h[0]; P.y = h[1]; } P.away = false; P.tx = h[0]; P.ty = h[1]; mouse(o, near, h[2]); } const st = o.s, gl = M.gl; let qy = null; if (tq && pend.length < 4) { qy = gl.createQuery(); gl.beginQuery(tq.TIME_ELAPSED_EXT, qy); } M.render(st); if (qy) { gl.endQuery(tq.TIME_ELAPSED_EXT); pend.push(qy); }
    if (tq && pend.length && gl.getQueryParameter(pend[0], gl.QUERY_RESULT_AVAILABLE)) { const x = gl.getQueryParameter(pend[0], gl.QUERY_RESULT) / 1e6; if (!gl.getParameter(tq.GPU_DISJOINT_EXT)) { stat.gpu = stat.gpu ? L(stat.gpu, x, .08) : x; stat.max = Math.max(stat.max, x); } gl.deleteQuery(pend.shift()); }
    stat.ms = L(stat.ms, Math.min(raw, .25) * 1000, .05); stat.links = Math.max(stat.links || 0, st.links.length / 8); stat.drops = Math.max(stat.drops || 0, st.drops.length / 4); stat.q = q; stat.spikes = st.spikes; stat.barbs = Math.max(stat.barbs || 0, st.barbs.length / 16); frames++; slow = raw > .024 && raw < 1.2 && !(tq && stat.gpu > 0 && stat.gpu < 11) ? slow + 1 : Math.max(0, slow - .5);
    if (slow > 40 && frames > 80 && !hold) {                                // too slow: a third fewer lines each way, twice at most. If that did not help, the lines were not the trouble
      slow = 0; if (settled) { if (stat.ms > 60 && ++stuck > 2) { dead = true; return plain(); } } else if (was && stat.ms > was.ms * .88) { qual = was.q; settled = again = true; } else if (qual > .42) { was = {ms: stat.ms, q: qual}; qual *= .66; again = true; } else settled = true;
    }
  }
  const img = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const feed = () => { M.matcap(pics[0]); M.matcap(pics[1], 1); M.matcap(pics[3], 2); if (pics[2]) M.shape(pics[2], cfg.shape); films.forEach((f, i) => { const put = () => { if (H.got[i] < 0 && M.film(i, f.still)) H.got[i] = 1e-9; }; if (!f.still) { f.still = new Image(); f.still.src = f.poster; } if (f.still.complete && f.still.naturalWidth) put(); else f.still.addEventListener('load', put, {once: true}); }); };
  Promise.all([img('media/matcap.png'), img('media/matcap-drop.png'), cfg.shape ? img(cfg.shape.src) : null, img('media/matcap-ink.png')]).then((p) => {
    if (reduced.matches) return plain(); pics = p; feed(); if (p[2]) { const b = p[2], c = document.createElement('canvas'), h = b.naturalHeight / 2; c.width = b.naturalWidth; c.height = h; const x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(b, 0, 0); const full = document.createElement('canvas'); full.width = c.width; full.height = h * 2; const fx = full.getContext('2d', {willReadFrequently: true}); fx.drawImage(b, 0, 0); H.sdf = {w: c.width, h, d: fx.getImageData(0, 0, c.width, h * 2).data}; }
    root.classList.add('fx');
    alive = true;
    layout();
    if (cfg.start) cfg.start(H);
    const requestLayout = () => {
      if (!alive) return;
      again = true;
      go();
    };
    addEventListener('resize', requestLayout, {passive: true});
    if (surface) {
      new ResizeObserver(requestLayout).observe(surface);
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        H.wake();
      }).observe(surface);
    } else {
      addEventListener('scroll', go, {passive: true});
    }
    document.fonts.ready.then(requestLayout);
    tq = M.gl.getExtension('EXT_disjoint_timer_query_webgl2');
    if (Q.has('t')) H.clock = +Q.get('t');
    document.addEventListener('visibilitychange', H.wake);
    last = asked = performance.now();
    go();
  }).catch((e) => { console.warn('liquid.js', e); plain(); });
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); dead = true; tq = null; pend = []; clearTimeout(lost); const wait = () => { if (dead && alive) { if (document.hidden) lost = setTimeout(wait, 1500); else plain(); } }; lost = setTimeout(wait, 2500); });
  cv.addEventListener('webglcontextrestored', () => { clearTimeout(lost); const n = Metal(cv); if (!n) return plain(); M = n; tq = M.gl.getExtension('EXT_disjoint_timer_query_webgl2'); stat.gpu = 0; dead = false; if (!pics || !alive) return; H.got.fill(-1); feed(); root.classList.add('fx'); layout(); dead = false; drawn = NaN; last = performance.now(); go(); });
  reduced.addEventListener('change', () => { if (reduced.matches && alive) { dead = true; plain(); } });
  H.wake = () => {
    last = performance.now();
    if (!born) asked = last;
    drawn = NaN;
    if (canDraw()) {
      go();
    } else {
      films.forEach((_, i) => load(i, false));
    }
  };
  H.pause = (on) => { H.paused = on; if (on) P.tie = P.snap = null; root.classList.toggle('paused', on); drawn = NaN; go(); };
  window.STAGE = {stat, H, hold: (h) => { hold = h; if (h) { root.style.scrollBehavior = 'auto'; scrollTo(0, h.y * H.VH); sm = h.y; } }, get frames() { return frames; }, get M() { return M; }, quality: (v) => { qual = v; settled = true; layout(); }};
  return H;
};
})();
