import { HomeHero, HomeFeatures } from '@/widgets/home-hero'
import { HomeBanner } from '@/widgets/home-banner'
import { Directions } from '@/widgets/directions'
import { PainPoints } from '@/widgets/pain-points'
import { Roadmap } from '@/widgets/roadmap'

export function HomePage() {
  return (
    <main>
      <HomeHero />
      <Directions />
      <HomeBanner />
      <PainPoints />
      <HomeFeatures />
      <Roadmap />
    </main>
  )
}
