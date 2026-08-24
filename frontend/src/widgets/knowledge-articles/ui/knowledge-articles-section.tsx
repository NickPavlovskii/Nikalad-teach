import { ArticleCard } from '@/entities/content'
import styles from './knowledge-articles-section.module.scss'
import type { KnowledgeArticlesSectionProps } from './knowledge-articles-section.types'

export function KnowledgeArticlesSection({ articles }: KnowledgeArticlesSectionProps) {
  return (
    <section className={styles.section} aria-labelledby="knowledge-articles-title">
      <div className={styles.head}>
        <div className={styles.titleRow}>
          <h1 id="knowledge-articles-title" className={styles.title}>
            База знаний · Статьи
          </h1>
          <p className={styles.subtitle}>
            Гайды и разборы тем — отдельно от банка вопросов, для глубокого погружения.
          </p>
        </div>
        <UiMoreLink to="/knowledge/videos" className={styles.more}>
          Видео
        </UiMoreLink>
      </div>

      <ul className={styles.list}>
        {articles.map((article) => (
          <li key={article.id} className={styles.item}>
            <ArticleCard article={article} />
          </li>
        ))}
      </ul>
    </section>
  )
}
