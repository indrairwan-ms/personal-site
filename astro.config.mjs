import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import keystatic from '@keystatic/astro';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

// Post dates for the sitemap's <lastmod>, read from each post's frontmatter so
// Google can see which posts are new.
const postDates = Object.fromEntries(
  readdirSync('./src/content/blog')
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const m = readFileSync(`./src/content/blog/${f}`, 'utf8').match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m);
      return [f.replace(/\.md$/, ''), m ? m[1] : null];
    })
    .filter(([, d]) => d),
);

export default defineConfig({
  site: 'https://www.indrairwan.com',
  compressHTML: true,
  // Old Squarespace pages that still bring in visitors.
  redirects: {
    '/aboutme': { status: 301, destination: '/about/' },
    '/cart': { status: 301, destination: '/' },
  },
  adapter: vercel(),
  integrations: [
    react(),
    keystatic(),
    sitemap({
      serialize(item) {
        const slug = item.url.match(/\/blog\/([^/]+)\/?$/)?.[1];
        if (slug && postDates[slug]) item.lastmod = new Date(postDates[slug]).toISOString();
        return item;
      },
    }),
  ],
});
