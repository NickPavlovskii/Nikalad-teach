import { stackIconSrc } from '@/shared/icons'
import type { Direction, DirectionSlug } from './direction.types'

export const DIRECTIONS: Direction[] = [
  {
    slug: 'frontend',
    kicker: 'JS, React, вёрстка',
    title: 'Frontend',
    description:
      'Event loop, реактивность, рендер, доступность и типовые лайв-кодинги на React.',
    questionsLabel: '482 вопросов',
    hoursLabel: '26 ч разборов',
    tone: 'blue',
    logoSrc: stackIconSrc('frontend'),
  },
  {
    slug: 'backend',
    kicker: 'API, БД, инфраструктура',
    title: 'Backend',
    description:
      'Транзакции и индексы, очереди, кэш, идемпотентность и разбор архитектурных секций.',
    questionsLabel: '396 вопросов',
    hoursLabel: '31 ч разборов',
    tone: 'yellow',
    logoSrc: stackIconSrc('backend'),
  },
  {
    slug: 'analysis',
    kicker: 'Требования и интеграции',
    title: 'Системный анализ',
    description:
      'BPMN и UML, документация API, модель данных, кейсы на уточнение требований.',
    questionsLabel: '254 вопросов',
    hoursLabel: '19 ч разборов',
    tone: 'pink',
    logoSrc: stackIconSrc('analysis'),
  },
  {
    slug: 'qa',
    kicker: 'Manual, API, automation',
    title: 'QA',
    description:
      'Тест-дизайн, баг-репорты, API и UI-тестирование, основы автomation на собеседовании.',
    questionsLabel: '186 вопросов',
    hoursLabel: '14 ч разборов',
    tone: 'purple',
    logoSrc: stackIconSrc('qa'),
  },
]

export const DIRECTION_TITLES: Record<DirectionSlug, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  analysis: 'Системный анализ',
  qa: 'QA',
}

export const DIRECTION_SLUGS: DirectionSlug[] = ['frontend', 'backend', 'analysis', 'qa']
