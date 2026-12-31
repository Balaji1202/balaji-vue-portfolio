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
      outDir: `dist/${site}`,
      emptyOutDir: true,
    },
  };
});
