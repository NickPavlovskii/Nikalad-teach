import type { SidebarNavItem } from './sidebar.types'
import { env } from '@/shared/config/env'
import { mockUser } from '@/shared/config/mock-user'

export const SIDEBAR_DIRECTIONS: SidebarNavItem[] = [
  { href: '/directions/frontend', label: 'Frontend', icon: 'play' },
  { href: '/directions/backend', label: 'Backend', icon: 'tasks' },
  { href: '/directions/analysis', label: 'Системный анализ', icon: 'paper' },
]

export const SIDEBAR_LEARNING: SidebarNavItem[] = [
  { href: '#interviews', label: 'Собеседование', icon: 'cap' },
  { href: '#tasks', label: 'Задачи', icon: 'pointer' },
]

export const SIDEBAR_KNOWLEDGE: SidebarNavItem[] = [
  { href: '#resources', label: 'Ресурсы', icon: 'resources' },
  { href: '#questions', label: 'Вопросы', icon: 'question' },
  { href: '#collections', label: 'Коллекции', icon: 'collections' },
]

export const SIDEBAR_TELEGRAM_LABEL = 'Telegram'

export const sidebarFooterLinks = {
  telegram: env.telegramChannelUrl,
  register: '#register',
} as const

export const sidebarShowRegister = mockUser.isAnonymous
