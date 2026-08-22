import type { RoadmapSide, RoadmapStage } from './roadmap.types'

export function stagesBySide(stages: RoadmapStage[], side: RoadmapSide): RoadmapStage[] {
  return stages.filter((item) => item.side === side)
}
