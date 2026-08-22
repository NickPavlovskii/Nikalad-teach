import styles from './home-hero.module.scss'

export function HomeHero() {
  return (
    <div className={styles.hero} id="top">
      <div className={styles.glow} aria-hidden />
      <p className={`${styles.hello} rise-in`}>Привет!</p>
      <UiScribbleTitle
        className={`rise-in ${styles.titleAnim}`}
        before="К офферу уверенно — с "
        highlight={
          <span className={styles.brand}>
            <span className={styles.brandNiklad}>Niklad</span>
            <span className={styles.brandIt}>IT</span>
          </span>
        }
      />
      <p className={`${styles.lead} rise-in`}>
        Банк вопросов, разборы реальных интервью и трек подготовки —
        всё собрано в одном месте.
      </p>
    </div>
  )
}
