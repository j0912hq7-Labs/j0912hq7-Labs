// The page is one take. CSS dissolves the acts; this file melts the headings along with the scroll,
// marks where you are in the bar, and keeps keyboard focus on an act that is actually visible.
(() => {
  'use strict';
  const acts = [...document.querySelectorAll('.act')].map(el => ({ el, pin: el.querySelector('.pin'), box: el.querySelector('.ttl') }));
  const links = [...document.querySelectorAll('.nav .far')], end = document.getElementById('contact');
  const mq = matchMedia('(prefers-reduced-motion:no-preference) and (min-height:540px)');
  const film = () => CSS.supports('animation-timeline:view()') && mq.matches;
  const NS = 'http://www.w3.org/2000/svg', make = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const svg = make('svg', { width: 0, height: 0, 'aria-hidden': 'true' });
  svg.style.position = 'absolute';
  document.body.append(svg);
  acts.forEach((a, i) => {
    const f = make('filter', { id: 'flow' + i, x: '-6%', width: '112%', y: '-30%', height: '160%', 'color-interpolation-filters': 'sRGB' });
    a.blur = make('feGaussianBlur', { stdDeviation: 0 });
    a.cut = make('feColorMatrix', { type: 'matrix', values: '1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0' });
    f.append(a.blur, a.cut);
    svg.append(f);
  });
  const clamp = v => Math.min(1, Math.max(0, v));
  const place = a => { const r = a.el.getBoundingClientRect(), h = a.pin.offsetHeight; return { d: -r.top / h, len: r.height / h - 1, h }; };
  const melt = (a, i, s) => {
    if (s < .004 || s > .996) { if (a.on) { a.box.style.filter = ''; a.on = 0; } return; }
    const size = a.size || (a.size = parseFloat(getComputedStyle(a.box.firstElementChild).fontSize)), k = 1 + 17 * s ** .5;
    a.blur.setAttribute('stdDeviation', (size * .17 * s).toFixed(2));
    a.cut.setAttribute('values', '1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 ' + k.toFixed(2) + ' ' + (-(k - 1) * .42).toFixed(3));
    if (!a.on) { a.box.style.filter = 'url(#flow' + i + ')'; a.on = 1; }
  };
  let due = 0;
  const draw = () => {
    due = 0;
    const on = film();
    let now = 0;
    acts.forEach((a, i) => {
      const { d, len } = place(a);
      if (on ? d > .25 : d > -.5) now = i;
      const come = i ? clamp((d - .2) / .3) : 1, leave = i < acts.length - 1 ? clamp((d - len + .5) / .3) : 0;
      melt(a, i, on ? Math.max(1 - come, leave) : 0);
    });
    if (end.getBoundingClientRect().top < innerHeight * .6) now = acts.length;
    links.forEach((l, i) => { if (i === now - 1) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); });
  };
  const ask = () => { if (!due) due = requestAnimationFrame(draw); };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', () => { acts.forEach(a => { a.size = 0; }); ask(); });
  mq.addEventListener('change', ask);
  document.addEventListener('focusin', e => {
    const i = acts.findIndex(a => a.el.contains(e.target));
    if (i < 0 || !film() || !e.target.matches(':focus-visible')) return;
    const { d, len, h } = place(acts[i]), from = i ? .5 : 0, to = i < acts.length - 1 ? len - .5 : len;
    if (d < from - .02 || d > to + .02) scrollBy({ top: ((i ? .66 : 0) - d) * h, behavior: 'instant' });
  });
  draw();
})();
