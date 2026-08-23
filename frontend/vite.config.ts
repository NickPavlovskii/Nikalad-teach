import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import AutoImport from 'unplugin-auto-import/vite'
import { uiKitAutoImports } from './src/shared/ui/kit/ui-kit.manifest.ts'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiProxy = env.VITE_API_PROXY || 'http://localhost:8080'

  return {
    plugins: [
      react(),
      tailwindcss(),
      AutoImport({
        imports: [
          'react',
          'react-router-dom',
          { '@/shared/ui': [...uiKitAutoImports] },
        ],
        dts: 'src/shared/types/auto-imports.d.ts',
      }),
      VitePWA({
        disable: Boolean(process.env.STORYBOOK),
        registerType: 'autoUpdate',
        includeAssets: ['favicon.png', 'apple-touch-icon.png', 'pwa-192.png', 'pwa-512.png', 'images/niklad-logo.png'],
        manifest: {
          name: 'Niklad It',
          short_name: 'Niklad It',
          description: 'Подготовка к собеседованию',
          theme_color: '#0a0d14',
          background_color: '#0a0d14',
          display: 'standalone',
          start_url: '/',
          lang: 'ru',
          icons: [
            {
              src: 'pwa-192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'pwa-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,ico,png,woff2}'],
          runtimeCaching: [
            {
              urlPattern: ({ url }) => url.pathname.startsWith('/api/'),
              handler: 'NetworkFirst',
              options: {
                cacheName: 'api-cache',
                networkTimeoutSeconds: 5,
                cacheableResponse: { statuses: [0, 200] },
              },
            },
          ],
        },
      }),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: apiProxy,
          changeOrigin: true,
        },
      },
    },
  }
})
