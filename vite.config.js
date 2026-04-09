// =============================================
// vite.config.js
// Практика 19: Webpack vs Vite
// Настройка Vite: dev-сервер, proxy, сборка
// =============================================

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    // Bundle-анализатор (практика 19: bundle анализ)
    // после сборки открой dist/stats.html
    visualizer({
      filename: 'dist/stats.html',
      open: false,
      gzipSize: true,
      brotliSize: true,
    }),
  ],

  // Практика 19: Dev-сервер с proxy (решает CORS при разработке)
  server: {
    port: 3001,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/graphql': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },

  // Практика 19: Code splitting — выносим вендоров отдельно
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          // Tree-shaking: только импортируемое попадает в бандл
          vendor: ['react', 'react-dom'],
          apollo: ['@apollo/client', 'graphql'],
        },
      },
    },
  },
});
