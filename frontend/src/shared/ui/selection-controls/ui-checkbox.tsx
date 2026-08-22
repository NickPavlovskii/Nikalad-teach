import { cn } from '@/shared/lib/cn'
import { resolveCheckboxId } from './ui-checkbox.lib'
import type { UiCheckboxProps } from './ui-checkbox.types'

/**
 * Чекбокс с подписью справа.
 *
 * @param props.label — текст рядом с чекбоксом
 * @param props.name — имя группы / поля формы
 * @param props.id — явный `id` (иначе генерируется из `name` + `label`)
 * @param props.className — классы для `<label>`
 * @param props — остальные атрибуты `<input type="checkbox">` (`checked`, `onChange`…)
 *
 * @example
 * ```tsx
 * <UiCheckbox label="Запомнить меня" name="remember" />
 * ```
 */
export function UiCheckbox({ label, className, id, name, ...rest }: UiCheckboxProps) {
  const inputId = resolveCheckboxId({ id, name, label })

  return (
    <label
      htmlFor={inputId}
      className={cn(
        'ui-checkbox inline-flex cursor-pointer items-center gap-2 text-sm text-slate-200',
        className,
      )}
    >
      <input
        id={inputId}
        name={name}
        type="checkbox"
        className="size-4 rounded border-slate-600 bg-slate-900 text-brand-600 focus:ring-brand-500"
        {...rest}
      />
      {label}
    </label>
  )
}
