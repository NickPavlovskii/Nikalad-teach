import type { UiInputProps } from './ui-input.types'

export function resolveInputId({
  id,
  name,
}: Pick<UiInputProps, 'id' | 'name'>): string | undefined {
  return id ?? name
}
