import type { Article, Video } from './content.types'

export const ARTICLE_FIXTURES: Article[] = [
  {
    id: '44444444-4444-4444-8444-444444440001',
    slug: 'event-loop-explained',
    title: 'Как объяснить event loop на собеседовании',
    excerpt: 'Call stack, microtasks и macrotasks — короткая схема, которую можно нарисовать на доске.',
    bodyMarkdown: '## Короткий ответ\n\nJavaScript однопоточный.',
    directionSlug: 'frontend',
    publishedAt: '2026-01-12T10:00:00.000Z',
  },
]

export const VIDEO_FIXTURES: Video[] = [
  {
    id: '55555555-5555-4555-8555-555555550001',
    slug: 'react-hooks-deep-dive',
    title: 'React Hooks: разбор типовых ловушек',
    excerpt: '45 минут про useEffect, stale closures и правила hooks с разбором задач.',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    durationSec: 2712,
    directionSlug: 'frontend',
    publishedAt: '2026-01-20T16:00:00.000Z',
  },
]
