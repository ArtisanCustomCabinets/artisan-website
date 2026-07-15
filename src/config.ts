/**
 * Bid-request intake endpoint (the Artisan app). The form posts
 * multipart/form-data (fields + files) to this URL.
 *
 * TODO: replace with the real intake endpoint URL when it ships —
 * this is the ONLY place it lives.
 */
export const SUBMIT_URL = 'https://app.artisan-cc.com/api/bid-intake';

export const SITE = {
  name: 'Artisan Custom Cabinets',
  tagline: 'Custom cabinetry for luxury builders. Phoenix, Arizona.',
  url: 'https://artisan-cc.com',
  phone: '(480) 937-7504',
  phoneHref: '+14809377504',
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
