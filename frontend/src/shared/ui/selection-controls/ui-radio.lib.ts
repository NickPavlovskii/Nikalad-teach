import type { UiRadioProps } from './ui-radio.types'

export function resolveRadioId({
  id,
  name,
  value,
}: Pick<UiRadioProps, 'id' | 'name' | 'value'>): string | undefined {
  if (id) return id
  if (name === undefined || value === undefined) return undefined
  return `${name}-${String(value)}`
}
