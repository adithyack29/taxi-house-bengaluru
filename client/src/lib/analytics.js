/**
 * Google Analytics 4 + enquiry tracking. Inert unless VITE_GA_ID (e.g. G-XXXXXXX) is set at build time
 * (Vercel → Project → Settings → Environment Variables).
 *
 * Every click on a tel: or wa.me link anywhere on the site is sent as an event, so you can see which
 * pages (area, route, service) actually produce calls and WhatsApp enquiries:
 *   click_call      — phone number tapped
 *   click_whatsapp  — WhatsApp opened
 * Mark both as "key events" in GA4 (Admin → Events) to count them as conversions.
 */
const GA_ID = import.meta.env.VITE_GA_ID;

export function initAnalytics() {
  if (!GA_ID || typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);

  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    const event = href.startsWith('tel:') ? 'click_call' : /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href) ? 'click_whatsapp' : null;
    if (!event) return;
    window.gtag('event', event, {
      page_path: window.location.pathname,
      link_text: (a.textContent || '').trim().slice(0, 60),
      transport_type: 'beacon',
    });
  }, { capture: true });
}

/** SPA page views (the first one is sent by gtag config). */
export function trackPageView(path) {
  if (!GA_ID || typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', 'page_view', { page_path: path, page_location: window.location.href, page_title: document.title });
}
