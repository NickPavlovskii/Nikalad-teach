import { DIRECTIONS, directionPath } from '@/entities/direction'
import styles from './directions.module.scss'

export function Directions() {
  return (
    <section className={styles.section} id="directions" aria-labelledby="directions-title">
      <div className={styles.head}>
        <div className={styles.titleRow}>
          <h2 id="directions-title" className={styles.title}>
            Направления
          </h2>
        </div>
        <UiMoreLink to="/bank" className={styles.more}>
          Банк вопросов
        </UiMoreLink>
      </div>

      <ul className={styles.list}>
        {DIRECTIONS.map((direction) => (
          <li key={direction.slug} className={styles.item}>
            <UiDirectionCard
              kicker={direction.kicker}
              title={direction.title}
              description={direction.description}
              tone={direction.tone}
              to={directionPath(direction.slug)}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
