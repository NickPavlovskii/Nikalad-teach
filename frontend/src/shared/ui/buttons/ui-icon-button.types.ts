import type { ButtonHTMLAttributes, ReactNode } from 'react'

export interface UiIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  label: string
}
