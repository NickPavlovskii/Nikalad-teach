import { Link } from 'react-router-dom'
import { cn } from '@/shared/lib/cn'
import {
  isDirectionCardInverted,
  resolveDirectionCardClassName,
  resolveDirectionCardHref,
} from './ui-direction-card.lib'
import styles from './ui-direction-card.module.scss'
import type {
  DirectionCardBodyProps,
  UiDirectionCardProps,
} from './ui-direction-card.types'

function DirectionCardBody({
  kicker,
  title,
  description,
  questions,
  hours,
  logo,
  inverted,
}: DirectionCardBodyProps) {
  const showStats = Boolean(questions || hours)

  return (
    <>
      <div>
        {logo ? (
          <div className={styles.logoWrap}>
            <img src={logo} alt="" className={styles.logo} />
          </div>
        ) : null}
        <p className={cn(styles.kicker, inverted && styles.inverted)}>{kicker}</p>
        <p className={cn(styles.title, inverted && styles.inverted)}>{title}</p>
        <p className={cn(styles.description, inverted && styles.inverted)}>{description}</p>
      </div>
      {showStats ? (
        <div className={cn(styles.stats, inverted && styles.inverted)}>
          {questions ? <span>{questions}</span> : null}
          {hours ? <span>{hours}</span> : null}
        </div>
      ) : null}
    </>
  )
}

/**
 * Карточка направления или стека технологий.
 *
 * @param props.kicker — короткая метка сверху (например `'01'` или `'Язык'`)
 * @param props.title — заголовок
 * @param props.description — описание
 * @param props.questions — необязательная статистика «вопросов»
 * @param props.hours — необязательная статистика «часов»
 * @param props.tone — цвет фона: `'blue'` | `'yellow'` | `'pink'` | `'purple'`
 * @param props.size — `'default'` | `'tall'` (высокая карточка для страницы стеков)
 * @param props.logo — URL логотипа стека
 * @param props.to — внутренний роут (`Link`); приоритетнее `href` / `onClick`
 * @param props.href — внешняя / якорная ссылка (если нет `to` и `onClick`)
 * @param props.onClick — обработчик клика (рендерит `<button>`)
 * @param props.className — дополнительные CSS-классы
 *
 * @example
 * ```tsx
 * <UiDirectionCard
 *   kicker="01"
 *   title="Frontend"
 *   description="React, Vue, TypeScript"
 *   tone="blue"
 *   to="/directions/frontend"
 * />
 * ```
 */
export function UiDirectionCard({
  kicker,
  title,
  description,
  questions,
  hours,
  tone = 'blue',
  size = 'default',
  logo,
  href,
  to,
  onClick,
  className,
}: UiDirectionCardProps) {
  const inverted = isDirectionCardInverted(tone)
  const cardClass = resolveDirectionCardClassName(tone, size, className)
  const body = (
    <DirectionCardBody
      kicker={kicker}
      title={title}
      description={description}
      questions={questions}
      hours={hours}
      logo={logo}
      inverted={inverted}
    />
  )

  if (to) {
    return (
      <Link to={to} className={cardClass}>
        {body}
      </Link>
    )
  }

  if (onClick) {
    return (
      <button type="button" className={cardClass} onClick={onClick}>
        {body}
      </button>
    )
  }

  return (
    <a href={resolveDirectionCardHref(href)} className={cardClass}>
      {body}
    </a>
  )
}
