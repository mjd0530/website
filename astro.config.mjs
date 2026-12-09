// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mikedemar.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  // Old case-study addresses from before the Smart Share rename (2026-12-09)
  redirects: {
    '/work/magic-move/': '/work/smart-share/',
    '/work/tap-to-launch/': '/work/smart-share/',
  },
});
