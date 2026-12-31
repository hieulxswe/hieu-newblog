// Everything personal lives here: edit this file, not the templates.
export const site = {
  name: 'Hieu Xuan Leu',
  alias: 'Brian',
  description: 'Notes on iOS, backend and C++ by Hieu Xuan Leu, a software engineer in Sydney.',
  email: 'hieulx.swe@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/hieulxswe' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/hieulxswe' },
    { label: 'Facebook', href: 'https://facebook.com/hieulxswe' },
  ],
  // Posts are canonical at this address, so the preview copy does not compete in search.
  canonicalHome: 'https://hieulxswe.github.io',
};

/** Posts per page in the Writing list. */
export const pageSize = 5;

export interface ShippedApp { name: string; year: number; text: string; href: string; slug: string }

/** Apps without a write-up. One disappears from this list once src/content/projects/<slug>.md is published. */
export const shippedApps: ShippedApp[] = [
  { slug: 'signature-nail-supply', name: 'Signature Nail Supply', year: 2026, href: 'https://apps.apple.com/au/app/signature-nail-supply/id6789000563',
    text: 'A Shopify store app for nail products and salon furniture.' },
  { slug: 'ukilu-pos', name: 'Ukilu POS', year: 2026, href: 'https://apps.apple.com/au/app/ukilu-pos-salon-booking/id6782265464',
    text: 'Point of sale and bookings for appointment-based businesses, on iPad and iPhone.' },
  { slug: 'medgo', name: 'MedGo+', year: 2025, href: 'https://apps.apple.com/au/app/medgo/id6755626722',
    text: 'Clinic search by category, address and service.' },
  { slug: 'spendly', name: 'Spendly', year: 2025, href: 'https://apps.apple.com/au/app/spendly/id6740171761',
    text: 'Personal finance: budgets, scheduled money, statement import and voice entry.' },
  { slug: 'onzone', name: 'onZone', year: 2024, href: 'https://apps.apple.com/au/app/onzone/id6738125090',
    text: 'Alerts for speed cameras, red light cameras and school zones in New South Wales.' },
];
