export const STROKE_SRC = {
  exclamation: '/images/strokes/exclamation.svg',
  underscore: '/images/strokes/underscore.svg',
  title: '/images/strokes/title.svg',
} as const

export type StrokeName = keyof typeof STROKE_SRC
