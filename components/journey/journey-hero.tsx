'use client'

import { useCallback, useState } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Compass, Sparkles, ArrowDown, Shield, Sun } from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'
import { ForestParticles } from './forest-particles'
import { CharacterBadge } from './character-badge'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

const HERO_DATA = {
  kicker: T('पावन वन गमन • महाप्रस्थान', 'Sacred Vanvas • The Great Odyssey', 'पावनवनगमनम् • महाप्रस्थानम्'),
  titleHi: 'श्रीराम वन गमन',
  titleEn: 'The Journey Begins',
  titleSa: 'श्रीरामस्य पावनवनगमनम्',
  quote: T(
    '“एक ऐसी यात्रा जहाँ प्रत्येक कदम धर्म, त्याग और मर्यादा की कहानी कहता है।”',
    '“A sacred journey where every step speaks of righteousness, sacrifice, and supreme nobility.”',
    '“धर्मस्य त्यागस्य मर्यादायाः च शाश्वतकथा प्रत्येकपदे अस्ति।”',
  ),
  subtext: T(
    'अयोध्या के राजसुख को त्यागकर, पिता के सत्य की रक्षा हेतु चौदह वर्षों के लिए घने जंगलों, दुर्गम पर्वतों और पावन नदियों के पथ पर मर्यादा पुरुषोत्तम श्री राम, माता सीता और लक्ष्मण का पदचाप।',
    'Renouncing royal comforts to uphold truth, Shri Ram, Mata Sita, and Lakshman stepped into fourteen years of dense wilderness, sacred rivers, and timeless trials.',
    'राजसुखं परित्यज्य पितुः सत्यरक्षणाय चतुर्दश वर्षाणि यावत् वनेषु पर्वतेषु च श्रीराम-सीता-लक्ष्मणानां विचरणम्।',
  ),
  scrollButton: T('यात्रा आरंभ करें ↓', 'Begin the Journey ↓', 'यात्रां प्रारभताम् ↓'),
}

const HERO_CHARACTERS = [
  {
    name: T('श्री राम', 'Shri Ram', 'श्रीरामः'),
    epithet: T('मर्यादा पुरुषोत्तम', 'Embodiment of Dharma', 'मर्यादापुरुषोत्तमः'),
    description: T(
      'पितृ-आज्ञा शिरोधार्य कर चौदह वर्ष के लिए वन गमन करने वाले सूर्यकुल तिलक।',
      'The Solar Prince who willingly embraced exile to uphold his father’s sacred truth.',
      'पितुराज्ञापालकः मर्यादापुरुषोत्तमः श्रीरामः।',
    ),
  },
  {
    name: T('माता सीता', 'Mata Sita', 'माता सीता'),
    epithet: T('त्याग व शक्ति की प्रतिमूर्ति', 'Pinnacle of Grace & Devotion', 'त्यागशक्तिस्वरूपा'),
    description: T(
      'राजमहलों के वैभव को तजकर प्रभु राम की अर्धांगिनी बन वन-कंटकों को सहज अपनाने वाली जनकनन्दिनी।',
      'The peerless princess of Mithila who chose the thorn-strewn forest to walk beside her beloved.',
      'सर्वसुखं त्यक्त्वा श्रीरामेण सह वनं गता जनकनन्दिनी।',
    ),
  },
  {
    name: T('लक्ष्मण', 'Lakshman', 'लक्ष्मणः'),
    epithet: T('सेवा व समर्पण का प्रतीक', 'Embodiment of Selfless Service', 'सेवासमर्पणमूर्तिः'),
    description: T(
      'भ्रातृ-प्रेम में समस्त ऐश्वर्य त्यागकर चौदह वर्ष निद्रा-त्यागी बन सेवा करने वाले सुमित्रानंदन।',
      'The devoted brother who renounced sleep and empire to guard the holy couple day and night.',
      'भ्रातृसेवातत्परः सर्वत्यागी सुमित्रानन्दनः।',
    ),
  },
]

export function JourneyHero() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  // Spring-Damped 3D Mouse Parallax Tracking
  const rawMouseX = useMotionValue(0)
  const rawMouseY = useMotionValue(0)

  const springConfig = { damping: 30, stiffness: 70, mass: 0.5 }
  const mouseX = useSpring(rawMouseX, springConfig)
  const mouseY = useSpring(rawMouseY, springConfig)

  // Layer 1: Extreme Foreground Parallax (High intensity)
  const fgLeavesX = useTransform(mouseX, [-1, 1], [-48, 48])
  const fgLeavesY = useTransform(mouseY, [-1, 1], [-32, 32])

  // Layer 2 & 3: Characters & Midground
  const trioX = useTransform(mouseX, [-1, 1], [-24, 24])
  const trioY = useTransform(mouseY, [-1, 1], [-16, 16])
  const trioRotateY = useTransform(mouseX, [-1, 1], [-4, 4])

  // Layer 4: Deep Forest Background
  const bgTranslateX = useTransform(mouseX, [-1, 1], [18, -18])
  const bgTranslateY = useTransform(mouseY, [-1, 1], [12, -12])
  const bgRotateX = useTransform(mouseY, [-1, 1], [2.5, -2.5])
  const bgRotateY = useTransform(mouseX, [-1, 1], [-3, 3])

  // Layer 5 & 6: Celestial Godrays & Sky
  const skyTranslateX = useTransform(mouseX, [-1, 1], [6, -6])
  const skyTranslateY = useTransform(mouseY, [-1, 1], [4, -4])

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      rawMouseX.set(nx)
      rawMouseY.set(ny)
    },
    [rawMouseX, rawMouseY],
  )

  const handleMouseLeave = useCallback(() => {
    rawMouseX.set(0)
    rawMouseY.set(0)
  }, [rawMouseX, rawMouseY])

  const scrollToFirstScene = () => {
    const el = document.getElementById('scene-01')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="journey-hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#060a08] select-none flex items-center justify-center"
      style={{ perspective: 1400 }}
    >
      {/* ========================================================================= */}
      {/* LAYER 6 & 5: CELESTIAL SKY, GODRAYS & REALISTIC HOLY TRIO HERO BACKDROP */}
      {/* ========================================================================= */}
      <motion.div
        style={{
          x: skyTranslateX,
          y: skyTranslateY,
          transformStyle: 'preserve-3d',
        }}
        className="absolute -inset-6 pointer-events-none will-change-transform z-0"
      >
        {/* Realistic Generated Ram Sita Lakshman Vanvas Artwork */}
        <Image
          src="/images/journey-hero-holy-trio.jpg"
          alt="Lord Shri Ram, Mata Sita and Lakshman walking along the sacred forest trail during Vanvas"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_28%] brightness-[0.85] contrast-[1.05] saturate-[1.08] scale-105"
        />

        {/* Volumetric Radiant Sunbeams & Godrays in Upper Canopy */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_12%,rgba(251,191,36,0.2)_0%,rgba(217,119,6,0.05)_50%,transparent_80%)] mix-blend-screen" />

        {/* Soft Vignettes: seamless blending at top navbar and bottom fold without hiding faces */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#060a08]/90 via-[#060a08]/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#060a08] via-[#060a08]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060a08]/40 via-transparent to-[#060a08]/40" />
      </motion.div>

      {/* ========================================================================= */}
      {/* LAYER 4: 3D ILLUMINATED ANCIENT TRAIL & DIVINE GOLDEN AURA */}
      {/* ========================================================================= */}
      <motion.div
        style={{
          x: bgTranslateX,
          y: bgTranslateY,
          rotateX: bgRotateX,
          rotateY: bgRotateY,
          transformStyle: 'preserve-3d',
        }}
        className="absolute inset-0 pointer-events-none will-change-transform z-10 flex items-center justify-center"
      >
        {/* Soft Divine Golden Mandala Aura behind Holy Trio */}
        <div className="relative size-[380px] sm:size-[500px] rounded-full bg-[radial-gradient(circle,rgba(234,179,8,0.12)_0%,rgba(234,179,8,0.02)_50%,transparent_70%)] blur-2xl animate-pulse" />
      </motion.div>

      {/* ========================================================================= */}
      {/* LAYER 2: LIVING FOREST PARTICLES (GOLDEN DUST, LEAVES, FIREFLIES) */}
      {/* ========================================================================= */}
      <ForestParticles atmosphere="morning" intensity={28} />

      {/* ========================================================================= */}
      {/* LAYER 1: EXTREME FOREGROUND CANOPY VINES & BRANCHES (HIGH PARALLAX) */}
      {/* ========================================================================= */}
      <motion.div
        style={{
          x: fgLeavesX,
          y: fgLeavesY,
          transformStyle: 'preserve-3d',
        }}
        className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
      >
        {/* Subtle Top Branch Silhouettes Framing the Canopy */}
        <div className="absolute -top-12 -left-12 w-48 sm:w-80 h-48 bg-[radial-gradient(ellipse_at_top_left,rgba(5,15,8,0.85)_0%,rgba(5,15,8,0.4)_50%,transparent_80%)] blur-[1px]" />
        <div className="absolute -top-8 -right-12 w-48 sm:w-80 h-48 bg-[radial-gradient(ellipse_at_top_right,rgba(5,15,8,0.85)_0%,rgba(5,15,8,0.4)_50%,transparent_80%)] blur-[1px]" />
      </motion.div>

      {/* ========================================================================= */}
      {/* HERO CONTENT: BALANCED LAYOUT LEAVING FACES FULLY VISIBLE & PROMINENT */}
      {/* ========================================================================= */}
      <div className="relative z-40 mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-between px-4 sm:px-6 pt-20 pb-8 sm:pt-24 sm:pb-10 text-center pointer-events-none">
        {/* TOP SECTION: Kicker + Compact Title + Emotional Quote (In Sunlit Canopy) */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center pointer-events-auto"
        >
          {/* Sacred Kicker Badge */}
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/50 bg-black/65 px-3.5 py-1 shadow-[0_0_20px_rgba(234,179,8,0.25)] backdrop-blur-md">
            <Sparkles className="size-3 text-primary animate-pulse" />
            <span className={`text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-primary ${deva}`}>
              {t(HERO_DATA.kicker)}
            </span>
          </div>

          {/* Main Title - Compact & Elegant in upper canopy */}
          <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black ${lang === 'en' ? 'tracking-tight' : 'tracking-normal'} ${titleFont} overflow-visible`}>
            <span className="inline-block pt-1 pb-1 sm:pt-2 sm:pb-1 px-2 leading-tight text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-amber-500 filter drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              {lang === 'en' ? HERO_DATA.titleEn : lang === 'sa' ? HERO_DATA.titleSa : HERO_DATA.titleHi}
            </span>
          </h1>

          {/* Emotional Quote Pill */}
          <div className="mt-2 max-w-3xl px-4 py-1 sm:py-1.5 rounded-full bg-black/55 border border-primary/30 backdrop-blur-md shadow-lg">
            <p className={`text-[11px] sm:text-xs md:text-sm font-medium leading-relaxed text-amber-100/95 ${deva} drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] text-center`}>
              {t(HERO_DATA.quote)}
            </p>
          </div>
        </motion.div>

        {/* MIDDLE OPEN WINDOW: 100% UNOBSTRUCTED VIEW OF RAM, SITA & LAKSHMAN FACES */}
        <div className="flex-1 min-h-[140px] sm:min-h-[220px] md:min-h-[280px] flex items-center justify-center pointer-events-none" />

        {/* BOTTOM SECTION: Subtext + Character Chips + Start Journey CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-3 sm:gap-4 pointer-events-auto"
        >
          {/* Story Intro Subtext */}
          <p className={`max-w-2xl px-4 py-2 text-[11px] sm:text-xs md:text-sm leading-relaxed text-slate-200/90 rounded-2xl bg-black/50 border border-white/10 backdrop-blur-md drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] ${deva}`}>
            {t(HERO_DATA.subtext)}
          </p>

          {/* Interactive Character Chips (Shri Ram, Mata Sita, Lakshman) */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {HERO_CHARACTERS.map((char, i) => (
              <CharacterBadge key={i} character={char} />
            ))}
          </div>

          {/* "यात्रा आरंभ करें ↓" Cinematic Action Button */}
          <div className="pt-1">
            <button
              type="button"
              onClick={scrollToFirstScene}
              className={`group relative inline-flex items-center gap-2.5 sm:gap-3 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 px-7 sm:px-9 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-black shadow-[0_0_30px_rgba(234,179,8,0.5)] transition-all hover:scale-105 hover:shadow-[0_0_45px_rgba(234,179,8,0.7)] ${deva}`}
            >
              <Compass className="size-4 animate-spin [animation-duration:8s]" />
              <span>{t(HERO_DATA.scrollButton)}</span>
              <ArrowDown className="size-4 animate-bounce" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
