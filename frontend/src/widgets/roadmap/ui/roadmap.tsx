import { ROADMAP_STAGES } from './roadmap.constants'
import { stagesBySide } from './roadmap.lib'
import { RoadmapArrow } from './roadmap-arrow'
import styles from './roadmap.module.scss'

export function Roadmap() {
  const left = stagesBySide(ROADMAP_STAGES, 'left')
  const right = stagesBySide(ROADMAP_STAGES, 'right')

  return (
    <section className={styles.section} aria-labelledby="roadmap-title">
      <h2 id="roadmap-title" className={styles.title}>
        Этапы работы
      </h2>
      <div className={styles.layout}>
        <div className={styles.col}>
          {left.map((item) => (
            <article key={item.title} className={`${styles.card} ${styles.cardRight}`}>
              <div>
                <p className={styles.cardTitle}>{item.title}</p>
                <p className={styles.cardText}>{item.text}</p>
              </div>
              <div className={styles.iconWrap}>
                <UiIcon name={item.icon} className={styles.icon} />
              </div>
            </article>
          ))}
        </div>
        <div className={styles.arrowWrap}>
          <RoadmapArrow />
        </div>
        <div className={`${styles.col} ${styles.colOffset}`}>
          {right.map((item) => (
            <article key={item.title} className={`${styles.card} ${styles.cardLeft}`}>
              <div className={styles.iconWrap}>
                <UiIcon name={item.icon} className={styles.icon} />
              </div>
              <div>
                <p className={styles.cardTitle}>{item.title}</p>
                <p className={styles.cardText}>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
