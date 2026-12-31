import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../site';
import { getPosts, url } from '../lib/posts';

export async function GET(context: APIContext) {
  return rss({
    title: site.name,
    description: site.description,
    site: new URL(url(), context.site!),
    items: (await getPosts()).map((p) => ({
      title: p.data.title, pubDate: p.data.date, description: p.data.description,
      link: url(`${p.id}/`), categories: p.data.tags,
    })),
  });
}
