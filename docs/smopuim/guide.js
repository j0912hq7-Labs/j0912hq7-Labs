/* An opt-in, five-frame excerpt. The host site's gallery has its own controls. */
(() => {
  'use strict';
  const root = document.getElementById('smopuim');
  if (!root) return;
  const find = name => root.querySelector(name);
  const fold = find('.sm5-mini');
  const still = find('.sm5-strip');
  const controls = find('.sm5-tools');
  const play = find('.sm5-play');
  const label = find('.sm5-step');
  const titles = label.dataset.labels.split('|');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let step = 0;
  let shown = false;
  let playing = !reduced.matches;
  let timer = 0;
  const render = () => {
    clearTimeout(timer);
    still.style.setProperty('--sm5-shift', (-step * 20) + '%');
    label.textContent = '0' + (step + 1) + ' / 05 · ' + titles[step];
    play.textContent = playing ? play.dataset.stop : play.dataset.play;
    if (fold.open && shown && playing && !document.hidden) {
      timer = setTimeout(() => {
        if (step < 4) step++;
        else playing = false;
        render();
      }, 4400);
    }
  };
  play.addEventListener('click', () => {
    if (!playing && step === 4) step = 0;
    playing = !playing;
    render();
  });
  find('.sm5-forward').addEventListener('click', () => {
    playing = false;
    step = (step + 1) % 5;
    render();
  });
  fold.addEventListener('toggle', render);
  document.addEventListener('visibilitychange', render);
  window.addEventListener('pagehide', () => clearTimeout(timer));
  window.addEventListener('pageshow', render);
  const preference = () => { if (reduced.matches) playing = false; render(); };
  if (reduced.addEventListener) reduced.addEventListener('change', preference);
  else reduced.addListener(preference);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(changes => {
      shown = changes[changes.length - 1].isIntersecting;
      render();
    }).observe(still);
  } else {
    const measure = () => {
      const rect = still.getBoundingClientRect();
      const visible = rect.top < innerHeight && rect.bottom > 0;
      if (shown !== visible) { shown = visible; render(); }
    };
    window.addEventListener('scroll', measure, {passive: true});
    window.addEventListener('resize', measure);
    fold.addEventListener('toggle', measure);
    measure();
  }
  controls.hidden = false;
  render();
})();
