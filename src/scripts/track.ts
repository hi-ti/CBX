// Counts taps on WhatsApp, call and directions. Off until `analyticsId` is set in site.ts.
// Never send what people type in a form.
import { site } from '../data/site';

type Win = Window & { dataLayer?: unknown[] };
const w = window as Win;

function gtag(..._: unknown[]) {
  w.dataLayer ??= [];
  w.dataLayer.push(arguments); // Google's tag needs the arguments object itself
}

export function track(name: string, details: Record<string, string>) {
  if (site.analyticsId) gtag('event', name, details);
}

if (site.analyticsId) {
  gtag('js', new Date());
  gtag('config', site.analyticsId, { allow_google_signals: false, allow_ad_personalization_signals: false });
  if (site.live && import.meta.env.PROD) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}`;
    document.head.append(s);
  }

  const places: [string, string][] = [
    ['.action-bar', 'phone bar'], ['.order-bar', 'order bar'], ['.fab', 'floating button'], ['.menu', 'menu'],
    ['.offer, .nav', 'header'], ['.footer', 'footer'], ['.product', 'product card'], ['.product-info', 'product page'],
  ];
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href]');
    if (!a) return;
    const name = a.href.startsWith('tel:') ? 'call_click'
      : a.href === site.mapsUrl ? 'directions_click'
      : a.href.startsWith('https://wa.me/') ? 'whatsapp_click' : '';
    if (!name) return;
    const place = places.find(([s]) => a.closest(s))?.[1] ?? a.closest('section')?.querySelector('h1, h2')?.textContent ?? 'page';
    const product = a.closest('.product')?.querySelector('.brand, h3') ? [...a.closest('.product')!.querySelectorAll('.brand, h3')]
      : a.closest('.product-info, .order-bar') ? [...document.querySelectorAll('.product-info .label, .product-info h1')] : [];
    const topic = a.closest('.options') && a.querySelector('b')?.textContent;
    track(name, { place, ...(topic ? { topic } : {}), ...(product.length ? { product: product.map((x) => x.textContent!.trim()).join(' ') } : {}) });
  });
}
