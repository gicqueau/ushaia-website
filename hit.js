// Visit counter for ushaia.com. No cookie, no visitor id, no outside service: page, where the visit came from, and "Book a call" clicks.
// Open any page once with ?me=1 to stop counting your own browser.
(() => {
  const q = new URLSearchParams(location.search);
  try { if (q.has('me')) localStorage.setItem('ush-me', '1'); if (localStorage.getItem('ush-me')) return; } catch (e) {}
  let v = null, first = false;
  try { v = JSON.parse(sessionStorage.getItem('ush-src')); } catch (e) {}
  if (!v) {
    first = true;
    let h = ''; try { h = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch (e) {}
    if (/(^|\.)ushaia\.com$/.test(h)) h = '';
    v = { s: q.get('utm_source') || h || 'direct', c: q.get('utm_campaign') || '' };
    try { sessionStorage.setItem('ush-src', JSON.stringify(v)); } catch (e) {}
  }
  const send = (e) => {
    const body = JSON.stringify({ e, p: location.pathname, s: v.s, c: v.c, t: q.has('stattest') ? 1 : 0 });
    try { if (navigator.sendBeacon && navigator.sendBeacon('/api/hit', body)) return; } catch (x) {}
    fetch('/api/hit', { method: 'POST', body, keepalive: true }).catch(() => {});
  };
  if (first) send('visit');
  send('view');
  document.addEventListener('click', (ev) => { const a = ev.target.closest && ev.target.closest('a[href*="cal.com/gicqueau"]'); if (a) send('book'); }, true);
})();
