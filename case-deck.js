/* Case deck: loaded in <head>, before the body.
   Inside the landing's case-study panel (an iframe) the page marks itself
   in-panel, tells the panel when the reader has scrolled into the study
   (so its header can fold), takes the panel's green, opens links in the
   main window, and sends its facts row up to the panel's header. Opened
   on its own, the page is unchanged. Clips play only while on screen. */
(() => {
  if (window.self !== window.top) {
    document.documentElement.classList.add('in-panel');
    let sc = null;
    const tell = () => { const v = scrollY > 24; if (v !== sc) { sc = v; parent.postMessage({ caseScrolled: v }, '*'); } };
    addEventListener('scroll', tell, { passive: true });
    addEventListener('load', tell);
    addEventListener('message', e => { if (e.data && e.data.panelGreen) document.documentElement.style.setProperty('--panel-green', e.data.panelGreen); });
    addEventListener('DOMContentLoaded', () => {
      document.querySelectorAll('a[href]:not([href^="#"])').forEach(a => a.target = '_top');
      parent.postMessage({ caseMeta: [...document.querySelectorAll('.facts > div')]
        .map(d => [d.querySelector('dt')?.textContent.trim(), d.querySelector('dd')?.textContent.trim()])
        .filter(r => r[0] && r[1]) }, '*');
    });
  }
  addEventListener('DOMContentLoaded', () => {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
    }), { threshold: 0.3 });
    document.querySelectorAll('video').forEach(v => io.observe(v));
  });
})();
