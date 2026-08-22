import type { MockUser } from '@/shared/config/mock-user'

export type HeaderMockUser = MockUser

export interface HeaderMenuItem {
  id: string
  label: string
  danger?: boolean
}
