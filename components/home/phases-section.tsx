'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Sparkles, Compass, MapPin } from 'lucide-react'
import { useLang } from '@/components/language-provider'
import { Reveal, Stagger, StaggerItem } from '@/components/reveal'
import { RouteDiagram } from '@/components/route-diagram'
import { phases } from '@/lib/journey-data'
import { ui } from '@/lib/i18n'

const PHASE_COVERS: Record<string, string> = {
  northern: '/images/journey/scene-01-ayodhya.jpg',
  southern: '/images/journey/scene-07-kishkindha.jpg',
  lanka: '/images/journey/scene-08-rameshwaram.jpg',
}

export function PhasesSection() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  return (
    <section id="phases" className="relative bg-[#060a08] py-20 lg:py-28 overflow-hidden border-b border-primary/30">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(234,179,8,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-black/60 px-4 py-1.5 text-xs text-primary backdrop-blur-md mb-3 shadow-[0_0_20px_rgba(234,179,8,0.25)]">
            <Sparkles className="size-3.5 animate-pulse text-primary" />
            <span className={deva}>{t(ui.phasesSection.kicker)}</span>
          </div>
          <h2 className={`text-balance text-3xl font-extrabold text-foreground lg:text-4xl ${titleFont}`}>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500 drop-shadow-[0_2px_14px_rgba(234,179,8,0.4)]">
              {t(ui.phasesSection.heading)}
            </span>
          </h2>
          <p className={`mt-3 max-w-2xl mx-auto text-xs sm:text-sm text-slate-300 ${deva}`}>
            {lang === 'en'
              ? 'Three comprehensive phases spanning 10,000+ kilometres across India and Sri Lanka'
              : 'अयोध्या से लंका तक १०,०००+ किमी में विस्तृत तीन ऐतिहासिक महाचरण'}
          </p>
        </Reveal>

        <Stagger className="grid gap-8 lg:grid-cols-3" stagger={0.15}>
          {phases.map((phase, idx) => {
            const coverImage = PHASE_COVERS[phase.slug] || phase.cover
            return (
              <StaggerItem key={phase.slug} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border-2 border-primary/35 bg-card/85 shadow-2xl transition-all duration-500 hover:border-primary/80 hover:shadow-[0_20px_50px_rgba(234,179,8,0.25)] hover:-translate-y-1">
                  {/* High Resolution Devotional Image Banner */}
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={coverImage}
                      alt={t(phase.title)}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-center brightness-[0.92] contrast-[1.05] saturate-[1.1] transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                    
                    {/* Top Left Phase Pill */}
                    <span className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-black/65 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary backdrop-blur-md shadow-lg ${deva}`}>
                      <Compass className="size-3 text-primary animate-spin [animation-duration:10s]" />
                      {t(ui.phasesSection.explore).split(' ')[0]} {phase.number}
                    </span>

                    {/* Top Right Duration Tag */}
                    <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-mono text-cyan-300 backdrop-blur-md">
                      {phase.stats[0]?.value} {lang === 'en' ? 'Days' : 'दिन'}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className={`text-2xl font-bold text-amber-100 ${titleFont}`}>
                      {t(phase.title)}
                    </h3>
                    <p className={`mt-1 text-xs font-semibold text-primary/90 ${deva}`}>{t(phase.dates)}</p>
                    <p className={`mt-3 text-xs sm:text-sm leading-relaxed text-foreground/80 ${deva}`}>
                      {t(phase.summary)}
                    </p>

                    <div className="mt-5 flex flex-1 gap-4 border-t border-primary/20 pt-4">
                      <ul className="flex-1 space-y-1.5">
                        {phase.route.slice(0, 6).map((r, i) => (
                          <li
                            key={i}
                            className={`flex items-center gap-2 text-[12px] text-foreground/85 ${deva}`}
                          >
                            <span className="size-1.5 rounded-full bg-primary" />
                            {t(r)}
                          </li>
                        ))}
                        {phase.route.length > 6 && (
                          <li className={`pl-3 text-[11px] text-amber-300/80 font-mono ${deva}`}>
                            +{phase.route.length - 6} {lang === 'en' ? 'more sacred stops' : 'अन्य तीर्थ'}
                          </li>
                        )}
                      </ul>
                      <RouteDiagram
                        stops={phase.route.length}
                        seed={idx + 1}
                        className="h-36 w-16 shrink-0 self-center opacity-90"
                      />
                    </div>

                    <Link
                      href={`/phase/${phase.slug}`}
                      className={`mt-6 flex items-center justify-center gap-2 rounded-full bg-primary/20 border border-primary/50 py-3 text-xs sm:text-sm font-bold text-primary transition-all hover:bg-primary hover:text-black hover:shadow-[0_0_20px_rgba(234,179,8,0.4)] ${deva}`}
                    >
                      {t(ui.phasesSection.explore)} {phase.number}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}

