'use client'

import { CalendarDays, MapPin, Mountain, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLang } from '@/components/language-provider'
import { Reveal, Stagger, StaggerItem } from '@/components/reveal'
import { homeStats } from '@/lib/journey-data'
import { ui } from '@/lib/i18n'

const ICONS = [CalendarDays, MapPin, Mountain]
const NOTES = [ui.scale.daysNote, ui.scale.kmNote, ui.scale.phasesNote]

export function ScaleSection() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  return (
    <section id="scale" className="relative border-y border-primary/30 bg-gradient-to-b from-background via-card/50 to-background py-20 lg:py-28 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(234,179,8,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-1.5 text-xs text-primary backdrop-blur mb-3 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
            <Sparkles className="size-3.5 animate-pulse text-primary" />
            <span className={deva}>{t(ui.scale.heading)}</span>
          </div>
          <h2 className={`text-3xl font-extrabold sm:text-4xl lg:text-5xl text-foreground ${titleFont}`}>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 drop-shadow-[0_2px_12px_rgba(234,179,8,0.3)]">
              {lang === 'en'
                ? 'Scale of the Historical Expedition'
                : 'ऐतिहासिक अनुसंधान एवं यात्रा का विशाल विस्तार'}
            </span>
          </h2>
        </Reveal>

        <Stagger className="grid gap-8 md:grid-cols-3" stagger={0.15}>
          {homeStats.map((stat, i) => {
            const Icon = ICONS[i]
            return (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="group relative flex flex-col items-center text-center overflow-hidden rounded-3xl border-2 border-primary/30 bg-card/80 p-8 lg:p-10 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:border-primary/60 hover:shadow-[0_15px_40px_rgba(234,179,8,0.2)]"
                >
                  {/* Top glowing amber accent */}
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

                  {/* Icon with illuminated halo */}
                  <div className="mb-6 relative flex size-16 items-center justify-center rounded-2xl border border-primary/50 bg-primary/15 text-primary shadow-[0_0_20px_rgba(234,179,8,0.3)] transition-transform duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-8" strokeWidth={1.5} />
                  </div>

                  {/* Radiant Numerical Value */}
                  <div className="mb-2">
                    <span className="font-serif text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-amber-500 drop-shadow-[0_2px_14px_rgba(234,179,8,0.4)]">
                      {stat.value}
                    </span>
                  </div>

                  {/* Primary Label */}
                  <p className={`text-base font-bold uppercase tracking-wider text-amber-300 mb-2 ${deva}`}>
                    {t(stat.label)}
                  </p>

                  {/* Explanatory Note */}
                  <p className={`text-xs sm:text-sm leading-relaxed text-foreground/80 font-medium ${deva}`}>
                    {t(NOTES[i])}
                  </p>

                  {/* Bottom subtle glow spot */}
                  <div className="absolute -bottom-10 size-24 rounded-full bg-primary/15 blur-2xl group-hover:bg-primary/30 transition-all pointer-events-none" />
                </motion.div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
