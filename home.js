// Quit Porn home page: the four-step demo (tap a step, the phone shows that app page; it moves on by itself until you tap)
// and parts that rise in as they come into view. No outside requests, nothing stored.
(() => {
  const d = document, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  d.documentElement.classList.add('js');

  const tabs = [...d.querySelectorAll('.tab')], pages = [...d.querySelectorAll('.dv')];
  if (tabs.length) {
    const DUR = 5200; let at = 0, t0 = 0, auto = !still, seen = false;
    const show = (i) => { at = i; tabs.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); b.style.setProperty('--p', 0); }); pages.forEach((p, k) => p.classList.toggle('on', k === i)); t0 = performance.now(); };
    const tick = (now) => { if (auto && seen) { const p = Math.min(1, (now - t0) / DUR); tabs[at].style.setProperty('--p', p); if (p >= 1) show((at + 1) % tabs.length); } requestAnimationFrame(tick); };
    tabs.forEach((b, i) => b.addEventListener('click', () => { auto = false; show(i); }));
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { const was = seen; seen = es[0].isIntersecting; if (seen && !was) t0 = performance.now() - (+tabs[at].style.getPropertyValue('--p') || 0) * DUR; }, { threshold: .35 }).observe(d.querySelector('.demo'));
    else seen = true;
    if (auto) requestAnimationFrame(tick);
  }

  const rise = d.querySelectorAll('.loop li, .row-copy, .row-art, .feat, .dcard, .hon li, .priv, .fq, .end-art, .demo-stage');
  if (!still && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rise.forEach((el) => { el.classList.add('rv'); io.observe(el); });
  }
})();
