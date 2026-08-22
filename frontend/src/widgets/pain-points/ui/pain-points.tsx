import { PAIN_POINT_ITEMS } from './pain-points.constants'
import styles from './pain-points.module.scss'

export function PainPoints() {
  return (
    <section className={styles.section} aria-labelledby="pain-points-title">
      <h2 id="pain-points-title" className={styles.title}>
        Понимаем, с чем вы сталкиваетесь
      </h2>
      <ul className={styles.list}>
        {PAIN_POINT_ITEMS.map((item) => (
          <li key={item.title} className={styles.item}>
            <UiIconCard icon={item.icon} title={item.title}>
              {item.text}
            </UiIconCard>
          </li>
        ))}
      </ul>
    </section>
  )
}
