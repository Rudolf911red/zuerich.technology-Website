// One-time import of the old WordPress.com blog (diyhighend.wordpress.com) into
// Markdown files src/content/projects/<slug>.md, with all images downloaded
// to src/assets/projects/<slug>/ (the media folder Pages CMS uses). Run with: npm run import-wp
import fs from 'node:fs/promises';
import path from 'node:path';
import TurndownService from 'turndown';
import { execFileSync } from 'node:child_process';

const SITE = 'diyhighend.wordpress.com';
const API = `https://public-api.wordpress.com/rest/v1.1/sites/${SITE}`;
const OUT = path.resolve('src/content/projects');
const MEDIA = path.resolve('src/assets/projects');

// Category per WordPress post ID (the old blog had everything in "Uncategorized").
const CATEGORY = {
  365: 'Retro Gaming', 262: 'Retro Gaming',
  361: 'Displays & Clocks', 203: 'Displays & Clocks', 185: 'Displays & Clocks', 155: 'Displays & Clocks',
  118: 'Displays & Clocks', 114: 'Displays & Clocks', 103: 'Displays & Clocks', 96: 'Displays & Clocks',
  352: 'Art', 348: 'Art', 343: 'Art', 338: 'Art',
  328: 'Bitcoin & Crypto', 307: 'Bitcoin & Crypto', 267: 'Bitcoin & Crypto', 243: 'Bitcoin & Crypto',
  298: 'Microcontroller', 191: 'Microcontroller', 167: 'Microcontroller', 129: 'Microcontroller',
  120: 'Microcontroller', 88: 'Microcontroller', 81: 'Microcontroller', 37: 'Microcontroller',
  170: 'VR & AR', 107: 'VR & AR',
  16: 'Audio',
};

// Nicer card titles where the original was very long or had typos.
const TITLE = {
  129: 'R2-D2 Wi-Fi Stock Price Communicator',
  191: 'Finally on my Desk: Raspberry Pi Zero',
  16: 'DIY High-End DAC with Wolfson Chip, USB and AirPlay',
  167: 'Minecraft Castle Alarm – a Real-World Notification',
  243: 'Bitcoin Satellite – a Solar Energy Harvesting Project',
  267: 'ESP32 Ultra Low Power – Bitcoin Satellite Update',
  365: 'Creating a Game for Vectrex',
};

const SKIP = new Set([5]); // "Welcome to DIY Highend" has no content

const decode = (s) => s
  .replace(/&#8211;/g, '–').replace(/&#8212;/g, '—').replace(/&#8217;/g, '’').replace(/&#8216;/g, '‘')
  .replace(/&#8220;/g, '“').replace(/&#8221;/g, '”').replace(/&#8230;/g, '…').replace(/&#038;/g, '&')
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&nbsp;/g, ' ')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const stripTags = (h) => decode(h.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

async function getJson(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

async function download(url, file) {
  const r = await fetch(url);
  if (!r.ok) return false;
  await fs.writeFile(file, Buffer.from(await r.arrayBuffer()));
  return true;
}

// Full-size image URL limited to 1600 px width.
function sized(url) {
  const u = new URL(url.replace(/^http:/, 'https:'));
  u.search = '';
  u.searchParams.set('w', '1600');
  return u.toString();
}

function summaryFrom(excerptHtml) {
  const t = stripTags(excerptHtml).replace(/\[…\]|\[&hellip;\]|…$/g, '').trim();
  if (!t) return '';
  const sentences = t.match(/[^.!?]+[.!?]+/g) || [t];
  let s = '';
  for (const x of sentences) { if ((s + x).length > 170 && s) break; s += x; }
  return s.trim().slice(0, 220);
}

const posts = (await getJson(`${API}/posts?number=100&fields=ID,title,date,URL,slug,content,excerpt,featured_image`)).posts;
const comments = (await getJson(`${API}/comments?number=100&fields=ID,post,author,date,content,parent,status`)).comments
  .filter((c) => c.status === 'approved');

await fs.rm(OUT, { recursive: true, force: true });
await fs.rm(MEDIA, { recursive: true, force: true });
await fs.mkdir(OUT, { recursive: true });

for (const p of posts) {
  if (SKIP.has(p.ID)) continue;
  const dir = path.join(MEDIA, p.slug);
  const rel = (name) => `../../assets/projects/${p.slug}/${name}`;
  await fs.mkdir(dir, { recursive: true });

  const imageMap = new Map(); // remote base url -> local relative path
  let imgCount = 0;
  async function localImage(src) {
    const base = src.split('?')[0].replace(/^http:/, 'https:');
    if (imageMap.has(base)) return imageMap.get(base);
    const ext = (path.extname(new URL(base).pathname) || '.jpg').toLowerCase();
    const name = `${String(++imgCount).padStart(2, '0')}-${path.basename(new URL(base).pathname, ext).replace(/[^a-z0-9_-]/gi, '-').toLowerCase()}${ext}`;
    const ok = await download(sized(base), path.join(dir, name));
    const local = ok ? rel(name) : base;
    imageMap.set(base, local);
    return local;
  }

  // Pre-download every image in the content so the converter can rewrite synchronously.
  const imgSrcs = [...p.content.matchAll(/<img[^>]+?src="([^"]+)"/g)].map((m) => m[1])
    .filter((s) => /wordpress\.com|wp\.com/.test(s));
  for (const s of imgSrcs) await localImage(s);

  const videos = [];
  const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' });
  td.addRule('youtube', {
    filter: (n) => n.nodeName === 'IFRAME' && /youtube(-nocookie)?\.com\/embed\//.test(n.getAttribute('src') || ''),
    replacement: (_c, n) => {
      const id = (n.getAttribute('src').match(/embed\/([\w-]+)/) || [])[1];
      videos.push(id);
      return `\n\nhttps://www.youtube.com/watch?v=${id}\n\n`;
    },
  });
  td.addRule('image', {
    filter: 'img',
    replacement: (_c, n) => {
      const src = n.getAttribute('src') || '';
      const base = src.split('?')[0].replace(/^http:/, 'https:');
      const local = imageMap.get(base) || src;
      const alt = (n.getAttribute('alt') || '').replace(/[\[\]]/g, '');
      return `![${alt}](${local})`;
    },
  });
  // A link that only wraps an image (WordPress "link to media file") -> just the image.
  td.addRule('imageLink', {
    filter: (n) => n.nodeName === 'A' && n.children.length === 1 && n.firstElementChild.nodeName === 'IMG' && !n.textContent.trim(),
    replacement: (c) => c,
  });
  td.addRule('figure', {
    filter: 'figure',
    replacement: (c) => `\n\n${c.trim()}\n\n`,
  });

  // Replace oEmbed-style bare YouTube links on their own line with an embed.
  let html = p.content.replace(/<p>\s*(?:<a[^>]*>)?\s*https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)[^<\s]*\s*(?:<\/a>)?\s*<\/p>/g,
    (_m, id) => `<iframe src="https://www.youtube.com/embed/${id}"></iframe>`);
  let body = td.turndown(html)
    // WordPress galleries come out as list items holding only an image.
    .replace(/^-\s+(!\[[^\]]*\]\([^)]+\))\s*$/gm, '$1')
    .replace(/\n[ \t]+\n/g, '\n\n')
    .replace(/(!\[[^\]]*\]\([^)]+\))\n(?=[^!\n])/g, '$1\n\n')
    .replace(/\n{3,}/g, '\n\n').trim();

  // Cover: featured image, else first image, else first video thumbnail.
  let cover = '';
  if (p.featured_image) cover = await localImage(p.featured_image);
  else if (imageMap.size) cover = [...imageMap.values()][0];
  else if (videos.length) {
    const f = path.join(dir, 'cover-video.jpg');
    if (await download(`https://i.ytimg.com/vi/${videos[0]}/maxresdefault.jpg`, f)
      || await download(`https://i.ytimg.com/vi/${videos[0]}/hqdefault.jpg`, f)) {
      cover = rel('cover-video.jpg');
      // Cut away YouTube's black letterbox bars (needs ImageMagick; skipped if missing).
      try { execFileSync('convert', [f, '-bordercolor', 'black', '-border', '1', '-fuzz', '12%', '-trim', '+repage', '-quality', '85', f]); } catch {}
    }
  }

  const originalTitle = decode(p.title);
  if (TITLE[p.ID] && TITLE[p.ID] !== originalTitle && p.ID === 129) body = `*${originalTitle.replace(/^\/\s*|\s*\/\/\s*/g, ' ').trim()}*\n\n${body}`;

  const postComments = comments.filter((c) => c.post.ID === p.ID)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((c) => ({ author: decode(c.author.name), date: c.date.slice(0, 10), text: stripTags(c.content) }));

  const fm = {
    title: TITLE[p.ID] || originalTitle,
    date: p.date.slice(0, 10),
    category: CATEGORY[p.ID] || 'Microcontroller',
    summary: summaryFrom(p.excerpt),
    ...(cover ? { cover } : {}),
    originalUrl: p.URL,
    ...(postComments.length ? { comments: postComments } : {}),
  };
  const yaml = Object.entries(fm).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join('\n');
  await fs.writeFile(path.join(OUT, `${p.slug}.md`), `---\n${yaml}\n---\n\n${body}\n`);
  console.log(`${fm.date}  ${fm.category.padEnd(18)} ${p.slug}  (${imageMap.size} img, ${videos.length} video, ${postComments.length} comments)`);
}

// Old WordPress permalinks (/yyyy/mm/dd/slug/) -> new project pages, so existing links keep working.
const redirects = {};
for (const p of posts) {
  if (SKIP.has(p.ID)) continue;
  const old = new URL(p.URL).pathname.replace(/\/$/, '');
  redirects[old] = `/projects/${p.slug}/`;
}
await fs.mkdir('src/data', { recursive: true });
await fs.writeFile('src/data/redirects.json', JSON.stringify(redirects, null, 2) + '\n');
