/**
 * Bid-request intake endpoint (the Artisan app). The form posts
 * multipart/form-data (fields + files) to this URL.
 *
 * This is the ONLY place it lives.
 */
export const SUBMIT_URL = 'https://us-central1-artisan-job-tracker.cloudfunctions.net/submitWebBidRequest';

// Public Turnstile site key. Empty = widget stays off until the Vercel env is set.
export const TURNSTILE_SITE_KEY = String(import.meta.env.TURNSTILE_SITE_KEY || import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || '');

export const SITE = {
  name: 'Reveal Cabinet Co',
  tagline: 'Custom cabinetry for luxury general contractors, remodelers, and interior designers. Phoenix, Arizona.',
  url: 'https://www.revealcabinetco.com',
  phone: '(480) 937-7504',
  phoneHref: '+14809377504',
  email: 'info@revealcabinetco.com',
  emailPublic: 'info@revealcabinetco.com',
  address: {
    street: '2202 W Lone Cactus Dr Suite 2',
    city: 'Phoenix',
    state: 'AZ',
    zip: '85027',
  },
  roc: 'ROC #347969',
  instagramUrl: 'https://www.instagram.com/revealcabinetco/',
  geo: { lat: 33.6768, lng: -112.1093 },
  // Other name the business is known by (search listing data only).
  alternateName: 'Artisan Custom Cabinets',
  // Areas served, as listed for search engines.
  areaServed: ['Phoenix, AZ', 'Scottsdale, AZ', 'Paradise Valley, AZ'],
  // Opening hours, as listed for search engines (24-hour times).
  hours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '16:30',
  },
  // Google Search Console: paste the code from Search Console here (the content value only). Empty = no tag.
  googleSiteVerification: '',
  // Google Analytics 4: paste the Measurement ID (starts with G-) here. Empty = no Google script loads.
  gaMeasurementId: 'G-WN8H007THZ',
};
