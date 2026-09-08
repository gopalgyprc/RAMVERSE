'use client'

import { useCallback, useState } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Compass, Sparkles, ArrowDown } from 'lucide-react'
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
  scrollButton: T('यात्रा आरंभ करें ↓', 'Enter the Forest ↓', 'यात्रां प्रारभताम् ↓'),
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

  // 3D Parallax Mouse Tracking
  const rawMouseX = useMotionValue(0)
  const rawMouseY = useMotionValue(0)

  const springConfig = { damping: 35, stiffness: 75, mass: 0.6 }
  const mouseX = useSpring(rawMouseX, springConfig)
  const mouseY = useSpring(rawMouseY, springConfig)

  const bgRotateX = useTransform(mouseY, [-1, 1], [3, -3])
  const bgRotateY = useTransform(mouseX, [-1, 1], [-4, 4])
  const bgTranslateX = useTransform(mouseX, [-1, 1], [-25, 25])
  const bgTranslateY = useTransform(mouseY, [-1, 1], [-15, 15])

  const midTranslateX = useTransform(mouseX, [-1, 1], [15, -15])
  const midTranslateY = useTransform(mouseY, [-1, 1], [10, -10])

  const fgTranslateX = useTransform(mouseX, [-1, 1], [30, -30])
  const fgTranslateY = useTransform(mouseY, [-1, 1], [20, -20])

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
      className="relative min-h-[100svh] w-full overflow-hidden bg-background select-none flex items-center justify-center"
      style={{ perspective: 1200 }}
    >
      {/* LAYER 1: 3D DEEP FOREST PARALLAX BACKGROUND */}
      <motion.div
        style={{
          x: bgTranslateX,
          y: bgTranslateY,
          rotateX: bgRotateX,
          rotateY: bgRotateY,
          transformStyle: 'preserve-3d',
        }}
        className="absolute -inset-12 will-change-transform pointer-events-none"
      >
        <Image
          src="/images/misty-forest.png"
          alt="Ancient misty forest canopy with sunbeams filtering through dense trees"
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover object-center animate-ken-burns opacity-75"
        />

        {/* Radiant Sunbeams / Godrays Layer */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_20%,rgba(245,190,80,0.32)_0%,rgba(234,140,40,0.12)_50%,transparent_80%)] mix-blend-screen" />

        {/* Atmospheric Gradients & Forest Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-background/90" />
      </motion.div>

      {/* LAYER 2: AMBIENT FLOATING PARTICLES & DUST */}
      <ForestParticles atmosphere="morning" intensity={40} />

      {/* LAYER 3: 3D MIDDLEGROUND — ANCIENT TRAIL & SILHOUETTES */}
      <motion.div
        style={{
          x: midTranslateX,
          y: midTranslateY,
          transformStyle: 'preserve-3d',
        }}
        className="pointer-events-none absolute inset-0 z-10 flex items-end justify-center pb-28 opacity-80"
      >
        {/* Soft illuminated trail leading into deep forest */}
        <div className="relative w-full max-w-4xl h-48 bg-[radial-gradient(ellipse_50%_35%_at_50%_90%,rgba(234,179,8,0.22)_0%,transparent_70%)]" />
      </motion.div>

      {/* LAYER 4: FOREGROUND SACRED CONTENT & MANUSCRIPT PANEL */}
      <motion.div
        style={{
          x: fgTranslateX,
          y: fgTranslateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-4 sm:px-6 pt-24 pb-12 sm:pt-28 sm:pb-14 md:py-20 lg:py-24 text-center"
      >
        {/* Sacred Kicker Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-primary/50 bg-background/80 px-3.5 sm:px-4 py-1 sm:py-1.5 shadow-[0_0_20px_rgba(234,179,8,0.25)] backdrop-blur-md"
        >
          <Sparkles className="size-3 sm:size-3.5 text-primary animate-pulse" />
          <span className={`text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-primary ${deva}`}>
            {t(HERO_DATA.kicker)}
          </span>
        </motion.div>

        {/* Main Title Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="relative px-2 overflow-visible"
        >
          <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black ${lang === 'en' ? 'tracking-tight' : 'tracking-normal'} ${titleFont} overflow-visible`}>
            <span className="inline-block pt-3 pb-2 sm:pt-4 sm:pb-3 px-2 leading-[1.2] sm:leading-[1.22] text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-400 to-amber-600 filter drop-shadow-[0_4px_24px_rgba(234,179,8,0.4)]">
              {lang === 'en' ? HERO_DATA.titleEn : lang === 'sa' ? HERO_DATA.titleSa : HERO_DATA.titleHi}
            </span>
          </h1>
        </motion.div>

        {/* Emotional Quote - Single Line Across All Screen Sizes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-4 sm:mt-6 w-full max-w-5xl px-2 flex justify-center"
        >
          <p
            className={`whitespace-nowrap overflow-hidden text-ellipsis sm:overflow-visible text-[clamp(11px,1.9vw,22px)] font-medium leading-normal text-foreground/95 ${deva} drop-shadow-md text-center`}
            title={t(HERO_DATA.quote)}
          >
            {t(HERO_DATA.quote)}
          </p>
        </motion.div>

        {/* Story Intro Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className={`mt-3 sm:mt-4 max-w-2xl px-2 text-xs sm:text-sm md:text-base leading-relaxed text-muted-foreground ${deva}`}
        >
          {t(HERO_DATA.subtext)}
        </motion.p>

        {/* Interactive Character Chips */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {HERO_CHARACTERS.map((char, i) => (
            <CharacterBadge key={i} character={char} />
          ))}
        </motion.div>

        {/* Animated Enter the Forest Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 sm:mt-10 md:mt-12"
        >
          <button
            type="button"
            onClick={scrollToFirstScene}
            className={`group relative inline-flex items-center gap-2.5 sm:gap-3 rounded-full bg-primary px-6 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-primary-foreground shadow-[0_0_30px_rgba(234,179,8,0.5)] transition-all hover:scale-105 hover:shadow-[0_0_45px_rgba(234,179,8,0.7)] ${deva}`}
          >
            <Compass className="size-4 animate-spin [animation-duration:8s]" />
            <span>{t(HERO_DATA.scrollButton)}</span>
            <ArrowDown className="size-4 animate-bounce" />
          </button>
        </motion.div>
      </motion.div>
    </section>
  )
}
