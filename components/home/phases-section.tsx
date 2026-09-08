'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useLang } from '@/components/language-provider'
import { Reveal, Stagger, StaggerItem } from '@/components/reveal'
import { RouteDiagram } from '@/components/route-diagram'
import { phases } from '@/lib/journey-data'
import { ui } from '@/lib/i18n'

export function PhasesSection() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  return (
    <section id="phases" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mb-14 text-center">
          <p className={`mb-3 text-xs uppercase tracking-brand text-primary ${deva}`}>
            {t(ui.phasesSection.kicker)}
          </p>
          <h2 className={`text-balance text-3xl font-semibold text-foreground lg:text-4xl ${titleFont}`}>
            {t(ui.phasesSection.heading)}
          </h2>
        </Reveal>

        <Stagger className="grid gap-6 lg:grid-cols-3" stagger={0.15}>
          {phases.map((phase, idx) => (
            <StaggerItem key={phase.slug} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/50 bg-card transition-all duration-500 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={phase.cover || '/placeholder.svg'}
                    alt={t(phase.title)}
                    fill
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                  <span className={`absolute left-4 top-4 rounded-full border border-primary/40 bg-background/60 px-3 py-1 text-[10px] uppercase tracking-widest text-primary backdrop-blur ${deva}`}>
                    {t(ui.phasesSection.explore).split(' ')[0]} {phase.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className={`text-2xl font-semibold text-foreground ${titleFont}`}>
                    {t(phase.title)}
                  </h3>
                  <p className={`mt-1 text-xs text-primary ${deva}`}>{t(phase.dates)}</p>
                  <p className={`mt-3 text-sm leading-relaxed text-muted-foreground ${deva}`}>
                    {t(phase.summary)}
                  </p>

                  <div className="mt-5 flex flex-1 gap-4">
                    <ul className="flex-1 space-y-1.5">
                      {phase.route.slice(0, 8).map((r, i) => (
                        <li
                          key={i}
                          className={`flex items-center gap-2 text-[13px] text-foreground/75 ${deva}`}
                        >
                          <span className="size-1 rounded-full bg-primary/70" />
                          {t(r)}
                        </li>
                      ))}
                      {phase.route.length > 8 && (
                        <li className={`pl-3 text-[11px] text-muted-foreground ${deva}`}>
                          +{phase.route.length - 8}
                        </li>
                      )}
                    </ul>
                    <RouteDiagram
                      stops={phase.route.length}
                      seed={idx + 1}
                      className="h-44 w-20 shrink-0 self-center opacity-90"
                    />
                  </div>

                  <Link
                    href={`/phase/${phase.slug}`}
                    className={`mt-6 flex items-center justify-center gap-2 rounded-full border border-primary/50 py-2.5 text-sm text-primary transition-all hover:bg-primary hover:text-primary-foreground ${deva}`}
                  >
                    {t(ui.phasesSection.explore)} {phase.number}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
