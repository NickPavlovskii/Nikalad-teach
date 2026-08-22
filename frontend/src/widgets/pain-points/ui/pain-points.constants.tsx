import type { PainPointItem } from './pain-points.types'

export const PAIN_POINT_ITEMS: PainPointItem[] = [
  {
    icon: 'face',
    title: 'Нет времени',
    text: (
      <p>
        Нет сил собирать вопросы и разборы по всем темам.{' '}
        <strong>Соберём банк вопросов и план подготовки под вашу роль.</strong>
      </p>
    ),
  },
  {
    icon: 'computer',
    title: 'Срыв офферов',
    text: (
      <p>
        Идёте на интервью вслепую и упускаете сильные вакансии.{' '}
        <strong>Покажем слабые темы и с чего начать уже сегодня.</strong>
      </p>
    ),
  },
  {
    icon: 'cross',
    title: 'Каша в материалах',
    text: (
      <p>
        Статьи, курсы и чаты сыпятся без приоритета.{' '}
        <strong>Оставим только то, что реально спрашивают на собеседованиях.</strong>
      </p>
    ),
  },
]
