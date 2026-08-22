export const ICON_NAMES = [
  'paper',
  'glass',
  'though',
  'done',
  'thumbs',
  'schedule',
  'home',
  'bookmark',
  'book',
  'cap',
  'tasks',
  'pointer',
  'knowledge',
  'resources',
  'question',
  'collections',
  'chevron',
  'chart',
  'play',
  'collapse',
  'expand',
  'face',
  'computer',
  'cross',
  'logo',
  'user',
  'logout',
  'telegram',
  'code',
] as const

/** Icons with fixed colors — rendered as `<img>`, not CSS mask. */
export const ICON_IMAGE_NAMES = ['logo'] as const

export type IconName = (typeof ICON_NAMES)[number]
