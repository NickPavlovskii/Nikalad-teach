import { CompanyCard } from '@/entities/company'
import styles from './companies-section.module.scss'
import type { CompaniesSectionProps } from './companies-section.types'

export function CompaniesSection({ companies }: CompaniesSectionProps) {
  return (
    <section className={styles.section} aria-labelledby="companies-title">
      <div className={styles.head}>
        <div className={styles.titleRow}>
          <h1 id="companies-title" className={styles.title}>
            Собеседования по компаниям
          </h1>
          <p className={styles.subtitle}>
            Вопросы и задачи, которые реально встречались на интервью — с разбором формата.
          </p>
        </div>
        <UiMoreLink to="/bank" className={styles.more}>
          Банк вопросов
        </UiMoreLink>
      </div>

      <ul className={styles.list}>
        {companies.map((company) => (
          <li key={company.slug} className={styles.item}>
            <CompanyCard company={company} questionCount={company.questionCount} />
          </li>
        ))}
      </ul>
    </section>
  )
}
