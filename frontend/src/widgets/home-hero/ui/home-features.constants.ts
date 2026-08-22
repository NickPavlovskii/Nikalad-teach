import type { HomeFeatureCard } from './home-features.types'

export const HOME_FEATURE_CARDS: HomeFeatureCard[] = [
  {
    id: 'questions',
    number: '01',
    tone: 'blue',
    stroke: 'exclamation',
    title: 'Банк вопросов',
    description: 'Вопросы с реальных собеседований, ответы и разборы по темам.',
  },
  {
    id: 'interviews',
    number: '02',
    tone: 'yellow',
    stroke: 'underscore',
    title: 'Собеседования разных контор',
    description: 'Как проходят интервью в компаниях: этапы, формат и что спрашивают.',
  },
  {
    id: 'stats',
    number: '03',
    tone: 'pink',
    stroke: 'none',
    title: 'Статистика',
    description: 'Прогресс, слабые темы и что повторить перед следующим интервью.',
  },
  {
    id: 'courses',
    number: '04',
    tone: 'purple',
    stroke: 'none',
    title: 'Полезные видеокурсы',
    description: 'Короткие разборы и лекции, которые закрывают пробелы перед оффером.',
  },
]
