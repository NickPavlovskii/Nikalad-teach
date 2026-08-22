import type { InputHTMLAttributes } from 'react'

export interface UiRadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
}
