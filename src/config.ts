/**
 * Bid-request intake endpoint (the Artisan app). The form posts
 * multipart/form-data (fields + files) to this URL.
 *
 * This is the ONLY place it lives.
 */
export const SUBMIT_URL = 'https://us-central1-artisan-job-tracker.cloudfunctions.net/submitWebBidRequest';

export const SITE = {
  name: 'Reveal Cabinet Co',
  tagline: 'Custom cabinetry for luxury general contractors, remodelers, and interior designers. Phoenix, Arizona.',
  url: 'https://www.revealcabinetco.com',
  phone: '(480) 937-7504',
  phoneHref: '+14809377504',
  // REVIEW: intake/notification address — switches to the new-domain
  // mailbox on rebrand day. emailPublic is what visitors see today.
  email: 'info@artisan-cc.com',
  emailPublic: 'info@revealcabinetco.com',
  address: {
    street: '2202 W Lone Cactus Dr Suite 2',
    city: 'Phoenix',
    state: 'AZ',
    zip: '85027',
  },
  roc: 'ROC #347969',
  instagramUrl: 'https://www.instagram.com/artisan_custom_cabinets/',
  geo: { lat: 33.6768, lng: -112.1093 },
};
