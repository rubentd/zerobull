// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zerobull.agency',
  output: 'static',
  trailingSlash: 'ignore',
  i18n: { locales: ['es', 'en'], defaultLocale: 'es' },
  build: { format: 'directory' },
});
