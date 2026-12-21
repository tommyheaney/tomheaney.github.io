import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readdirSync, existsSync } from 'node:fs';

const root = import.meta.dirname;

// Every folder in /work with an index.html becomes a case study page at /work/<folder>/
const caseStudies = Object.fromEntries(
  readdirSync(resolve(root, 'work'), { withFileTypes: true })
    .filter(d => d.isDirectory() && existsSync(resolve(root, 'work', d.name, 'index.html')))
    .map(d => [`work-${d.name}`, resolve(root, 'work', d.name, 'index.html')])
);

export default defineConfig({
  build: {
    chunkSizeWarningLimit: 1200, // model-viewer is ~1 MB but only loads when someone opens the 3D viewer
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        notFound: resolve(root, '404.html'),
        work: resolve(root, 'work/index.html'),
        ...caseStudies,
      },
    },
  },
});
