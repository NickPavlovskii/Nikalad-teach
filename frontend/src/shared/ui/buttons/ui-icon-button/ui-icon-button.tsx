import { forwardRef } from 'react'
import { UiButton } from '../ui-button/ui-button'
import type { UiIconButtonProps } from './ui-icon-button.types'

/**
 * Круглая/квадратная кнопка только с иконкой. Тонкая обёртка над `UiButton`
 * с `iconOnly` и обязательным `aria-label` — вся стилистика (variant/size/loading)
 * наследуется из UiButton без дублирования CSS.
 *
 * @example
 * ```tsx
 * <UiIconButton label="Закрыть" onClick={onClose}>
 *   <UiIcon name="cross" width={18} height={18} />
 * </UiIconButton>
 * <UiIconButton label="Отправить" variant="primary" loading={isSending}>
 *   <UiIcon name="telegram" />
 * </UiIconButton>
 * ```
 */
export const UiIconButton = forwardRef<HTMLButtonElement, UiIconButtonProps>(
  function UiIconButton({ label, variant = 'outline', size = 'md', children, ...rest }, ref) {
    return (
      <UiButton
        iconOnly
        ref={ref}
        variant={variant}
        size={size}
        aria-label={label}
        {...rest}
      >
        {children}
      </UiButton>
    )
  },
)

UiIconButton.displayName = 'UiIconButton'
