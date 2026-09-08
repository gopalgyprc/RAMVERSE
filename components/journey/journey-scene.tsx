'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MapPin, Sparkles, BookOpen, Quote, ChevronDown, Compass } from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'
import { ForestParticles, type EnvironmentAtmosphere } from './forest-particles'
import { CharacterBadge, type CharacterInfo } from './character-badge'

export interface JourneySceneData {
  id: string
  num: string
  sanskritHeader: LangText
  title: LangText
  subtitle: LangText
  location: LangText
  atmosphere: EnvironmentAtmosphere
  image: string
  shloka: {
    text: LangText
    source: LangText
  }
  characters: CharacterInfo[]
  summary: LangText
  details: LangText[]
  highlights: LangText[]
}

export function JourneyScene({
  scene,
  index,
  totalScenes,
}: {
  scene: JourneySceneData
  index: number
  totalScenes: number
}) {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  const containerRef = useRef<HTMLDivElement | null>(null)
  const [isExpanded, setIsExpanded] = useState(false)

  // Scroll parallax effects for layers
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.02, 1.1])
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -40])
  const cardOpacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.6, 1, 1, 0.6])

  // Atmosphere tint styles
  const getAtmosphereGradient = (atm: EnvironmentAtmosphere) => {
    switch (atm) {
      case 'dawn':
        return 'from-amber-950/70 via-background/80 to-background'
      case 'morning':
        return 'from-background/90 via-background/70 to-background'
      case 'deep-forest':
        return 'from-emerald-950/80 via-background/85 to-background'
      case 'sunset':
        return 'from-orange-950/85 via-background/80 to-background'
      case 'night':
        return 'from-indigo-950/90 via-slate-950/85 to-background'
      case 'divine-dawn':
        return 'from-amber-900/80 via-background/75 to-background'
      default:
        return 'from-background/80 via-background/70 to-background'
    }
  }

  return (
    <section
      id={scene.id}
      ref={containerRef}
      className="relative min-h-[110vh] w-full overflow-hidden border-b border-border/30 bg-background py-24 lg:py-32 flex flex-col justify-center"
      style={{ perspective: 1200 }}
    >
      {/* LAYER 1: CINEMATIC PARALLAX BACKDROP IMAGE */}
      <motion.div
        style={{
          scale: imgScale,
          y: imgY,
        }}
        className="absolute inset-0 size-full pointer-events-none will-change-transform"
      >
        <Image
          src={scene.image}
          alt={t(scene.title)}
          fill
          sizes="100vw"
          className="object-cover object-center brightness-[0.45] saturate-[1.15]"
        />

        {/* Dynamic Atmosphere Color Tone Layer */}
        <div className={`absolute inset-0 bg-gradient-to-b ${getAtmosphereGradient(scene.atmosphere)}`} />
        <div className="absolute inset-0 bg-radial-vignette opacity-80" />
      </motion.div>

      {/* LAYER 2: ATMOSPHERIC PARTICLES (LEAVES / STARDUST / EMBERS / FIREFLIES) */}
      <ForestParticles atmosphere={scene.atmosphere} intensity={28} />

      {/* LAYER 3: FOREGROUND CINEMATIC STORY MANUSCRIPT & SCENE CARD */}
      <motion.div
        style={{
          y: textY,
          opacity: cardOpacity,
        }}
        className="relative z-20 mx-auto max-w-5xl px-5 lg:px-8"
      >
        {/* Sanskrit Realm Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="flex size-8 items-center justify-center rounded-full border border-primary/50 bg-primary/20 font-mono text-xs font-bold text-primary shadow-[0_0_12px_rgba(234,179,8,0.3)]">
            {scene.num}
          </span>
          <p className="font-deva text-xs tracking-widest uppercase text-primary/90 font-semibold">
            {t(scene.sanskritHeader)}
          </p>
          <span className="text-muted-foreground/40">•</span>
          <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-mono">
            {scene.num} of {String(totalScenes).padStart(2, '0')}
          </span>
        </div>

        {/* Location & Scene Title */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-primary text-sm font-medium mb-2">
            <MapPin className="size-4 animate-bounce [animation-duration:3s]" />
            <span className={deva}>{t(scene.location)}</span>
          </div>

          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground ${titleFont}`}>
            {t(scene.title)}
          </h2>

          <p className={`mt-3 max-w-3xl text-base sm:text-lg text-foreground/80 ${deva}`}>
            {t(scene.subtitle)}
          </p>
        </div>

        {/* FLOATING ANCIENT MANUSCRIPT GLASS PANEL */}
        <div className="relative overflow-hidden rounded-2xl border border-primary/40 bg-card/75 p-6 sm:p-8 backdrop-blur-xl shadow-2xl shadow-black/60">
          {/* Subtle Golden Filigree Accent Corner */}
          <div className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full bg-primary/10 blur-xl" />
          <div className="pointer-events-none absolute -left-6 -bottom-6 size-24 rounded-full bg-primary/10 blur-xl" />

          {/* Sacred Shloka / Dialogue Banner */}
          <div className="relative mb-6 rounded-xl border border-primary/30 bg-primary/10 p-4 sm:p-5">
            <Quote className="size-5 text-primary mb-2 opacity-80" />
            <p className="font-deva text-base sm:text-lg font-semibold leading-relaxed text-primary">
              {t(scene.shloka.text)}
            </p>
            <p className="mt-2 text-right text-xs text-muted-foreground font-deva">
              — {t(scene.shloka.source)}
            </p>
          </div>

          {/* Interactive Character Chips */}
          <div className="mb-6">
            <p className={`text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 ${deva}`}>
              {lang === 'en' ? 'Characters Present' : 'प्रमुख चरित्र'}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {scene.characters.map((char, ci) => (
                <CharacterBadge key={ci} character={char} />
              ))}
            </div>
          </div>

          {/* Story Narrative Text */}
          <div className="space-y-3.5 border-t border-border/40 pt-5">
            <p className={`text-sm sm:text-base leading-relaxed text-foreground/90 font-normal ${deva}`}>
              {t(scene.summary)}
            </p>

            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-3 pt-2"
              >
                {scene.details.map((par, pi) => (
                  <p key={pi} className={`text-sm leading-relaxed text-muted-foreground ${deva}`}>
                    {t(par)}
                  </p>
                ))}
              </motion.div>
            )}
          </div>

          {/* Key Dharmic Highlights & Expand Toggle */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/40 pt-4">
            <div className="flex flex-wrap gap-2">
              {scene.highlights.map((h, hi) => (
                <span
                  key={hi}
                  className={`rounded-full border border-primary/30 bg-background/60 px-3 py-1 text-[11px] font-medium text-primary ${deva}`}
                >
                  ✦ {t(h)}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsExpanded((v) => !v)}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-amber-300 ${deva}`}
            >
              <span>{isExpanded ? (lang === 'en' ? 'Show Less' : 'संक्षिप्त करें') : (lang === 'en' ? 'Read Full Event' : 'विस्तार से पढ़ें')}</span>
              <ChevronDown className={`size-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {/* ORGANIC PATH TRAIL CONNECTOR TO NEXT SCENE */}
        {index < totalScenes - 1 && (
          <div className="mt-12 flex flex-col items-center justify-center pointer-events-none" aria-hidden>
            <div className="h-14 w-px bg-gradient-to-b from-primary/80 via-primary/30 to-transparent" />
            <div className="my-1 flex size-6 items-center justify-center rounded-full border border-primary/40 bg-background/80 text-primary shadow-[0_0_10px_rgba(234,179,8,0.4)]">
              <Compass className="size-3 animate-spin [animation-duration:12s]" />
            </div>
            <div className="h-14 w-px bg-gradient-to-b from-transparent via-primary/30 to-primary/80" />
          </div>
        )}
      </motion.div>
    </section>
  )
}
