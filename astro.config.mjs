import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const turnstileSiteKey = process.env.TURNSTILE_SITE_KEY || process.env.PUBLIC_TURNSTILE_SITE_KEY || '';

export default defineConfig({
  site: 'https://www.revealcabinetco.com',
  integrations: [sitemap()],
  vite: {
    define: {
      'import.meta.env.TURNSTILE_SITE_KEY': JSON.stringify(turnstileSiteKey),
    },
  },
});
