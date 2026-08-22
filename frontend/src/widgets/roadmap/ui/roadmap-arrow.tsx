import styles from './roadmap-arrow.module.scss'

const ROADMAP_ARROW_SRC = '/images/roadmap-arrow.svg'

export function RoadmapArrow() {
  return (
    <img
      src={ROADMAP_ARROW_SRC}
      alt=""
      aria-hidden
      className={styles.arrow}
      width={233}
      height={415}
    />
  )
}
