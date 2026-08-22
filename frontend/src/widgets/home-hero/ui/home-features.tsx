import { HOME_FEATURE_CARDS } from './home-features.constants'
import styles from './home-features.module.scss'

export function HomeFeatures() {
  return (
    <section className={styles.section} aria-label="Возможности">
      <ul className={styles.list}>
        {HOME_FEATURE_CARDS.map((card) => (
          <li key={card.id} id={card.id} className={styles.item}>
            <UiFeatureCard
              number={card.number}
              title={card.title}
              description={card.description}
              tone={card.tone}
              stroke={card.stroke}
              href={`#${card.id}`}
            />
          </li>
        ))}
      </ul>

      <p id="support" className={styles.supportNote}>
        Нужна помощь с планом подготовки? Напишите в поддержку — разберём, с чего начать.
      </p>
    </section>
  )
}
