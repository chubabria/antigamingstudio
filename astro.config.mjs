import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// BASE_PATH-ს GitHub Actions ავსებს: სანამ საკუთარი დომენი არ არის მიბმული,
// საიტი chubabria.github.io/antigamingstudio/ მისამართზე იხსნება.
export default defineConfig({
  site: 'https://antigamingstudio.ge',
  base: process.env.BASE_PATH || '/',
  i18n: {
    defaultLocale: 'ka',
    locales: ['ka', 'en'],
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'ka', locales: { ka: 'ka-GE', en: 'en' } },
    }),
  ],
});
