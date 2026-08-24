import type { SidebarNavItem } from './sidebar.types'
import { env } from '@/shared/config/env'

export const SIDEBAR_DIRECTIONS: SidebarNavItem[] = [
  { href: '/directions/frontend', label: 'Frontend', icon: 'play' },
  { href: '/directions/backend', label: 'Backend', icon: 'tasks' },
  { href: '/directions/analysis', label: 'Системный анализ', icon: 'paper' },
  { href: '/directions/qa', label: 'QA', icon: 'glass' },
]

export const SIDEBAR_LEARNING: SidebarNavItem[] = [
  { href: '/companies', label: 'Собеседования', icon: 'cap' },
  { href: '/bank', label: 'Банк вопросов', icon: 'question' },
]

export const SIDEBAR_KNOWLEDGE: SidebarNavItem[] = [
  { href: '/knowledge/articles', label: 'Статьи', icon: 'resources' },
  { href: '/knowledge/videos', label: 'Видео', icon: 'collections' },
]

export const SIDEBAR_TELEGRAM_LABEL = 'Telegram'

export const sidebarFooterLinks = {
  telegram: env.telegramChannelUrl,
} as const
