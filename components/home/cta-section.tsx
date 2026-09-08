'use client'

import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'
import { useLang } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'
import { ui } from '@/lib/i18n'

export function CtaSection() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  return (
    <section className="bg-background pb-24 pt-8 text-center lg:pb-32">
      <div className="mx-auto max-w-2xl px-6">
        <Reveal>
          <h2 className={`text-balance text-3xl font-semibold text-foreground lg:text-4xl ${titleFont}`}>
            {t(ui.cta.heading)}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className={`mx-auto mt-4 max-w-lg text-pretty text-sm leading-relaxed text-muted-foreground ${deva}`}>
            {t(ui.cta.body)}
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/story-experience"
              className={`group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_0_20px_rgba(234,179,8,0.35)] transition-all hover:scale-[1.03] ${deva}`}
            >
              <BookOpen className="size-4" />
              <span>{t(ui.hero.exploreStory)}</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/places"
              className={`group inline-flex items-center gap-2 rounded-full border border-primary/50 bg-background/50 px-7 py-3.5 text-sm font-medium text-primary backdrop-blur transition-all hover:bg-primary/10 ${deva}`}
            >
              <span>{t(ui.cta.button)}</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
