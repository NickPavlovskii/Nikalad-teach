/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_APP_NAME: string
  readonly VITE_TELEGRAM_CHANNEL_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
