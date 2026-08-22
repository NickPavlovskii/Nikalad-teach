import { Link } from 'react-router-dom'
import { DIRECTIONS_TITLES } from './directions.constants'
import styles from './directions.module.scss'
import type { DirectionStacksProps } from './direction-stacks.types'

export function DirectionStacks({ slug, cards }: DirectionStacksProps) {
  return (
    <section className={styles.section} aria-labelledby="direction-stacks-title">
      <div className={styles.head}>
        <div className={styles.titleRow}>
          <Link to="/#directions" className={styles.back}>
            ← Назад к направлениям
          </Link>
          <h2 id="direction-stacks-title" className={styles.title}>
            {DIRECTIONS_TITLES[slug]}
          </h2>
        </div>
        <UiMoreLink to="/#questions" className={styles.more}>
          Все вопросы
        </UiMoreLink>
      </div>

      <ul className={styles.list}>
        {cards.map((card) => (
          <li key={card.id} className={styles.item}>
            <UiDirectionCard
              kicker={card.kicker}
              title={card.title}
              description={card.description}
              questions={card.questions}
              tone={card.tone}
              size="tall"
              logo={card.logo}
              href="#questions"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
