import type { IconName } from '@/shared/ui/icons'

export type RoadmapSide = 'left' | 'right'

export interface RoadmapStage {
  icon: IconName
  title: string
  text: string
  side: RoadmapSide
}
