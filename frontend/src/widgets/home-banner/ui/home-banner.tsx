import { Link } from 'react-router-dom'
import { BANNER_BG_SRC, BANNER_CTA, BANNER_FEATURES } from './home-banner.constants'
import styles from './home-banner.module.scss'

export function HomeBanner() {
  return (
    <section className={styles.section} aria-label="Подготовка к IT-собеседованиям">
      <div className={styles.card}>
        <img
          src={BANNER_BG_SRC}
          alt=""
          className={styles.bg}
          width={1024}
          height={431}
          loading="lazy"
        />
        <div className={styles.overlay} aria-hidden />

        <div className={styles.content}>
          <h2 className={styles.title}>
            <span className={styles.titleLine}>Подготовка к</span>
            <span className={styles.titleAccent}>IT-собеседованиям</span>
          </h2>

          <p className={styles.lead}>
            Практические вопросы, задачи, разборы и советы от разработчиков с реальным опытом
          </p>

          <ul className={styles.features}>
            {BANNER_FEATURES.map((item) => (
              <li key={item.id} className={styles.feature}>
                <span className={styles.featureIcon}>
                  <UiIcon name={item.icon} width={18} height={18} className={styles.featureUiIcon} />
                </span>
                <span className={styles.featureLabel}>{item.label}</span>
              </li>
            ))}
          </ul>

          <Link to={BANNER_CTA.to} className={styles.cta}>
            {BANNER_CTA.label}
            <span className={styles.ctaArrow} aria-hidden>
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
