import rss from '@astrojs/rss';
import { getProjects } from '../lib/projects';
import { SITE_TITLE, SITE_DESCRIPTION } from '../consts';

export async function GET(context) {
  const projects = await getProjects();
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: projects.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.summary,
      categories: [p.data.category],
      link: `${base}/projects/${p.id}/`,
    })),
  });
}
