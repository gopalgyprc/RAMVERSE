'use client'

import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { JourneyHero } from '@/components/journey/journey-hero'
import { JourneyProgressBar } from '@/components/journey/journey-progress-bar'
import { JourneyScene } from '@/components/journey/journey-scene'
import { JourneyMap } from '@/components/journey/journey-map'
import { JourneyConclusion } from '@/components/journey/journey-conclusion'
import { JOURNEY_SCENES } from '@/components/journey/journey-data'

export default function JourneyPage() {
  return (
    <>
      <SiteNav />
      <JourneyProgressBar />

      <main className="relative bg-background text-foreground overflow-x-hidden">
        <JourneyHero />
        <div id="journey-scenes" className="relative">
          {JOURNEY_SCENES.map((scene, idx) => (
            <JourneyScene
              key={scene.id}
              scene={scene}
              index={idx}
              totalScenes={JOURNEY_SCENES.length}
            />
          ))}
        </div>
        <JourneyMap />
        <JourneyConclusion />
      </main>

      <SiteFooter />
    </>
  )
}
