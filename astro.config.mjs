import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';

// Same URL style as the current WordPress site: /about-us/, /compacct-erp/ ...
export default defineConfig({
  site: 'https://compacct.cloud',
  trailingSlash: 'always',
  integrations: [preact(), sitemap({ filter: (page) => !page.endsWith('/404/') })],
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
