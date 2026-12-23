// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// People who opt out of search indexing (`noindex: true` in src/content/people/<id>.yaml).
const noindexPeople = new Set(
  readdirSync('src/content/people')
    .filter((name) => name.endsWith('.yaml'))
    .filter((name) => /^noindex:\s*true\s*(?:#.*)?$/m.test(readFileSync(`src/content/people/${name}`, 'utf8')))
    .map((name) => name.replace(/\.yaml$/, '')),
);

export default defineConfig({
  site: 'https://urbanvis.org',
  // About 8 KB compressed: cheaper inside the page than as requests the first paint waits for.
  build: { inlineStylesheets: 'always' },
  // The same for the page scripts (under 10 KB each); other assets keep Vite's default.
  vite: {
    build: { assetsInlineLimit: (file, content) => (/\.(js|ts|astro)/.test(file) ? content.length < 20_000 : undefined) },
  },
  integrations: [
    sitemap({
      // Old /people/ and /projects/ URLs are only redirects to /team/ and /publications/.
      // Exclude people who set `noindex: true`.
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (/\/(people|projects)\//.test(pathname)) return false;
        const m = pathname.match(/^\/(?:en\/)?team\/([^/]+)\/?$/);
        if (m && noindexPeople.has(m[1])) return false;
        return true;
      },
      i18n: { defaultLocale: 'zh', locales: { zh: 'zh-CN', en: 'en' } },
    }),
  ],
});
