import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.revealcabinetco.com',
  integrations: [sitemap()],
});
