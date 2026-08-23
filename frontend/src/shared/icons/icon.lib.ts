import roadmapArrow from './assets/roadmap-arrow.svg?url'
import brandLogoIcon from './assets/brand/niklad-logo-icon.png?url'

const uiIconModules = import.meta.glob<string>('./assets/ui/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})

const stackIconModules = import.meta.glob<string>('./assets/stacks/*.{svg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const strokeIconModules = import.meta.glob<string>('./assets/strokes/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})

function fileNameFromPath(path: string): string | null {
  const match = path.match(/\/([^/]+)\.(svg|png)$/)
  return match?.[1] ?? null
}

function globToRecord(modules: Record<string, string>): Record<string, string> {
  const result: Record<string, string> = {}

  for (const [path, url] of Object.entries(modules)) {
    const name = fileNameFromPath(path)
    if (name) {
      result[name] = url
    }
  }

  return result
}

export const UI_ICON_SRC = globToRecord(uiIconModules)
export const STACK_ICON_SRC = globToRecord(stackIconModules)
export const STROKE_ICON_SRC = globToRecord(strokeIconModules) as Record<
  'exclamation' | 'underscore' | 'title',
  string
>

export const ROADMAP_ARROW_SRC = roadmapArrow
export const BRAND_LOGO_ICON_SRC = brandLogoIcon

export function uiIconSrc(name: string): string {
  const src = UI_ICON_SRC[name]
  if (!src) {
    throw new Error(`Unknown UI icon: ${name}`)
  }
  return src
}

export function stackIconSrc(name: string): string {
  const src = STACK_ICON_SRC[name]
  if (!src) {
    throw new Error(`Unknown stack icon: ${name}`)
  }
  return src
}

export function strokeIconSrc(name: keyof typeof STROKE_ICON_SRC): string {
  return STROKE_ICON_SRC[name]
}
