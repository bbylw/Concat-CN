// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import fumadocs from '@fumadocs/astro';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://concat.ndjp.net',
  devToolbar: { enabled: false },
  integrations: [fumadocs({ components: './src/components/mdx.tsx' }), react()],
    vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
  },
});
