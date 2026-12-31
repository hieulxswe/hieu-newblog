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

export interface Project {
  name: string;
  year: number;
  kind: 'iOS app' | 'Open source';
  category: string;
  text: string;
  /** File name in src/assets/projects/, without .png */
  icon?: string;
  links: { label: string; href: string }[];
}

/** Newest first. The home page shows the first three. */
export const projects: Project[] = [
  {
    name: 'Signature Nail Supply', year: 2026, kind: 'iOS app', category: 'Business', icon: 'signature-nail-supply',
    text: 'A store for nail products, beauty essentials and salon furniture, with a wishlist, search and checkout through Shopify.',
    links: [{ label: 'App Store', href: 'https://apps.apple.com/au/app/signature-nail-supply/id6789000563' }],
  },
  {
    name: 'Ukilu POS', year: 2026, kind: 'iOS app', category: 'Business', icon: 'ukilu-pos',
    text: 'A point of sale for appointment-based businesses on iPad and iPhone: bookings, card payments, receipts, loyalty and reports.',
    links: [{ label: 'App Store', href: 'https://apps.apple.com/au/app/ukilu-pos-salon-booking/id6782265464' }],
  },
  {
    name: 'MedGo+', year: 2025, kind: 'iOS app', category: 'Medical', icon: 'medgo',
    text: 'Finds nearby clinics by category, address or service, and shows their licences and reviews.',
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/au/app/medgo/id6755626722' },
      { label: 'Privacy policy', href: 'medgo/PrivacyPolicy–MedGo.pdf' },
    ],
  },
  {
    name: 'NSW Public Schools', year: 2025, kind: 'Open source', category: 'Next.js, TypeScript',
    text: 'A web app to browse and search NSW public schools, using data from the NSW Government API.',
    links: [
      { label: 'Website', href: 'https://nswpublicschools.vercel.app' },
      { label: 'Code', href: 'https://github.com/hieulxswe/nswpublicschools' },
    ],
  },
  {
    name: 'iOS Build Optimizer', year: 2025, kind: 'Open source', category: 'Bash',
    text: 'A command-line tool for macOS that helps speed up Xcode builds: it audits build settings, cleans caches safely and compares performance before and after.',
    links: [{ label: 'Code', href: 'https://github.com/hieulxswe/ios-build-optimizer' }],
  },
  {
    name: 'Spendly', year: 2025, kind: 'iOS app', category: 'Finance', icon: 'spendly',
    text: 'A personal finance app for tracking spending and setting savings goals. It needs no account and keeps all data on the device.',
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/au/app/spendly/id6740171761' },
      { label: 'Privacy policy', href: 'spendly/privacy-policy-for-spendly.pdf' },
    ],
  },
  {
    name: 'onZone', year: 2024, kind: 'iOS app', category: 'Travel', icon: 'onzone',
    text: 'Real-time alerts for speed cameras, red light cameras and school zones across New South Wales.',
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/au/app/onzone/id6738125090' },
      { label: 'Privacy policy', href: 'onZone/privacy-policy-for-onZone.pdf' },
    ],
  },
];
