import { defineConfig } from 'vite';

export default defineConfig({
  root: 'public',
  base: './',
  build: {
    outDir: '../web-dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]'
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
});
