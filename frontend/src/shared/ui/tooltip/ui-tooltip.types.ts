import type { ReactNode } from 'react'

export interface UiTooltipProps {
  /** Текст подсказки в bubble. */
  label: string
  /** `true` — оборачивает trigger и показывает tooltip; `false` — возвращает только `children`. */
  active?: boolean
  /** Элемент-триггер: кнопка, ссылка, иконка. */
  children: ReactNode
  /** Дополнительный CSS-класс на обёртку trigger. */
  className?: string
}

export interface UiTooltipActiveProps {
  label: string
  children: ReactNode
  className?: string
}
