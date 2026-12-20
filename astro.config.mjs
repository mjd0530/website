// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mikedemar.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  // Old case-study addresses: Smart Share rename (2026-12-09), Cake & HelloPC rename (2026-12-16)
  redirects: {
    '/work/hello-design-system/': '/work/cake-hello-pc/',
    '/work/magic-move/': '/work/smart-share/',
    '/work/tap-to-launch/': '/work/smart-share/',
    '/work/b-sides/[slug]': '/archive/[slug]',
    '/work/archive/[slug]': '/archive/[slug]',
  },
});
