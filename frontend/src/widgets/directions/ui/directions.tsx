import { DIRECTIONS_ROOT } from './directions.constants'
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
        <UiMoreLink to="/#questions" className={styles.more}>
          Все вопросы
        </UiMoreLink>
      </div>

      <ul className={styles.list}>
        {DIRECTIONS_ROOT.map((card) => (
          <li key={card.id} className={styles.item}>
            <UiDirectionCard
              kicker={card.kicker}
              title={card.title}
              description={card.description}
              tone={card.tone}
              to={card.to}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
