import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import siteConfig from './src/data/site-config';

// https://astro.build/config
export default defineConfig({
    site: siteConfig.website,
    redirects: {
        '/notes/Judgement for designers': '/notes/judgement-as-a-learnable-skill'
    },
    vite: {
        plugins: [tailwindcss()]
    },
    integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/styleguide') && !page.includes('/portfolio') })]
});
