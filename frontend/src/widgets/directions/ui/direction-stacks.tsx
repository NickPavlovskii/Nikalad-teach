import { Link } from 'react-router-dom'
import { DIRECTION_TITLES } from '@/entities/direction'
import { stackPath } from '@/entities/stack'
import styles from './directions.module.scss'
import type { DirectionStacksProps } from './direction-stacks.types'

export function DirectionStacks({ directionSlug, stacks }: DirectionStacksProps) {
  return (
    <section className={styles.section} aria-labelledby="direction-stacks-title">
      <div className={styles.head}>
        <div className={styles.titleRow}>
          <Link to="/#directions" className={styles.back}>
            ← Назад к направлениям
          </Link>
          <h2 id="direction-stacks-title" className={styles.title}>
            {DIRECTION_TITLES[directionSlug]}
          </h2>
        </div>
        <UiMoreLink to="/bank" className={styles.more}>
          Банк вопросов
        </UiMoreLink>
      </div>

      <ul className={styles.list}>
        {stacks.map((stack) => (
          <li key={stack.slug} className={styles.item}>
            <UiDirectionCard
              kicker={stack.kicker}
              title={stack.title}
              description={stack.description}
              questions={stack.questionsLabel}
              tone={stack.tone}
              size="tall"
              logo={stack.logoSrc}
              to={stackPath(directionSlug, stack.slug)}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
