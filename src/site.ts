import settings from './settings.json';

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

// Edited from /admin/ or by hand in settings.json.
/** Tabs that are off are not built at all: see astro.config.mjs. */
export const tabs = settings.tabs;
/** Posts per page in the Writing list. */
export const pageSize = Math.max(1, settings.pageSize);
/** Apps without a write-up. One disappears from the list once src/content/projects/<slug>.md is published. */
export const shippedApps = settings.apps.filter((a) => a.visible);
