/* Vercel Web Analytics for every page, loaded in <head>.
   Open any page with ?me=1 once per browser and its visits are no longer
   counted; ?me=0 counts them again. A case study in the landing's panel is
   fetched as soon as its card is pointed at, so there it only counts once
   the panel is open. */
(() => {
  const KEY = 'va-disable', url = new URL(location.href), me = url.searchParams.get('me');
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };

  if (me === '1' || me === '0') {
    try { me === '1' ? localStorage.setItem(KEY, '1') : localStorage.removeItem(KEY); } catch {}
    url.searchParams.delete('me');
    history.replaceState(history.state, '', url);
    const off = read() === '1', text = me === '0' ? 'Visits from this browser are counted again.'
      : off ? 'Visits from this browser are no longer counted.' : 'This browser did not save the setting. Is this a private window?';
    addEventListener('DOMContentLoaded', () => {
      const n = document.createElement('p');
      n.setAttribute('role', 'status'); n.textContent = text;
      n.style.cssText = 'position:fixed;left:20px;bottom:20px;z-index:999;margin:0;padding:14px 22px;border-radius:999px;background:#191712;color:#f6f4ef;font:400 16px/1.3 Switzer,Helvetica,Arial,sans-serif';
      document.body.append(n); setTimeout(() => n.remove(), 6000);
    });
  }

  if (read() === '1' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;

  const count = () => {
    const s = document.createElement('script');
    s.defer = true; s.src = '/_vercel/insights/script.js';
    document.head.append(s);
  };
  let panel = null;
  try { if (self !== top) panel = parent.document.documentElement; } catch {}
  if (!panel || panel.classList.contains('cs-open')) return count();
  const mo = new MutationObserver(() => { if (panel.classList.contains('cs-open')) { mo.disconnect(); count(); } });
  mo.observe(panel, { attributes: true, attributeFilter: ['class'] });
})();
