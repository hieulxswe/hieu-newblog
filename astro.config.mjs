import { readFileSync, rmSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import { codeBlocks, remarkMark } from './src/lib/code-blocks.mjs';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import mono from './src/lib/mono-theme.mjs';

// Pages for tabs that are switched off in src/settings.json are never generated.
const sections = {
  name: 'sections',
  hooks: {
    'astro:config:setup'({ injectRoute, addWatchFile }) {
      const file = new URL('./src/settings.json', import.meta.url);
      addWatchFile(file);
      const { tabs } = JSON.parse(readFileSync(file, 'utf8'));
      const add = (pattern, page) => injectRoute({ pattern, entrypoint: `./src/sections/${page}.astro`, prerender: true });
      if (tabs.papers) add('/papers', 'papers');
      if (tabs.tags) add('/tags', 'tags');
      if (tabs.about) add('/about', 'about');
      if (tabs.projects) {
        add('/projects', 'projects');
        add('/projects/[slug]', 'project');
      }
    },
    'astro:build:done'({ dir }) {
      // Uploaded PDFs live in public/papers, so they need removing separately.
      const { tabs } = JSON.parse(readFileSync(new URL('./src/settings.json', import.meta.url), 'utf8'));
      if (!tabs.papers) rmSync(new URL('papers/', dir), { recursive: true, force: true });
    },
  },
};

// GitHub Actions passes --site and --base, so the same code works at
// /hieu-newblog/ today and at the root of hieulxswe.github.io later.
export default defineConfig({
  site: 'https://hieulxswe.github.io',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [sections, sitemap()],
  markdown: {
    remarkPlugins: [remarkMath, remarkMark],
    rehypePlugins: [rehypeKatex],
    shikiConfig: { theme: mono, transformers: [codeBlocks] },
  },
});
