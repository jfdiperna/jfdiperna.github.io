// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    site: 'https://jfdiperna.github.io',
    base: '/',
    i18n: {
        defaultLocale: 'en',
        locales: ['en', 'es', 'it'],
        routing: {
            prefixDefaultLocale: false
        }
    },
    integrations: [
        sitemap({
            i18n: {
                defaultLocale: 'en',
                locales: { en: 'en-US', es: 'es-ES', it: 'it-IT' }
            }
        })
    ]
});
