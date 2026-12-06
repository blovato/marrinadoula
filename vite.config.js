import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        home: resolve(process.cwd(), 'index.html'),
        offerings: resolve(process.cwd(), 'offerings.html'),
        testimonials: resolve(process.cwd(), 'testimonials.html'),
        connect: resolve(process.cwd(), 'connect.html'),
      },
    },
  },
});
