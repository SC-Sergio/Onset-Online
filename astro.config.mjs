// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages: https://sc-sergio.github.io/RetroOnlineHub/
export default defineConfig({
  site: 'https://sc-sergio.github.io',
  base: '/RetroOnlineHub',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', assets: '_assets' },
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es-CL', en: 'en-US' } },
      filter: (page) => !page.includes('/404'),
    }),
  ],
  devToolbar: { enabled: false },
});
