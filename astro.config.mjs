import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import redirects from './src/data/redirects.json' with { type: 'json' };

// SITE / BASE_PATH let the same code run on the GitHub preview address
// (https://<user>.github.io/<repo>/) and later on https://zuerich.technology.
const site = process.env.SITE || 'https://zuerich.technology';
const base = process.env.BASE_PATH || '/';
const withBase = (p) => (base.replace(/\/$/, '') + p);

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  redirects: Object.fromEntries(Object.entries(redirects).map(([from, to]) => [from, withBase(to)])),
});
