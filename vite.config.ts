import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 3500,
    host: true,
  },
  build: {
    target: 'es2020',
    outDir: 'dist',
    minify: 'terser',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
});
