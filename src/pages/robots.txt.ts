import type { APIContext } from 'astro';
import { url } from '../lib/posts';

export const GET = ({ site }: APIContext) =>
  new Response(`User-agent: *\nAllow: /\nSitemap: ${new URL(url('sitemap-index.xml'), site)}\n`);
