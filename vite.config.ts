import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
const revision = process.env.GITHUB_SHA?.slice(0, 8);

export default defineConfig({
  define: {
    __ANA_RELEASE__: JSON.stringify(revision ? version + ' (' + revision + ')' : version),
  },
  base: './',
  build: { outDir: 'dist', sourcemap: false },
});
