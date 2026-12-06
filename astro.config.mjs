import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://thermorobotum.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        item.url = item.url.replace(/\/$/, '');
        if (item.url === 'https://thermorobotum.com') { item.priority = 1; item.changefreq = 'weekly'; }
        else if (/fiyat|kampanya|taksit/.test(item.url)) { item.priority = 0.8; item.changefreq = 'weekly'; }
        else if (item.url.includes('/rehberler/')) { item.priority = 0.65; item.changefreq = 'monthly'; }
        else { item.priority = 0.8; item.changefreq = 'monthly'; }
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
});
