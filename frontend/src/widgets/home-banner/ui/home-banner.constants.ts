import type { IconName } from '@/shared/ui/icons'

export const BANNER_BG_SRC = '/images/hero-banner-bg.png'

export const BANNER_CTA = {
  label: 'Готовься эффективно',
  to: '/directions/frontend',
} as const

export const BANNER_FEATURES: { id: string; icon: IconName; label: string }[] = [
  {
    id: 'questions',
    icon: 'question',
    label: 'Банк вопросов по всем направлениям',
  },
  {
    id: 'tasks',
    icon: 'code',
    label: 'Практические задачи с разбором решений',
  },
  {
    id: 'companies',
    icon: 'cap',
    label: 'Вопросы по компаниям и формату собесов',
  },
]
