import type { APIRoute } from 'astro';
import { categories, productUrl } from '../data/categories';
import { products } from '../data/products';

export const GET: APIRoute = ({ site }) => {
  const pages = Object.keys(import.meta.glob('./*.astro')).map((f) => f.slice(2, -6)).filter((n) => n !== '404').map((n) => (n === 'index' ? '/' : `/${n}/`));
  const all = [...pages, ...categories.map((c) => `/${c.path}/`), ...products.map(productUrl)];
  const urls = site ? all.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n') : '';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
