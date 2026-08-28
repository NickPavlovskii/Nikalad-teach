const DEFAULT_TOOLTIP_OFFSET_PX = 12

export function readTooltipOffsetPx(): number {
  if (typeof document === 'undefined') {
    return DEFAULT_TOOLTIP_OFFSET_PX
  }

  const raw = getComputedStyle(document.documentElement).getPropertyValue('--tooltip-offset').trim()

  if (raw.length === 0) {
    return DEFAULT_TOOLTIP_OFFSET_PX
  }

  if (raw.endsWith('rem')) {
    const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
    return parseFloat(raw) * rootSize
  }

  return parseFloat(raw) || DEFAULT_TOOLTIP_OFFSET_PX
}

export function tooltipAnchorRect(trigger: HTMLElement): { top: number; left: number } {
  const rect = trigger.getBoundingClientRect()

  return {
    top: rect.top + rect.height / 2,
    left: rect.right + readTooltipOffsetPx(),
  }
}
