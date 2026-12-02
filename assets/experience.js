(() => {
  'use strict';
  const splash = document.getElementById('splash-screen');
  const skip = document.getElementById('splash-skip');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let dismissed = motion.matches;
  let timer;
  let background = [];
  const video = splash.querySelector('video');

  function finish() {
    splash.hidden = true;
    document.body.classList.remove('intro-active');
    background.forEach(element => { element.inert = false; });
    if (splash.contains(document.activeElement)) document.getElementById('main')?.focus({ preventScroll: true });
  }

  function dismiss() {
    if (dismissed) return;
    dismissed = true;
    clearTimeout(timer);
    video?.pause();
    splash.classList.add('is-leaving');
    if (motion.matches) finish();
    else setTimeout(finish, 550);
  }

  window.TensorUI?.apply(splash);
  if (!dismissed) {
    splash.hidden = false;
    document.body.classList.add('intro-active');
    skip.focus({ preventScroll: true });
    timer = setTimeout(dismiss, 3500);
    // An optional local video never replaces the procedural fallback.
    if (video && (video.getAttribute('src') || video.querySelector('source[src]'))) {
      video.hidden = false;
      video.addEventListener('error', () => { video.hidden = true; }, { once: true });
      video.play().catch(() => { video.hidden = true; });
    }
  }
  skip.addEventListener('click', dismiss);
  document.addEventListener('keydown', event => {
    if (dismissed) return;
    if (event.key === 'Escape') dismiss();
    if (event.key === 'Tab') { event.preventDefault(); skip.focus(); }
  });
  motion.addEventListener('change', () => { if (motion.matches) dismiss(); });
  window.addEventListener('pageshow', event => { if (event.persisted) { dismissed = true; finish(); } });

  document.addEventListener('DOMContentLoaded', () => {
    background = [...document.body.children].filter(element => !['SCRIPT', 'STYLE'].includes(element.tagName) && element !== splash);
    if (!dismissed) background.forEach(element => { element.inert = true; });
    const clock = document.getElementById('studio-clock');
    function updateClock() {
      clock.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
      clock.dateTime = new Date().toISOString();
    }
    updateClock();
    setInterval(() => { if (!document.hidden) updateClock(); }, 30000);
    const mode = document.getElementById('tensor-mode');
    const figure = document.getElementById('tensor-figure');
    const caption = document.getElementById('tensor-caption');
    function updateCaption() {
      const active = mode.getAttribute('aria-pressed') === 'true';
      const text = active ? 'جریان هوشمند داده · تحلیل و یادگیری ماشین' : 'معماری ماژولار · از داده تا تجربه کاربری';
      caption.textContent = window.TensorUI?.translate(text) ?? text;
    }
    document.addEventListener('languagechange', updateCaption);
    updateCaption();
    mode.addEventListener('click', () => {
      const active = mode.getAttribute('aria-pressed') !== 'true';
      mode.setAttribute('aria-pressed', String(active));
      figure.dataset.mode = active ? 'inference' : 'architecture';
      updateCaption();
    });
  });
})();
