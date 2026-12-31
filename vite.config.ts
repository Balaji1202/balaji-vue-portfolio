import { fileURLToPath, URL } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import { imagetools } from 'vite-imagetools';
import { resolveSiteName, sitePlugin } from './build/site-plugin';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig(({ mode }) => {
  const site = resolveSiteName(mode);
  return {
    plugins: [vue(), imagetools(), sitePlugin(site, root)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '@site': fileURLToPath(new URL(`./sites/${site}`, import.meta.url)),
      },
    },
    build: {
      // Netlify builds one site per deploy and publishes dist/; locally each site gets its own folder.
      outDir: process.env.NETLIFY === 'true' ? 'dist' : `dist/${site}`,
      emptyOutDir: true,
    },
  };
});
