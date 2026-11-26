// The slide player: slides.d's deck template (account D, PrompTugal__News__Website, Apache-2.0), with a toolbar added by
// c.feet-fables. Keys: arrows, space, PageUp/PageDown, Home/End, F full screen, P presenter window, O overview, a number then
// Enter to jump. Swipe or tap on touch. #/n in the address is the slide. Printing gives one page per slide, every step shown.
(() => {
  const W = 1600, H = 900;
  const stage = document.getElementById('stage'), main = document.querySelector('main'), slides = [...document.querySelectorAll('.slide')];
  const count = document.getElementById('count'), progress = document.getElementById('progress');
  const chan = 'BroadcastChannel' in window ? new BroadcastChannel('deck:' + location.pathname) : null;
  let i = 0, s = 0, typed = '', presenter = null, t0 = null;
  slides.forEach((el, n) => { const d = document.createElement('div'); d.className = 'num'; d.textContent = (n + 1) + ' / ' + slides.length; el.appendChild(d); });
  const steps = (el) => [...el.querySelectorAll('.step')];
  function fit() { const r = main.getBoundingClientRect(); const k = Math.min(r.width / W, r.height / H); stage.style.transform = `scale(${k}) translate(-50%, -50%)`; }
  function show(n, k, from) {
    i = Math.max(0, Math.min(slides.length - 1, n)); const st = steps(slides[i]); s = Math.max(0, Math.min(st.length, k));
    slides.forEach((el, m) => { el.classList.toggle('active', m === i); el.setAttribute('aria-hidden', m === i ? 'false' : 'true'); });
    st.forEach((el, m) => el.classList.toggle('on', m < s));
    progress.style.width = (100 * (i + 1) / slides.length) + '%';
    count.textContent = (i + 1) + ' / ' + slides.length;
    history.replaceState(null, '', '#/' + (i + 1) + (s ? '.' + s : ''));
    if (chan && from !== 'chan') chan.postMessage({ i, s });
    if (presenter && !presenter.closed) paint();
  }
  const next = () => { const n = steps(slides[i]).length; if (s < n) show(i, s + 1); else if (i < slides.length - 1) show(i + 1, 0); };
  const prev = () => { if (s > 0) show(i, s - 1); else if (i > 0) show(i - 1, steps(slides[i - 1]).length); };
  function fromHash() { const m = location.hash.match(/#\/(\d+)(?:\.(\d+))?/); if (m) show(+m[1] - 1, +(m[2] || 0)); else show(0, 0); }
  function paint() {
    const d = presenter.document, cur = slides[i], nxt = slides[i + 1];
    d.getElementById('now').textContent = (i + 1) + ' / ' + slides.length + '  ' + (cur.dataset.title || '');
    d.getElementById('next').textContent = nxt ? 'Next: ' + (nxt.dataset.title || '') : 'Last slide';
    const notes = cur.querySelector('aside.notes'); d.getElementById('notes').innerHTML = notes ? notes.innerHTML : '<i>No notes</i>';
  }
  function openPresenter() {
    presenter = open('', 'presenter', 'width=900,height=600'); if (!presenter) return; t0 = t0 || Date.now();
    presenter.document.write('<title>Presenter</title><body style="font:20px system-ui;background:#1f1a17;color:#fbf6ee;padding:24px"><div id="now" style="font-size:28px;font-weight:700"></div><div id="timer" style="color:#e9b44c;margin:8px 0"></div><div id="notes" style="font-size:26px;line-height:1.4;margin:20px 0"></div><div id="next" style="color:#c2b5a6"></div><p style="color:#8a7d72">Arrows here move the deck too.</p><\/body>');
    presenter.document.close(); presenter.addEventListener('keydown', key);
    const tick = () => { if (presenter.closed) return; const m = Math.floor((Date.now() - t0) / 1000); presenter.document.getElementById('timer').textContent = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); setTimeout(tick, 1000); };
    tick(); paint();
  }
  const full = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.());
  const overview = (on) => { document.body.classList.toggle('overview', on); if (!document.body.classList.contains('overview')) { fit(); slides[i].scrollIntoView?.(); } };
  function key(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest && e.target.closest('button, a, summary') && (e.key === 'Enter' || e.key === ' ')) return;
    const k = e.key;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(k) || (k === 'Enter' && !typed)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
    else if (k === 'Home') show(0, 0);
    else if (k === 'End') show(slides.length - 1, steps(slides[slides.length - 1]).length);
    else if (k === 'f' || k === 'F') full();
    else if (k === 'p' || k === 'P') openPresenter();
    else if (k === 'o' || k === 'O') overview();
    else if (k === 'Escape') overview(false);
    else if (/^\d$/.test(k)) { typed += k; return; }
    if (k === 'Enter' && typed) show(+typed - 1, 0);
    typed = '';
  }
  addEventListener('keydown', key); addEventListener('resize', fit); addEventListener('hashchange', fromHash);
  document.getElementById('b-prev').addEventListener('click', prev);
  document.getElementById('b-next').addEventListener('click', next);
  document.getElementById('b-over').addEventListener('click', () => overview());
  document.getElementById('b-full').addEventListener('click', full);
  document.getElementById('b-pres').addEventListener('click', openPresenter);
  slides.forEach((el, n) => el.addEventListener('click', (e) => { if (document.body.classList.contains('overview')) { overview(false); show(n, 0); } else if (!e.target.closest('a')) next(); }));
  let tx = null, ty = null;
  stage.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', (e) => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next() : prev()); tx = null; });
  if (chan) chan.onmessage = (e) => show(e.data.i, e.data.s, 'chan');
  fit(); fromHash();
})();
