/**
 * Bid-request intake endpoint (the Artisan app). The form posts
 * multipart/form-data (fields + files) to this URL.
 *
 * This is the ONLY place it lives.
 */
export const SUBMIT_URL = 'https://us-central1-artisan-job-tracker.cloudfunctions.net/submitWebBidRequest';

export const SITE = {
  name: 'Reveal Cabinet Co',
  tagline: 'Custom cabinetry for luxury builders. Phoenix, Arizona.',
  // REVIEW: switches to https://revealcabinetco.com on rebrand launch day
  // (also update `site` in astro.config.mjs and the Sitemap line in public/robots.txt).
  url: 'https://artisan-cc.com',
  phone: '(480) 937-7504',
  phoneHref: '+14809377504',
  // REVIEW: switches to the new-domain address on rebrand launch day.
  email: 'info@artisan-cc.com',
  address: {
    street: '2202 W Lone Cactus Dr Suite 2',
    city: 'Phoenix',
    state: 'AZ',
    zip: '85027',
  },
  roc: 'ROC #347969',
  geo: { lat: 33.6768, lng: -112.1093 },
};
