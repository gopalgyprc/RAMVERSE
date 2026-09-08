import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { HeroSection } from '@/components/home/hero-section'
import { ScaleSection } from '@/components/home/scale-section'
import { OverviewSection } from '@/components/home/overview-section'
import { PhasesSection } from '@/components/home/phases-section'
import { SacredTirthasShowcase } from '@/components/home/sacred-tirthas-showcase'
import { RamSetu3DMapSection } from '@/components/home/ram-setu-3d-map'
import { QuoteSection } from '@/components/home/quote-section'
import { GallerySection } from '@/components/home/gallery-section'
import { CtaSection } from '@/components/home/cta-section'
import { ui } from '@/lib/i18n'

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        {/* 3D Immersive Hero with Story Experience CTA */}
        <HeroSection />

        {/* 48-DAY PHYSICAL JOURNEY DOCUMENTARY SECTIONS */}
        <div id="journey-experience" className="relative">
          <ScaleSection />
          <OverviewSection />
          <PhasesSection />
          <SacredTirthasShowcase />
          <RamSetu3DMapSection />
          <QuoteSection quote={ui.quote1.text} image="/images/quote-cliff.png" />
          <GallerySection />
          <CtaSection />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
