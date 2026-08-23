import { ROADMAP_ARROW_SRC } from '@/shared/icons'
import styles from './roadmap-arrow.module.scss'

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
