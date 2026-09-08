'use client'

import Image from 'next/image'
import { CalendarDays, MapPin, Mountain, Sparkles, Compass } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLang } from '@/components/language-provider'
import { Reveal, Stagger, StaggerItem } from '@/components/reveal'
import { homeStats } from '@/lib/journey-data'
import { ui } from '@/lib/i18n'

const ICONS = [CalendarDays, MapPin, Mountain]
const NOTES = [ui.scale.daysNote, ui.scale.kmNote, ui.scale.phasesNote]

const STAT_IMAGES = [
  {
    src: '/images/journey-hero-holy-trio.jpg',
    tag: { hi: 'पावन पदयात्रा', en: 'Sacred Pilgrimage', sa: 'पावनपदयात्रा' },
  },
  {
    src: '/images/journey/scene-08-rameshwaram.jpg',
    tag: { hi: 'अयोध्या से रामसेतु', en: 'Ayodhya to Ram Setu', sa: 'अयोध्यायाः सेतुबन्धपर्यन्तम्' },
  },
  {
    src: '/images/journey/scene-09-ayodhya-return.jpg',
    tag: { hi: 'त्रिविध महाचरण', en: 'Three Grand Phases', sa: 'त्रिविधमहाचरणम्' },
  },
]

export function ScaleSection() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  return (
    <section id="scale" className="relative border-y border-primary/30 bg-[#060a08] py-20 lg:py-28 overflow-hidden">
      {/* Background Sacred Mandala Watermark & Sunburst */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(234,179,8,0.1)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-black/60 px-4 py-1.5 text-xs text-primary backdrop-blur-md mb-3 shadow-[0_0_20px_rgba(234,179,8,0.25)]">
            <Sparkles className="size-3.5 animate-pulse text-primary" />
            <span className={deva}>{t(ui.scale.heading)}</span>
          </div>
          <h2 className={`text-3xl font-extrabold sm:text-4xl lg:text-5xl text-foreground ${titleFont}`}>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500 drop-shadow-[0_2px_14px_rgba(234,179,8,0.4)]">
              {lang === 'en'
                ? 'Scale of the Historical Expedition'
                : 'ऐतिहासिक अनुसंधान एवं यात्रा का विशाल विस्तार'}
            </span>
          </h2>
          <p className={`mt-3 max-w-2xl mx-auto text-xs sm:text-sm text-amber-100/75 ${deva}`}>
            {lang === 'en'
              ? '48 continuous days retracing the 10,000+ km route walked by Maryada Purushottam Shri Ram'
              : 'मर्यादा पुरुषोत्तम प्रभु श्री राम के पदचिह्नों पर 48 दिनों में 10,000+ किमी की ऐतिहासिक शोध यात्रा'}
          </p>
        </Reveal>

        <Stagger className="grid gap-8 md:grid-cols-3" stagger={0.15}>
          {homeStats.map((stat, i) => {
            const Icon = ICONS[i]
            const imgData = STAT_IMAGES[i]
            return (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="group relative flex flex-col items-center text-center overflow-hidden rounded-3xl border-2 border-primary/40 bg-card/90 p-7 sm:p-9 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:border-primary/80 hover:shadow-[0_20px_50px_rgba(234,179,8,0.25)]"
                >
                  {/* AUTHENTIC DEVOTIONAL BACKGROUND ARTWORK */}
                  <div className="absolute inset-0 size-full pointer-events-none overflow-hidden">
                    <Image
                      src={imgData.src}
                      alt={t(stat.label)}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center brightness-[0.38] contrast-[1.1] saturate-[1.2] transition-transform duration-700 group-hover:scale-110 group-hover:brightness-[0.46]"
                    />
                    {/* Deep Gold Scrim & Contrast Gradients */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060a08] via-[#060a08]/85 to-[#060a08]/60" />
                    <div className="absolute inset-0 bg-radial-vignette opacity-80" />
                  </div>

                  {/* Top Glowing Amber Accent Trim */}
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                  {/* Top Tag Pill */}
                  <div className="relative z-10 mb-5 inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-black/60 px-3 py-1 text-[11px] font-semibold text-amber-200 backdrop-blur-md">
                    <Compass className="size-3 text-amber-400 animate-spin [animation-duration:12s]" />
                    <span className={deva}>{t(imgData.tag)}</span>
                  </div>

                  {/* Icon with Illuminated Halo */}
                  <div className="relative z-10 mb-5 flex size-14 items-center justify-center rounded-2xl border border-primary/60 bg-black/50 text-amber-300 shadow-[0_0_20px_rgba(234,179,8,0.35)] transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-black">
                    <Icon className="size-7" strokeWidth={1.75} />
                  </div>

                  {/* Radiant Numerical Value */}
                  <div className="relative z-10 mb-2">
                    <span className="font-serif text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-amber-500 drop-shadow-[0_2px_18px_rgba(234,179,8,0.5)]">
                      {stat.value}
                    </span>
                  </div>

                  {/* Primary Label */}
                  <p className={`relative z-10 text-base sm:text-lg font-bold uppercase tracking-wider text-amber-200 mb-2 ${deva}`}>
                    {t(stat.label)}
                  </p>

                  {/* Explanatory Note */}
                  <p className={`relative z-10 text-xs sm:text-sm leading-relaxed text-slate-200/90 font-medium ${deva}`}>
                    {t(NOTES[i])}
                  </p>

                  {/* Bottom Subtle Corner Glow */}
                  <div className="pointer-events-none absolute -bottom-10 size-28 rounded-full bg-primary/20 blur-2xl group-hover:bg-primary/40 transition-all" />
                </motion.div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}

