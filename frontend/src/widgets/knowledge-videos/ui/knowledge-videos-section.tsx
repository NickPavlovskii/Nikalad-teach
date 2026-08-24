import { VideoCard } from '@/entities/content'
import styles from './knowledge-videos-section.module.scss'
import type { KnowledgeVideosSectionProps } from './knowledge-videos-section.types'

export function KnowledgeVideosSection({ videos }: KnowledgeVideosSectionProps) {
  return (
    <section className={styles.section} aria-labelledby="knowledge-videos-title">
      <div className={styles.head}>
        <div className={styles.titleRow}>
          <h1 id="knowledge-videos-title" className={styles.title}>
            База знаний · Видео
          </h1>
          <p className={styles.subtitle}>
            Видеоразборы и воркшопы — другой формат, чем вопросы на собеседовании.
          </p>
        </div>
        <UiMoreLink to="/knowledge/articles" className={styles.more}>
          Статьи
        </UiMoreLink>
      </div>

      <ul className={styles.list}>
        {videos.map((video) => (
          <li key={video.id} className={styles.item}>
            <VideoCard video={video} />
          </li>
        ))}
      </ul>
    </section>
  )
}
