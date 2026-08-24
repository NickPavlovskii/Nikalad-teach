import type { QuestionDifficulty, QuestionType } from './question.types'

export const DIFFICULTY_LABEL: Record<QuestionDifficulty, string> = {
  junior: 'Junior',
  middle: 'Middle',
  senior: 'Senior',
}

export const QUESTION_TYPE_LABEL: Record<QuestionType, string> = {
  theory: 'Теория',
  practice: 'Практика',
  'live-coding': 'Live-coding',
}
