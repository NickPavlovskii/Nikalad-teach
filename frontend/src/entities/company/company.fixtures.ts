import type { Company } from './company.types'

export const COMPANY_FIXTURES: Company[] = [
  {
    slug: 'yandex',
    name: 'Яндекс',
    description: 'Frontend и backend: алгоритмы, system design, live-coding на React и Java.',
    interviewNote:
      'Обычно 3–4 технических этапа: скрининг, алгоритмы, глубокое интервью по стеку, финал с тимлидом.',
  },
  {
    slug: 'vk',
    name: 'VK',
    description: 'Фокус на практику: JS/TS, React, базы данных и архитектурные секции.',
    interviewNote: 'Часто спрашивают event loop, React hooks и SQL с разбором реальных кейсов.',
  },
  {
    slug: 'sber',
    name: 'Сбер',
    description: 'Enterprise-стек: Java, Spring, транзакции, безопасность, интеграции.',
    interviewNote: 'Типичный формат — теория + кейс по проектированию API и работе с БД.',
  },
  {
    slug: 'ozon',
    name: 'Ozon',
    description: 'Высокая нагрузка: Go/Java, микросервисы, кэш, очереди, observability.',
    interviewNote: 'На собесах часто дают задачи на concurrency и проектирование сервисов.',
  },
]
