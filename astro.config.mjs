// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';


export default defineConfig({
  redirects: { '/projects': '/' },
  site: 'https://emilyh6.github.io',
  integrations: [
    react(), 
    sitemap({
      filter: (page) => new URL(page).pathname !== '/',
    }),
  ],
});