// Comment endpoint for zuerich.technology (Cloudflare Worker, free plan).
//
// Visitors post { slug, author, text, website, token } without any login.
// The worker checks Cloudflare Turnstile, then appends the comment to
// src/data/comments/<slug>.json in the GitHub repository. That commit
// rebuilds the site, so the comment is public after 1–2 minutes.
// For every new comment it sends a push message to the owner's phone via
// ntfy (https://ntfy.sh, free app, no account) when NTFY_TOPIC is set.
//
// Secrets to set in Cloudflare (Settings → Variables and Secrets):
//   GITHUB_TOKEN      fine-grained token, only this repo: Contents read/write (+ Issues read/write for emails)
//   TURNSTILE_SECRET  secret key of the Turnstile widget
//   NTFY_TOPIC        (optional) secret ntfy topic name for push notifications

const REPO = 'Rudolf911red/zuerich.technology-Website';
const BRANCH = 'main';
const ALLOWED_ORIGINS = ['https://zuerich.technology', 'https://www.zuerich.technology', 'http://localhost:4321'];
// GitHub issue per comment. Off: GitHub never emails you about your own actions,
// and the worker acts with the owner's token. Notifications go via ntfy instead.
const NOTIFY_BY_ISSUE = false;

const MAX_AUTHOR = 60;
const MAX_TEXT = 3000;

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin',
    };
    const reply = (status, body) =>
      new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method === 'GET') return reply(200, { ok: true, service: 'zuerich.technology comments' });
    if (request.method !== 'POST') return reply(405, { error: 'Method not allowed' });
    if (!ALLOWED_ORIGINS.includes(origin)) return reply(403, { error: 'Forbidden' });

    let data;
    try { data = await request.json(); } catch { return reply(400, { error: 'Invalid request' }); }

    const slug = String(data.slug || '');
    const author = clean(data.author).slice(0, MAX_AUTHOR);
    const text = clean(data.text, true).slice(0, MAX_TEXT);

    // Honeypot: real visitors never see or fill this field.
    if (data.website) return reply(200, { ok: true });
    if (!/^[a-z0-9-]{1,120}$/.test(slug)) return reply(400, { error: 'Unknown project' });
    if (!author) return reply(400, { error: 'Please enter your name.' });
    if (text.length < 2) return reply(400, { error: 'Please write a comment.' });

    const ip = request.headers.get('CF-Connecting-IP') || '';
    if (!(await turnstileOk(env, data.token, ip))) {
      return reply(400, { error: 'Spam check failed – please reload the page and try again.' });
    }

    const gh = github(env);
    // Only accept comments for projects that exist.
    const project = await gh('GET', `contents/src/content/projects/${slug}.md?ref=${BRANCH}`);
    if (project.status !== 200) return reply(400, { error: 'Unknown project' });

    const comment = { author, date: new Date().toISOString().slice(0, 10), text };
    const path = `src/data/comments/${slug}.json`;

    // Read, append, write – retry if someone else committed in between.
    for (let attempt = 0; attempt < 3; attempt++) {
      const cur = await gh('GET', `contents/${path}?ref=${BRANCH}`);
      let list = [];
      let sha;
      if (cur.status === 200) {
        const file = await cur.json();
        sha = file.sha;
        try { list = JSON.parse(fromBase64(file.content)); } catch { list = []; }
      } else if (cur.status !== 404) {
        return reply(502, { error: 'Could not save the comment, please try again later.' });
      }
      list.push(comment);
      const put = await gh('PUT', `contents/${path}`, {
        message: `New comment on ${slug} by ${author}`,
        content: toBase64(JSON.stringify(list, null, 2) + '\n'),
        branch: BRANCH,
        ...(sha ? { sha } : {}),
      });
      if (put.status === 200 || put.status === 201) {
        if (env.NTFY_TOPIC) await push(env.NTFY_TOPIC, slug, comment).catch(() => {});
        if (NOTIFY_BY_ISSUE) await notify(gh, slug, comment).catch(() => {});
        return reply(200, { ok: true, comment });
      }
      if (put.status !== 409 && put.status !== 422) break;
    }
    return reply(502, { error: 'Could not save the comment, please try again later.' });
  },
};

function clean(value, multiline = false) {
  let s = String(value || '').replace(/\r\n?/g, '\n');
  s = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
  if (!multiline) s = s.replace(/\s+/g, ' ');
  return s.replace(/\n{3,}/g, '\n\n').trim();
}

async function turnstileOk(env, token, ip) {
  if (!token || !env.TURNSTILE_SECRET) return false;
  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const out = await res.json().catch(() => ({}));
  return out.success === true;
}

function github(env) {
  return (method, path, body) =>
    fetch(`https://api.github.com/repos/${REPO}/${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'zuerich-technology-comments',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
}

async function notify(gh, slug, c) {
  const res = await gh('POST', 'issues', {
    title: `New comment on ${slug} by ${c.author}`,
    body: `${c.text}\n\n---\nPage: https://zuerich.technology/projects/${slug}/\n` +
      `To delete it, remove the entry from \`src/data/comments/${slug}.json\`.`,
  });
  if (res.status === 201) {
    const issue = await res.json();
    await gh('PATCH', `issues/${issue.number}`, { state: 'closed' });
  }
}

async function push(topic, slug, c) {
  // JSON publishing keeps umlauts and emojis intact (HTTP headers would not).
  await fetch('https://ntfy.sh/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      topic,
      title: `New comment by ${c.author}`,
      message: `${slug}\n\n${c.text}`.slice(0, 3500),
      click: `https://zuerich.technology/projects/${slug}/`,
      tags: ['speech_balloon'],
    }),
  });
}

function toBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function fromBase64(b64) {
  const bin = atob(b64.replace(/\n/g, ''));
  return new TextDecoder().decode(Uint8Array.from(bin, (ch) => ch.charCodeAt(0)));
}
