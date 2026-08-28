import {
  UI_TOOLTIP_ANCHOR_CENTER_RATIO,
  UI_TOOLTIP_CSS_VAR,
  UI_TOOLTIP_DEFAULT_OFFSET_PX,
  UI_TOOLTIP_DEFAULT_ROOT_FONT_SIZE_PX,
  UI_TOOLTIP_REM_SUFFIX,
} from './ui-tooltip.constants'

export function readTooltipOffsetPx(): number {
  if (typeof document === 'undefined') {
    return UI_TOOLTIP_DEFAULT_OFFSET_PX
  }

  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(UI_TOOLTIP_CSS_VAR.offset)
    .trim()

  if (raw.length === 0) {
    return UI_TOOLTIP_DEFAULT_OFFSET_PX
  }

  if (raw.endsWith(UI_TOOLTIP_REM_SUFFIX)) {
    const rootSize =
      parseFloat(getComputedStyle(document.documentElement).fontSize)
      || UI_TOOLTIP_DEFAULT_ROOT_FONT_SIZE_PX
    return parseFloat(raw) * rootSize
  }

  return parseFloat(raw) || UI_TOOLTIP_DEFAULT_OFFSET_PX
}

export function tooltipAnchorRect(trigger: HTMLElement): { top: number; left: number } {
  const rect = trigger.getBoundingClientRect()

  return {
    top: rect.top + rect.height * UI_TOOLTIP_ANCHOR_CENTER_RATIO,
    left: rect.right + readTooltipOffsetPx(),
  }
}
