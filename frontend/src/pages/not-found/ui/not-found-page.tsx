import { Link } from 'react-router-dom'
import { TitleStroke } from '@/shared/ui/strokes/title-stroke'
import styles from './not-found-page.module.scss'

export function NotFoundPage() {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          <span className={styles.oops}>Упс!</span>
          <span className={styles.line}>Страница не нашлась, но </span>
          <span className={styles.word}>
            работа
            <TitleStroke className={styles.stroke} />
          </span>
          <span className={styles.line}> точно найдётся!</span>
        </h1>

        <div className={styles.hero}>
          <div className={styles.digits} aria-hidden="true">
            <span className={styles.digit}>4</span>
            <span className={styles.digit}>0</span>
            <span className={styles.digit}>4</span>
          </div>
          <div className={styles.groundShadow} aria-hidden="true" />
        </div>

        <Link to="/" className={styles.primaryBtn}>
          На главную
        </Link>
      </div>
    </main>
  )
}
