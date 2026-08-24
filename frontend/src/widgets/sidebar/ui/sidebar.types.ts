import type { ReactNode } from 'react'
import type { IconName } from '@/shared/ui/icons'

export interface SidebarNavItem {
  href: string
  label: string
  icon: IconName
}

export interface SidebarNavGroupProps {
  title: string
  icon: IconName
  expanded: boolean
  sidebarOpen: boolean
  onToggle: () => void
  children: ReactNode
}

export type SidebarNavLinkVariant = 'sub' | 'item'

export interface SidebarNavLinkProps {
  item: SidebarNavItem
  sidebarOpen: boolean
  onNavigate: () => void
  variant: SidebarNavLinkVariant
  matchEnd?: boolean
}
