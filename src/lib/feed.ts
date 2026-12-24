import { render } from 'astro:content';
import { getProjects } from './projects';

export interface FeedEntry { title: string; date: Date; summary: string; category: string; path: string; isUpdate: boolean }

const plain = (md: string) => md
  .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
  .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/<[^>]+>/g, '')
  .replace(/[*_`]/g, '')
  .replace(/\s+/g, ' ')
  .trim();
const shorten = (s: string) => (s.length <= 240 ? s : s.slice(0, 240).replace(/\s+\S*$/, '') + ' …');

/**
 * Everything new on the site, newest first: all projects plus every update inside a project.
 * An update is written in the project text like this and needs nothing else:
 *
 *   ## Update: the cartridge label
 *
 *   *8 December 2026*
 */
export async function getFeedEntries(): Promise<FeedEntry[]> {
  const entries: FeedEntry[] = [];
  for (const p of await getProjects()) {
    const path = `/projects/${p.id}/`;
    const { title, date, summary, category } = p.data;
    entries.push({ title, date, summary, category, path, isUpdate: false });

    const { headings } = await render(p);
    const updates = headings.filter((h) => h.depth === 2 && /^update\b/i.test(h.text));
    const parts = (p.body ?? '').replace(/\r/g, '').split(/^## /m).slice(1).filter((s) => /^update\b/i.test(s));
    parts.forEach((part, i) => {
      const [head, ...rest] = part.split('\n');
      const text = rest.join('\n').trim();
      const day = text.match(/^\*(\d{1,2} [A-Z][a-z]+ \d{4})\*/);
      const when = day ? new Date(`${day[1]} UTC`) : null;
      if (!when || isNaN(when.valueOf()) || !updates[i]) {
        console.warn(`[feed] "${head}" in ${p.id} has no date line like *8 December 2026* and is missing in the feed.`);
        return;
      }
      const first = text.slice(day![0].length).split(/\n\s*\n/).map(plain).find((s) => s && !/^(#|https?:|\S+\.mp4$)/.test(s)) ?? '';
      const what = plain(head).replace(/^update:?\s*/i, '');
      entries.push({
        title: `${title.replace(/ \(coming soon\)$/, '')} – Update${what ? `: ${what}` : ''}`,
        date: when, summary: shorten(first), category, path: `${path}#${updates[i].slug}`, isUpdate: true,
      });
    });
  }
  return entries.sort((a, b) => b.date.valueOf() - a.date.valueOf());
}
