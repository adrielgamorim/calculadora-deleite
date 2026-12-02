import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import react from '@vitejs/plugin-react'
import * as path from 'path'

// https://vite.dev/config/
export default defineConfig({
  base: '/calculadora-deleite/',
  resolve: {
    alias: {
      '@auth': path.resolve(import.meta.dirname, 'src/auth'),
      '@assets': path.resolve(import.meta.dirname, 'src/assets'),
      '@components': path.resolve(import.meta.dirname, 'src/components'),
      '@contexts': path.resolve(import.meta.dirname, 'src/contexts'),
      '@data': path.resolve(import.meta.dirname, 'src/data'),
      '@domain': path.resolve(import.meta.dirname, 'src/domain'),
      '@helpers': path.resolve(import.meta.dirname, 'src/helpers'),
      '@hooks': path.resolve(import.meta.dirname, 'src/hooks'),
      '@models': path.resolve(import.meta.dirname, 'src/models'),
      '@pages': path.resolve(import.meta.dirname, 'src/pages'),
      '@requests': path.resolve(import.meta.dirname, 'src/requests'),
      '@styles': path.resolve(import.meta.dirname, 'src/styles'),
      '@package': path.resolve(import.meta.dirname, 'package.json'),
    },
  },
  build: {
    // The Firebase SDK alone is ~600 kB minified (cached separately from app releases)
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        // Long-lived vendor chunks, cached across app releases
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('firebase')) return 'firebase';
          if (id.includes('react-select') || id.includes('@emotion')) return 'react-select';
          if (/node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/.test(id)) return 'react';
          return 'vendor';
        },
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['logo.png', 'apple-touch-icon.png'],
      manifest: {
        id: '/calculadora-deleite/',
        short_name: 'Deleite',
        name: 'Calculadora Deleite',
        description: 'Cálculo de custos e preços de bolos',
        lang: 'pt-BR',
        start_url: '/calculadora-deleite/',
        scope: '/calculadora-deleite/',
        display: 'standalone',
        theme_color: '#844830',
        background_color: '#F0E8DC',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        // SPA fallback (HashRouter) must point to the real file under the base path
        navigateFallback: 'index.html',
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
      },
    })
  ],
})
