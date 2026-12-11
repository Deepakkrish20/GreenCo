import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalizedId = id.replace(/\\/g, '/');
          if (!normalizedId.includes('node_modules')) {
            return undefined;
          }
          if (
            normalizedId.includes('/react/') ||
            normalizedId.includes('/react-dom/') ||
            normalizedId.includes('/react-router')
          ) {
            return 'react-vendor';
          }
          if (
            normalizedId.includes('/gsap/') ||
            normalizedId.includes('/motion/') ||
            normalizedId.includes('/lenis/')
          ) {
            return 'animation-vendor';
          }
          if (
            normalizedId.includes('/lucide-react/') ||
            normalizedId.includes('/@radix-ui/') ||
            normalizedId.includes('/class-variance-authority/')
          ) {
            return 'ui-vendor';
          }
          return undefined;
        },
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
  preview: {
    port: 4173,
  },
});
