import { Link } from 'react-router-dom'
import { env } from '@/shared/config/env'
import { TitleStroke } from '@/shared/ui/strokes/title-stroke'
import { NOT_FOUND_404_SRC } from './not-found-page.constants'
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

        <img
          src={NOT_FOUND_404_SRC}
          alt="404 — страница не найдена"
          className={styles.image}
          width={1024}
          height={546}
          decoding="async"
        />

        <div className={styles.actions}>
          <Link to="/" className={styles.primaryBtn}>
            На главную
          </Link>
          <a
            href={env.telegramChannelUrl}
            className={styles.secondaryBtn}
            target="_blank"
            rel="noopener noreferrer"
          >
            Telegram-канал
          </a>
        </div>
      </div>
    </main>
  )
}
