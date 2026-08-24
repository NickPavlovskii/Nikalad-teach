import { Link } from 'react-router-dom'
import { cn } from '@/shared/lib/cn'
import { companyPath } from '../company.lib'
import type { Company } from '../company.types'
import styles from './company-card.module.scss'

interface CompanyCardProps {
  company: Company
  questionCount?: number
  className?: string
}

export function CompanyCard({ company, questionCount, className }: CompanyCardProps) {
  const statsLabel =
    questionCount !== undefined ? `${questionCount} вопросов` : undefined

  return (
    <Link to={companyPath(company.slug)} className={cn(styles.card, className)}>
      <p className={styles.kicker}>{statsLabel ?? 'Разбор собеседования'}</p>
      <h3 className={styles.title}>{company.name}</h3>
      <p className={styles.description}>{company.description}</p>
    </Link>
  )
}
