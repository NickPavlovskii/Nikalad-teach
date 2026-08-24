import { UiSkeleton } from './ui-skeleton'
import styles from './ui-list-skeleton.module.scss'

interface UiListSkeletonProps {
  /** question | company | content */
  variant?: 'question' | 'company' | 'content'
  rows?: number
  className?: string
}

export function UiListSkeleton({
  variant = 'question',
  rows = 5,
  className,
}: UiListSkeletonProps) {
  if (variant === 'company') {
    return (
      <div className={`${styles.companyGrid} ${className ?? ''}`} role="status" aria-label="Загрузка">
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className={styles.companyCard}>
            <UiSkeleton className="h-3 w-16" rounded="full" />
            <UiSkeleton className="mt-3 h-6 w-2/3" />
            <UiSkeleton className="mt-3 h-3 w-full" />
            <UiSkeleton className="mt-2 h-3 w-4/5" />
          </div>
        ))}
      </div>
    )
  }

  if (variant === 'content') {
    return (
      <div className={`${styles.contentList} ${className ?? ''}`} role="status" aria-label="Загрузка">
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className={styles.contentCard}>
            <div className={styles.contentMeta}>
              <UiSkeleton className="h-6 w-20" rounded="full" />
              <UiSkeleton className="h-3 w-24" />
            </div>
            <UiSkeleton className="mt-3 h-5 w-3/4" />
            <UiSkeleton className="mt-2 h-3 w-full" />
            <UiSkeleton className="mt-1.5 h-3 w-5/6" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className={`${styles.questionBank} ${className ?? ''}`} role="status" aria-label="Загрузка вопросов">
      <div className={styles.head}>
        <UiSkeleton className="h-9 w-64 max-w-full" />
        <UiSkeleton className="mt-2 h-4 w-28" />
      </div>

      <div className={styles.filters}>
        <UiSkeleton className={`${styles.search} h-10 w-full`} />
        {Array.from({ length: 5 }, (_, index) => (
          <div key={index} className={styles.filterField}>
            <UiSkeleton className="h-3 w-16" />
            <UiSkeleton className="mt-2 h-10 w-full" />
          </div>
        ))}
      </div>

      <ul className={styles.list}>
        {Array.from({ length: rows }, (_, index) => (
          <li key={index} className={styles.questionCard}>
            <div className={styles.chips}>
              <UiSkeleton className="h-6 w-16" rounded="full" />
              <UiSkeleton className="h-6 w-20" rounded="full" />
              <UiSkeleton className="h-6 w-14" rounded="full" />
            </div>
            <UiSkeleton className="mt-3 h-4 w-full" />
            <UiSkeleton className="mt-2 h-4 w-4/5" />
          </li>
        ))}
      </ul>
    </div>
  )
}
