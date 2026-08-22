import type { InputHTMLAttributes } from 'react'

export interface UiCheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
}
