import type { UiCheckboxProps } from './ui-checkbox.types'

export function resolveCheckboxId({
  id,
  name,
  label,
}: Pick<UiCheckboxProps, 'id' | 'name' | 'label'>): string {
  return id ?? name ?? label
}
