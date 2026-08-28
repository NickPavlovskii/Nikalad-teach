/** Имена CSS-переменных tooltip в `:root`. */
export const UI_TOOLTIP_CSS_VAR = {
  offset: '--tooltip-offset',
  bg: '--tooltip-bg',
  border: '--tooltip-border',
  text: '--tooltip-text',
  radius: '--tooltip-radius',
  paddingX: '--tooltip-padding-x',
  paddingY: '--tooltip-padding-y',
  fontSize: '--tooltip-font-size',
  fontWeight: '--tooltip-font-weight',
  beakSize: '--tooltip-beak-size',
  zIndex: '--tooltip-z-index',
  lineHeight: '--tooltip-line-height',
  beakRotate: '--tooltip-beak-rotate',
} as const

/** Fallback offset в px, если `--tooltip-offset` недоступен (0.75rem при 16px root). */
export const UI_TOOLTIP_DEFAULT_OFFSET_PX = 12

/** Fallback root font-size для перевода rem → px. */
export const UI_TOOLTIP_DEFAULT_ROOT_FONT_SIZE_PX = 16

export const UI_TOOLTIP_REM_SUFFIX = 'rem'

/** z-index bubble в portal. */
export const UI_TOOLTIP_Z_INDEX = 400

export const UI_TOOLTIP_LINE_HEIGHT = 1.25

export const UI_TOOLTIP_BEAK_ROTATE_DEG = 45

export const UI_TOOLTIP_BORDER_WIDTH_PX = 1

/** Центрирование bubble относительно trigger по вертикали. */
export const UI_TOOLTIP_ANCHOR_CENTER_RATIO = 0.5

export const UI_TOOLTIP_INITIAL_POSITION = { top: 0, left: 0 }

export type UiTooltipPosition = {
  top: number
  left: number
}

/** Дизайн-токены tooltip — синхронизированы с `:root` в `ui-tooltip.constants.scss`. */
export const UI_TOOLTIP_TOKENS = {
  bg: '#ffffff',
  border: 'rgb(109 74 255 / 38%)',
  text: '#1b1b1f',
  radius: '10px',
  paddingX: '0.85rem',
  paddingY: '0.55rem',
  fontSize: '0.875rem',
  fontWeight: '500',
  offset: '0.75rem',
  beakSize: '6px',
  zIndex: UI_TOOLTIP_Z_INDEX,
  lineHeight: UI_TOOLTIP_LINE_HEIGHT,
  beakRotate: `${UI_TOOLTIP_BEAK_ROTATE_DEG}deg`,
} as const
