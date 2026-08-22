import { cn } from '@/shared/lib/cn'
import { resolveInputId } from './ui-input.lib'
import type { UiInputProps } from './ui-input.types'

/**
 * Поле ввода с опциональной подписью.
 *
 * @param props.label — текст над полем
 * @param props.name — имя поля (используется и для `id`, если `id` не задан)
 * @param props.id — явный `id` инпута
 * @param props.className — классы для `<input>`
 * @param props — остальные стандартные атрибуты `<input>` (`type`, `placeholder`, `value`…)
 *
 * @example
 * ```tsx
 * <UiInput
 *   label="Email"
 *   name="email"
 *   type="email"
 *   placeholder="you@example.com"
 * />
 * ```
 */
export function UiInput({ label, className, id, name, ...rest }: UiInputProps) {
  return (
    <label className="ui-input flex flex-col gap-1.5 text-sm text-slate-300">
      {label ? <span>{label}</span> : null}
      <input
        id={resolveInputId({ id, name })}
        name={name}
        className={cn(
          'h-10 rounded-xl border border-slate-700 bg-slate-900 px-3 text-slate-100 placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500',
          className,
        )}
        {...rest}
      />
    </label>
  )
}
