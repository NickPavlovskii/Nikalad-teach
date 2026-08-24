import { describe, expect, it } from 'vitest'
import { ARTICLE_FIXTURES } from './content.fixtures'
import {
  articlePath,
  formatDuration,
  formatPublishedDate,
  videoPath,
} from './content.lib'

describe('content.lib', () => {
  it('builds article and video paths', () => {
    expect(articlePath('event-loop-explained')).toBe('/knowledge/articles/event-loop-explained')
    expect(videoPath('react-hooks-deep-dive')).toBe('/knowledge/videos/react-hooks-deep-dive')
  })

  it('keeps article fixture for tests', () => {
    expect(ARTICLE_FIXTURES[0]?.title).toContain('event loop')
  })

  it('formats duration', () => {
    expect(formatDuration(2712)).toBe('45 мин')
    expect(formatDuration(3660)).toBe('1 ч 1 мин')
  })

  it('formats published date in ru locale', () => {
    expect(formatPublishedDate('2026-01-12T10:00:00.000Z')).toMatch(/2026/)
  })
})
