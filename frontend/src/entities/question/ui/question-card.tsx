import { cn } from '@/shared/lib/cn'
import { DIFFICULTY_LABEL, QUESTION_TYPE_LABEL } from '../question.constants'
import type { Question } from '../question.types'
import styles from './question-card.module.scss'

interface QuestionCardProps {
  question: Question
  companyNames?: Record<string, string>
  className?: string
}

export function QuestionCard({ question, companyNames = {}, className }: QuestionCardProps) {
  const companyLabel =
    question.companySlugs.length > 0
      ? companyNames[question.companySlugs[0]] ?? question.companySlugs[0]
      : null

  return (
    <article className={cn(styles.card, className)}>
      <div className={styles.meta}>
        <UiChip tone="brand">{DIFFICULTY_LABEL[question.difficulty]}</UiChip>
        <UiChip tone="neutral">{QUESTION_TYPE_LABEL[question.type]}</UiChip>
        {companyLabel ? <UiChip tone="neutral">{companyLabel}</UiChip> : null}
      </div>
      <p className={styles.text}>{question.text}</p>
    </article>
  )
}
