import styles from './bookmarks-page.module.scss'

export function BookmarksPage() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Закладки</h1>
      <p className={styles.lead}>
        Здесь будут вопросы, которые вы сохраните в закладки.
      </p>
    </main>
  )
}
