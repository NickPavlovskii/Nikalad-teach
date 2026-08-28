import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/shared/lib/cn'
import { tooltipAnchorRect } from './ui-tooltip.lib'
import styles from './ui-tooltip.module.scss'
import type { UiTooltipActiveProps, UiTooltipProps } from './ui-tooltip.types'

function UiTooltipActive({ label, children, className }: UiTooltipActiveProps) {
  const triggerRef = useRef<HTMLSpanElement>(null)
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState({ top: 0, left: 0 })

  const syncPosition = useCallback(() => {
    const trigger = triggerRef.current

    if (trigger) {
      setPosition(tooltipAnchorRect(trigger))
    }
  }, [])

  const show = useCallback(() => {
    syncPosition()
    setOpen(true)
  }, [syncPosition])

  const hide = useCallback(() => {
    setOpen(false)
  }, [])

  useEffect(() => {
    if (open) {
      const handleReposition = () => {
        syncPosition()
      }

      window.addEventListener('scroll', hide, true)
      window.addEventListener('resize', handleReposition)

      return () => {
        window.removeEventListener('scroll', hide, true)
        window.removeEventListener('resize', handleReposition)
      }
    }
  }, [hide, open, syncPosition])

  return (
    <>
      <span
        ref={triggerRef}
        className={cn(styles.root, className)}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocusCapture={show}
        onBlurCapture={hide}
      >
        {children}
      </span>
      {open
        && createPortal(
          <span
            className={styles.bubble}
            style={{ top: `${position.top}px`, left: `${position.left}px` }}
            role="tooltip"
          >
            {label}
          </span>,
          document.body,
        )}
    </>
  )
}

export function UiTooltip({ label, active = true, children, className }: UiTooltipProps) {
  if (active) {
    return (
      <UiTooltipActive label={label} className={className}>
        {children}
      </UiTooltipActive>
    )
  }

  return children
}
