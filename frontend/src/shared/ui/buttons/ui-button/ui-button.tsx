import { forwardRef } from 'react'
import { cn } from '@/shared/lib/cn'
import { UiIcon } from '@/shared/ui/icons'
import { uiButtonVariants } from './ui-button.constants'
import {
  resolveButtonDisabled,
  resolveButtonIconSize,
  resolveButtonSideContent,
} from './ui-button.lib'
import type { UiButtonProps } from './ui-button.types'

export const UiButton = forwardRef<HTMLButtonElement, UiButtonProps>(function UiButton(
  {
    variant = 'primary',
    size = 'md',
    iconOnly = false,
    loading = false,
    loadingText,
    className,
    children,
    prependIcon,
    appendIcon,
    prepend,
    append,
    disabled,
    type = 'button',
    ...rest
  },
  ref,
) {
  const iconSize = resolveButtonIconSize(size)
  const isDisabled = resolveButtonDisabled(disabled, loading)

  const left = iconOnly ? null : resolveButtonSideContent(prepend, prependIcon, (name) => (
    <UiIcon name={name} width={iconSize} height={iconSize} aria-hidden />
  ))
  const right = iconOnly ? null : resolveButtonSideContent(append, appendIcon, (name) => (
    <UiIcon name={name} width={iconSize} height={iconSize} aria-hidden />
  ))

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      className={cn(uiButtonVariants({ variant, size, iconOnly }), className)}
      {...rest}
    >
      {loading ? (
        <>
          <UiIcon
            name="spinner"
            className="animate-spin"
            width={iconSize}
            height={iconSize}
            aria-hidden
          />
          {!iconOnly && (loadingText ?? children)}
        </>
      ) : iconOnly ? (
        children
      ) : (
        <>
          {left}
          {children}
          {right}
        </>
      )}
    </button>
  )
})

UiButton.displayName = 'UiButton'
