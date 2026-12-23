/* goo.js: how the black metal behaves. Slow to gather, quick to stab, a short shiver, then it goes soft and crawls back.
   Everything is worked out from a time that is handed in: the clock on the first screen, the scroll position everywhere else. Nothing is random and nothing is remembered,
   except the fingers that reach for the mouse. */
(() => {
'use strict';
const C = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), L = (a, b, x) => a + (b - a) * x, S = (a, b, x) => { x = C((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const seeded = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/* one burst. T is seconds since it began: gather .18, stab .07, shiver .22, go soft and crawl back .88 */
const ENV = {gather: .18, stab: .07, hold: .22, back: .88}, END = ENV.gather + ENV.stab + ENV.hold + ENV.back + .14;   // .14: the last cluster starts this much later
function env(T, late = 0, slow = 0) {
  const t = T - late, a = ENV.gather, b = a + ENV.stab, c = b + ENV.hold + slow * .15, g = C((t - c) / (ENV.back - .15)), up = C((t - a) / ENV.stab);
  return {seed: S(0, a, t), len: (1 - (1 - up) ** 2.4) * (1 - g ** 1.5) ** 1.5 * (1 - .12 * S(0, .3, g)), soft: S(0, .5, g), gone: g, shake: S(a, b, t) * (1 - S(b + .07, b + .21, t)), up};
}
/* scroll to burst time: out in .04, held for .05, back over .18. knots are [progress, time] */
const knots = (list) => (k) => { if (k <= list[0][0]) return list[0][1]; for (let i = 1; i < list.length; i++) if (k <= list[i][0]) return L(list[i - 1][1], list[i][1], (k - list[i - 1][0]) / (list[i][0] - list[i - 1][0])); return list.at(-1)[1]; };

/* where barbs can grow on the letters: a few clusters on each, one long barb with shorter ones leaning away from it. d is the packed distance picture, in steps of 2 film pixels */
function seeds(sdf, box, grow = 1) {
  const {w, h, d} = sdf, at = (i, j) => { if (i < 0 || j < 0 || i >= w || j >= h) return 60; const o = (j * w + i) * 4; return (d[o] * 256 + d[o + 1]) / 65535 * 120 - 60; }, rnd = seeded(912);
  const rim = [], cols = new Uint8Array(w); for (let j = 2; j < h - 2; j++) for (let i = 2; i < w - 2; i++) { const v = at(i, j); if (v < 0) cols[i] = 1; if (v > -1.3 && v <= .7) { const gx = at(i + 4, j) - at(i - 4, j), gy = at(i, j + 4) - at(i, j - 4), l = Math.hypot(gx, gy) || 1; rim.push({i, j, x: box[0] + i * 2, y: box[1] + j * 2, nx: gx / l, ny: gy / l}); } }
  const ranges = []; for (let i = 0, a = -1; i <= w; i++) { const on = i < w && cols[i]; if (on && a < 0) a = i; if (!on && a >= 0) { ranges.push([a, i]); a = -1; } }
  const free = (p, nx, ny, len) => { len *= grow; let m = 1e9; for (let s = 12; s <= len; s += 8) m = Math.min(m, at(Math.round(p.i + nx * s / 2), Math.round(p.j + ny * s / 2)) - Math.min(s * .35, 22)); return m > -1.5 && at(Math.round(p.i + nx * len / 2), Math.round(p.j + ny * len / 2)) > Math.min(16, len * .3); };
  const out = [], bumps = [], letters = ranges.map(([a, b]) => rim.filter((p) => p.i >= a && p.i < b));
  letters.forEach((R, n) => {
    const mains = [], want = R.length > 260 ? 4 : 3; for (let tries = 0; tries < 400 && mains.length < want; tries++) { const p = R[Math.floor(rnd() * R.length)], len = 86 + rnd() * 38; if (mains.some((q) => Math.hypot(q.x - p.x, q.y - p.y) < 92) || !free(p, p.nx, p.ny, len) || (p.ny > .55 && rnd() < .5)) continue; mains.push(p); out.push({p, nx: p.nx, ny: p.ny, len, r: 28 + rnd() * 7, n, main: 1, f: rnd(), late: p.late = rnd(), curl: (rnd() - .5) * .8}); }
    for (const p of mains.slice()) { const tx = -p.ny, ty = p.nx; let k = 0; for (const [s, z] of [[-1, 36 + rnd() * 10], [1, 32 + rnd() * 12], [rnd() < .5 ? -1 : 1, 66 + rnd() * 14]]) { if (k === 2 && rnd() < .6) continue; const X = p.x + tx * s * z, Y = p.y + ty * s * z; let best = null, bd = 18; for (const c of R) { const e = Math.hypot(c.x - X, c.y - Y); if (e < bd && c.nx * p.nx + c.ny * p.ny > .1) { bd = e; best = c; } } if (!best) continue; let nx = best.nx + tx * s * .34, ny = best.ny + ty * s * .34; const l = Math.hypot(nx, ny); nx /= l; ny /= l; const len = (k++ < 2 ? 30 + rnd() * 26 : 20 + rnd() * 14); if (free(best, nx, ny, len)) out.push({p: best, nx, ny, len, r: 13 + len * .17, n, main: 0, f: rnd(), late: p.late, curl: (rnd() - .5) * .7}); } }
    for (let t = 0, m = 0; t < 900 && m < 3; t++) { const p = R[Math.floor(rnd() * R.length)]; let x = p.i - p.nx * 14, y = p.j - p.ny * 14; if (at(Math.round(x), Math.round(y)) > -24) continue; x = box[0] + x * 2; y = box[1] + y * 2; if (bumps.some((b) => Math.hypot(b.x - x, b.y - y) < 78)) continue; const br = 20 + rnd() * 18; bumps.push({x, y, n, ax: (rnd() - .5) * br * .9, ay: (rnd() - .6) * br * .9, r: br, f: rnd()}); m++; }
  });
  const t = (p) => { const o = ((p.j + h) * w + p.i) * 4; return sdf.t ? sdf.t[(p.j * w + p.i)] : (d[o] * 256 + d[o + 1]) / 65535 * 1600; };
  for (const s of out) s.t = t(s.p); for (const p of rim) p.tt = t(p); const thin = []; for (const R of letters) for (const p of R) if (!thin.some((q) => Math.abs(q.x - p.x) < 13 && Math.abs(q.y - p.y) < 13 && Math.hypot(q.x - p.x, q.y - p.y) < 13)) thin.push(p);
  const fill = []; for (const p of thin) if ([...out.map((s) => s.p), ...fill].every((q) => Math.hypot(q.x - p.x, q.y - p.y) > 66)) fill.push(p);       // places the black would otherwise reach late
  return {out, bumps, fill, rim: thin, count: ranges.length};
}

/* one barb: it shivers while e.shake lasts, then sags and rounds off as it goes soft */
function grow(o, H, q, e, x, y, nx, ny, r, len, coat, stir) {
  const m = H.m, hz = H.hz || 11, a = (1.4 + .85 * q.main) * Math.min(1.1, m + .2) * Math.min(1, 12 / hz) * e.shake * stir * C(len / 16), w = Math.sin(H.clock * 2 * Math.PI * hz * (1 + .12 * (q.f - .5)) + q.f * 6.283) * a, sag = len * .62 * e.soft, curl = (q.curl || 0) * len * (1 - .6 * e.soft);
  const z = r * (q.back ?? .75); o.barb(x - nx * z, y - ny * z, nx * (len + z), ny * (len + z), {r: r * L(1, .82, e.soft), tip: L(.45, 1.1 * m, e.soft), share: q.fat || .34, bx: -ny * (w + curl), by: nx * (w + curl) + sag, k: r * 1.35, coat, bead: q.main && q.f < .5 && e.soft > .02 ? r * .20 * e.soft * S(0, 14, len) : 0});
}
/* barbs on any other body, a frame or a drop. list: {x, y, nx, ny, len, r, main, f, late}; gap: how much later the last one starts, in seconds; coat: how far the black runs out of each root */
function spray(o, list, T, H, {power = 1, coat = 0, stir = 1, gap = .06} = {}) {
  let live = 0; for (const q of list) { q.fat ||= .52;
    const t = T - q.late * gap - (q.main ? 0 : .018), e = env(t, 0, q.f); if (e.seed <= 0 || e.gone >= 1) continue; const r = q.r * (.45 + .55 * power), len = q.len * power * e.len, c = coat * S(0, .40, t) * (1 - S(.62, END - .04, t));
    if (e.up <= 0 || len < 1.2) { if (c > .4) o.seed(q.x - q.nx * r * .4, q.y - q.ny * r * .4, c); continue; } grow(o, H, q, e, q.x, q.y, q.nx, q.ny, r, len, c, stir); if (len > 3) live++;
  } return live;
}

/* the burst on the letters. N is where the letters stand, warp moves a film point to the screen the way the melting letters move */
function burst(o, s, T, H, opt) {
  const {N, m, warp, front = 1e5, power = 1, sweep = 0, pick = null, cover = 1, stir = 1, fade = 1} = opt, u = N.u * (H.wide ? 1 : 1.25), small = Math.min(1, N.u / .5); let live = 0; o.s.puff = 5.5 * m * small * (.4 + .6 * power) * S(.02, .15, T) * (1 - S(.17, .27, T));   // the black swells, then draws back as it stabs
  for (const q of s.out) {
    if (pick && !pick(q)) continue; const late = sweep * q.p.x / 2560 + q.late * .06 + (q.main ? 0 : .018), e = env(T, late, q.f); if (e.seed <= 0 || (e.gone >= 1 && !opt.keep)) continue;
    const here = S(0, 90, front - q.t), [x, y] = warp(q.p.x, q.p.y), r = Math.min(q.r * u, 28 * m) * (.45 + .55 * power), len = q.len * u * power * e.len * here * fade, nx = q.nx, ny = q.ny, up = e.up > 0 && len > 1.2 && (H.wide || q.main || q.f < .45);
    const coat = (cover > 0 ? L(7 * m, (opt.reach || 64) * u, S(.12, .46, T - late)) * S(0, .10, T - late) * (opt.keep ? 1 : 1 - S(.62, END - .04, T - late)) * (opt.keep ? 1 : L(.62, 1, power)) : 0) * S(-40, 30, front - q.t) * fade;
    if (!up) { if (coat > .4) o.seed(x - nx * r * .4, y - ny * r * .4, coat); continue; }
    grow(o, H, q, e, x, y, nx, ny, r, len, coat, stir); if (len > 3) live++;
  }
  if (opt.keep) for (const p of s.fill) { const t = T - sweep * p.x / 2560 - .08, r = L(0, (opt.reach || 64) * u, S(.10, .40, t)) * S(-40, 30, front - 1e-3 - p.tt); if (r > .5) { const [x, y] = warp(p.x, p.y); o.seed(x, y, r); } }
  if (opt.bumps !== false) for (const b of s.bumps) { if ((pick && !pick(b)) || (!H.wide && b.f > .4)) continue; const e = env(T, sweep * b.x / 2560 + b.f * .03), z = e.len * power * S(0, .22, T) * fade; if (z < .03) continue; const [x, y] = warp(b.x, b.y); o.bump(x, y, b.ax * u, b.ay * u, b.r * u, b.r * .95 * u * z); live++; }
  return live;
}

/* a thread between two bodies. It gets thinner as it gets longer, lets go away from its middle, both ends run home and round off, and the beads left behind are taken back.
   pull is how far it is from letting go (0..1), after runs 0..1 from the moment it lets go */
function thread(o, x0, y0, x1, y1, r0, r1, pull, after, {rest = 24, neck = .63, sag = 0, ink = 1, beads = 2, home = -1, flow = .5} = {}) {
  const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy); if (l < 1) return; const thin = Math.min(1, Math.sqrt(rest / Math.max(l, rest))), mid = Math.min(r0, r1) * .62 * thin, n0 = Math.max(.5, mid * .16), nx = x0 + dx * neck, ny = y0 + dy * neck + sag * 4 * neck * (1 - neck), sa = sag * neck * neck, sb = sag * (1 - neck) ** 2, foot = L(1, .72, pull);
  const slope = (r, n, z = mid) => C(2 * (z - n) / Math.max(1, r - n), 0, .55);                      // how evenly it narrows on its way to the neck
  if (after <= 0) { const n = L(mid, n0, S(.55, 1, pull)); for (const [x, y, r, b] of [[x0, y0, r0, sa], [x1, y1, r1, sb]]) o.thread(x, y, nx - x, ny - y, {r: r * foot, mid: n, r2: n, share: slope(r * foot, n), ink, k: r * flow, by: b}); return; }
  const run = 1 - (1 - C(after / .24)) ** 2.2, drop = S(.18, .62, after), fat = L(n0, mid * 2.3, S(0, .22, after)) * (1 - S(.30, .60, after)), body = L(n0, mid * .75, S(0, .10, after));                // 1. the two ends run home, 2. they round off, 3. they are gone
  for (const [ax, ay, r, f] of [[x0, y0, r0, neck], [x1, y1, r1, neck - 1]]) { const q = f * (1 - run) * .94 + f * .06 * (1 - drop), ex = dx * q, ey = dy * q + sag * 4 * Math.abs(q) * (1 - Math.abs(q)), len = Math.hypot(ex, ey), rr = r * .72 * (1 - S(.35, .8, after)), n = Math.max(.5, Math.min(body, rr * .8)); if (len > .8 && rr > .3) o.thread(ax, ay, ex, ey, {r: rr, mid: n, r2: Math.max(n, fat), share: slope(rr, n, mid * (1 - run * .5)), ink, k: r * flow, bead: Math.max(n, fat) * 1.02, by: sag * q * q}); }
  for (let i = 0; i < beads; i++) { const p0 = neck + [-.10, .085, -.21][i], size = Math.max(mid, 1.5 * Math.min(1.3, r0 / 9)) * [1.7, 1.2, .85][i], to = home >= 0 ? home : p0 < neck ? 0 : 1, y = S(.22 + i * .07, .90 + i * .04, after), p = L(p0, to, y * y), r = size * S(.02, .16, after) * (1 - S(.97, 1, y)); if (r > .9) o.dot(x0 + dx * p, y0 + dy * p + sag * 4 * p * (1 - p) * (1 - y), r, ink); }
}

/* the letters reach for the mouse with three to five fingers. They creep out and creep back; this is the one place that remembers */
let fingers = [];
function reach(o, s, N, H, dt, on) {
  const P = H.P, m = H.m, u = N.u, X = (P.x - N.x) / u, Y = (P.y - N.y) / u; let near = [];
  if (on && P.seen && !P.away && P.small < .9) { const c = []; for (const p of s.rim) { const e = Math.hypot(p.x - X, p.y - Y); if (e < 235 && ((X - p.x) * p.nx + (Y - p.y) * p.ny) / (e || 1) > .30) c.push([e, p]); } c.sort((a, b) => a[0] - b[0]); for (const [e, p] of c) { if (near.length >= 5) break; if (near.every((q) => Math.hypot(q.p.x - p.x, q.p.y - p.y) > 36)) near.push({p, e}); } if (near.length < 3 || near[0].e > 200) near = []; }
  for (const n of near) if (fingers.length < 10 && !fingers.some((f) => Math.hypot(f.p.x - n.p.x, f.p.y - n.p.y) < 22)) fingers.push({p: n.p, a: 0, w: 0, f: (n.p.x * .37) % 1});
  for (const f of fingers) { const i = near.findIndex((n) => Math.hypot(f.p.x - n.p.x, f.p.y - n.p.y) < 22), e = Math.hypot(f.p.x - X, f.p.y - Y), want = i < 0 ? 0 : [1, .74, .60, .46, .36][i] * S(330, 130, e); f.a += (want - f.a) * Math.min(1, dt * (want > f.a ? 9 : 3.6)); f.w = f.a < .35 ? 0 : f.w + dt; }
  fingers = fingers.filter((f) => f.a > .015 || near.some((n) => n.p === f.p));
  for (const f of fingers) { const {p} = f, x = N.x + p.x * u, y = N.y + p.y * u; let dx = P.x - x, dy = P.y - y; const l = Math.hypot(dx, dy) || 1, mix = .62; dx = dx / l * mix + p.nx * (1 - mix); dy = dy / l * mix + p.ny * (1 - mix); const q = Math.hypot(dx, dy) || 1, r = 23 * u * (.5 + .5 * f.a), len = Math.min(l * .84, 150 * u) * f.a, w = Math.sin(H.clock * 6.283 * (H.hz || 11) + f.f * 6.283) * 1.8 * S(.02, .08, f.w) * (1 - S(.12, .26, f.w)); o.barb(x - p.nx * r * .6, y - p.ny * r * .6, dx / q * (len + r * .6), dy / q * (len + r * .6), {r, tip: .45, bx: -dy / q * w, by: dx / q * w, k: r * 1.6, coat: (12 + 30 * f.a) * u * S(0, .15, f.a)}); }
  return fingers.length;
}
window.Goo = {env, END, knots, seeded, seeds, burst, spray, thread, reach, clear: () => { fingers = []; }};
})();
