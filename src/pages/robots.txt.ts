import type { APIRoute } from 'astro';
import { site as shop } from '../data/site';
// Before launch each page carries a "noindex" tag. Search engines must be able to open a page to see it, so nothing is blocked here.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n${shop.live && site ? `\nSitemap: ${new URL('/sitemap.xml', site).href}\n` : ''}`);
