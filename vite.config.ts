import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { findCv } from './scripts/find-cv.ts';
import { site } from './src/data/site.ts';

export default defineConfig({
  base: site.basePath,
  plugins: [tailwindcss(), reactRouter()],
  resolve: { alias: { '~': fileURLToPath(new URL('./src', import.meta.url)) } },
  define: {
    __CV_FILE__: JSON.stringify(findCv()),
    __BUILD_YEAR__: String(new Date().getFullYear()),
  },
});
