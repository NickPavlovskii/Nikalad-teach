import type { HeaderMenuItem } from './header.types'
import type { MockUser } from '@/shared/config/mock-user'
import { mockUser } from '@/shared/config/mock-user'

export const MOCK_USER: MockUser = mockUser

export const HEADER_MENU_ITEMS: HeaderMenuItem[] = [
  { id: 'profile', label: 'Мой профиль' },
  { id: 'settings', label: 'Настройки' },
  {
    id: 'logout',
    label: mockUser.isAnonymous ? 'Зарегистрироваться' : 'Выйти',
    danger: !mockUser.isAnonymous,
  },
]
