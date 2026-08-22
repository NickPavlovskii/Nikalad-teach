import { Link } from 'react-router-dom'
import styles from './directions.module.scss'
import type { DirectionQuestionsProps } from './direction-questions.types'

export function DirectionQuestions({ title }: DirectionQuestionsProps) {
  return (
    <section className={styles.section} aria-labelledby="direction-questions-title">
      <div className={styles.head}>
        <div className={styles.titleRow}>
          <Link to="/#directions" className={styles.back}>
            ← Назад к направлениям
          </Link>
          <h2 id="direction-questions-title" className={styles.title}>
            {title}
          </h2>
        </div>
      </div>
    </section>
  )
}
