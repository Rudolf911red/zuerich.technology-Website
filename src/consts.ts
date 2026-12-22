export const SITE_TITLE = 'zuerich.technology';
export const SITE_DESCRIPTION = 'DIY electronics, retro tech and art from Zurich – the workshop log of Ruedi Wirz since 2012.';
export const AUTHOR = 'Ruedi Wirz';
export const SINCE = 2012;

export const CATEGORIES = [
  'Retro Gaming',
  'Displays & Clocks',
  'Bitcoin & Crypto',
  'Art',
  'Microcontroller',
  'VR & AR',
  'Audio',
] as const;

export const LINKS = {
  youtube: '',
  github: '',
  kofi: 'https://ko-fi.com/zuerichtechnology',
};

// Comments without login: form → Cloudflare Worker (comments-worker/worker.js) → src/data/comments/<slug>.json.
// Fill in the worker URL and the public Turnstile site key; until then giscus below is used.
export const COMMENTS = {
  endpoint: 'https://zuerich-comments.rudolf911red.workers.dev/',
  turnstileSiteKey: '0x4AAAAAAGZUOQQsCFuWkPpf',
};

// Fallback: comments via giscus (GitHub Discussions). Fill in after the repository exists:
// https://giscus.app gives you these values.
export const GISCUS = {
  repo: 'Rudolf911red/zuerich.technology-Website',
  repoId: 'R_kgDOV-R-rg',
  category: 'Announcements',
  categoryId: 'DIC_kwDOV-R-rs4DMHji',
};

/** Prefix a site path with the configured base path. */
export const url = (path = '/') => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
