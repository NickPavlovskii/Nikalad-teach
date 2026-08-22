import { cn } from '@/shared/lib/cn'
import { resolveRadioId } from './ui-radio.lib'
import type { UiRadioProps } from './ui-radio.types'

/**
 * Радиокнопка с подписью справа.
 *
 * @param props.label — текст рядом с радио
 * @param props.name — имя группы (одинаковое у вариантов)
 * @param props.value — значение варианта
 * @param props.id — явный `id` (иначе генерируется из `name` + `value`)
 * @param props.className — классы для `<label>`
 * @param props — остальные атрибуты `<input type="radio">`
 *
 * @example
 * ```tsx
 * <UiRadio label="Frontend" name="direction" value="frontend" />
 * <UiRadio label="Backend" name="direction" value="backend" />
 * ```
 */
export function UiRadio({ label, className, id, name, value, ...rest }: UiRadioProps) {
  const inputId = resolveRadioId({ id, name, value })

  return (
    <label
      htmlFor={inputId}
      className={cn(
        'ui-radio inline-flex cursor-pointer items-center gap-2 text-sm text-slate-200',
        className,
      )}
    >
      <input
        id={inputId}
        name={name}
        value={value}
        type="radio"
        className="size-4 border-slate-600 bg-slate-900 text-brand-600 focus:ring-brand-500"
        {...rest}
      />
      {label}
    </label>
  )
}
