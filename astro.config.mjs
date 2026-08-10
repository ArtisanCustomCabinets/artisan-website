import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // REVIEW: switches to https://revealcabinetco.com on rebrand launch day.
  site: 'https://artisan-cc.com',
  integrations: [sitemap()],
});
