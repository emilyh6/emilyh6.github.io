// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import rehypeSections from './src/lib/rehype-sections.mjs';
import { unified } from '@astrojs/markdown-remark';


export default defineConfig({
  markdown: {
    processor: unified({ rehypePlugins: [rehypeSections] }),
  },
  redirects: { '/projects': '/' },
  site: 'https://emilyh6.github.io',
  integrations: [
    react(),
    sitemap(),
  ],
})