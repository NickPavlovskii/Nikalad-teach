import type { Question } from './question.types'

export const QUESTION_FIXTURES: Question[] = [
  {
    id: 'e0000001-0001-4000-8000-000000000001',
    text: 'Чем отличается useEffect от useLayoutEffect?',
    answerShort: 'useLayoutEffect синхронный до paint.',
    directionSlug: 'frontend',
    stackSlug: 'react',
    difficulty: 'middle',
    type: 'theory',
    companySlugs: ['yandex', 'vk'],
    tags: ['hooks', 'render'],
  },
  {
    id: 'e0000001-0001-4000-8000-000000000004',
    text: 'Объясните порядок вывода в примере с microtasks и macrotasks.',
    answerShort: 'Синхронный код → microtasks → macrotasks.',
    directionSlug: 'frontend',
    stackSlug: 'javascript',
    difficulty: 'junior',
    type: 'theory',
    companySlugs: ['vk', 'ozon'],
    tags: ['event-loop'],
  },
]
