import rss from '@astrojs/rss';
import { getFeedEntries } from '../lib/feed';
import { SITE_TITLE, SITE_DESCRIPTION } from '../consts';

export async function GET(context) {
  const entries = await getFeedEntries();
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: entries.map((e) => ({
      title: e.title,
      pubDate: e.date,
      description: e.summary,
      categories: [e.category],
      link: new URL(`${base}${e.path}`, context.site).href,
    })),
  });
}
