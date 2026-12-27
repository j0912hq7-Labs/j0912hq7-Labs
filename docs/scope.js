/* Preview the desktop with ordinary images. The liquid engine owns the signature. */
(() => {
  const stage = document.querySelector('.viewfinder');
  if (!stage) return;

  const controls = stage.querySelector('.scope-switch');
  const buttons = Array.from(controls.querySelectorAll('[data-view-btn]'));
  const preview = stage.querySelector('.scope-desktop');
  const image = preview.querySelector('img');
  let displayed = '';

  function select(view) {
    stage.dataset.view = view;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.viewBtn === view));
    }
    preview.hidden = view === 'signature';
    if (preview.hidden || view === displayed) return;
    displayed = view;
    image.alt = image.dataset[view + 'Alt'];
    image.src = image.dataset[view];
  }

  image.addEventListener('error', () => {
    const fallback = image.dataset.fallback;
    if (image.getAttribute('src') === fallback) return;
    image.alt = image.dataset.fallbackAlt;
    image.src = fallback;
  });
  for (const button of buttons) {
    button.addEventListener('click', () => select(button.dataset.viewBtn));
  }
  stage.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || event.defaultPrevented || stage.dataset.view === 'signature') return;
    event.preventDefault();
    select('signature');
    buttons[0].focus();
  });
  controls.hidden = false;
})();
