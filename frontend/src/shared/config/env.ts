export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? '/api/v1',
  appName: import.meta.env.VITE_APP_NAME ?? 'Niklad It',
  telegramChannelUrl:
    import.meta.env.VITE_TELEGRAM_CHANNEL_URL ?? 'https://t.me/t.me/IT_niklad',
} as const
