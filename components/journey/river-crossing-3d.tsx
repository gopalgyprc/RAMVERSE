'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Waves, Sparkles, Compass, Heart } from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

const CROSSING_DATA = {
  kicker: T('पावन गंगा पार • केवट प्रसंग', 'Sacred Ganga Crossing • Kewat Episode', 'पावनगङ्गातारणम् • निषादराजसंवादः'),
  shloka: 'माङ्गी नाव न केवटु आना। कहइ तुम्हार मरमु मैं जाना॥',
  desc: T(
    'भगवान श्री राम और माता सीता पावन नौका में विराजमान हैं, निषादराज केवट भक्तिभाव से पतवार चला रहे हैं तथा वीर लक्ष्मण सजग होकर रक्षा में तत्पर हैं।',
    'Lord Shri Ram and Mata Sita sit serenely in the wooden ferry boat, Kewat rows the oars in deep devotion, while Lakshman stands vigilant guarding the divine couple.',
    'श्रीराम-सीता नौकायां विराजते, केवटः भक्त्या नौकां चालयति, लक्ष्मणः च धनुर्धरः सन्नद्धः अस्ति।',
  ),
}

export function RiverCrossing3D() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'

  const containerRef = useRef<HTMLDivElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  // 3D Parallax & Depth transforms
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12])
  const bgY = useTransform(scrollYProgress, [0, 1], ['-3%', '3%'])
  const sunGlow = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 0.9, 0.4])
  const mistX = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

  return (
    <div
      ref={containerRef}
      className="group relative my-8 h-80 sm:h-[420px] md:h-[480px] w-full overflow-hidden rounded-3xl border border-amber-500/40 bg-[#061524] shadow-2xl shadow-black/80"
      style={{ perspective: 1200 }}
    >
      {/* 1. PHOTOREALISTIC RAM SITA LAKSHMAN & KEWAT BOAT CROSSING ARTWORK */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 size-full will-change-transform"
      >
        <Image
          src="/images/ram-sita-laxman-boat-crossing.jpg"
          alt="Lord Shri Ram and Mata Sita sitting in the boat with Lakshman and Kewat crossing the sacred river Ganga at Shringverpur"
          fill
          sizes="(max-width: 1024px) 100vw, 85vw"
          priority
          className="object-cover object-[center_45%] brightness-[0.92] contrast-[1.04] saturate-[1.08] transition-transform duration-700 group-hover:scale-105"
        />

        {/* Soft Vignette Borders */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#040e18]/90 via-transparent to-[#040e18]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040e18]/60 via-transparent to-[#040e18]/60" />
      </motion.div>

      {/* 2. VOLUMETRIC MORNING SUNRAY GLOW OVER WATER */}
      <motion.div
        style={{ opacity: sunGlow }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_60%_25%,rgba(251,191,36,0.25)_0%,rgba(245,158,11,0.08)_50%,transparent_75%)] mix-blend-screen pointer-events-none"
      />

      {/* 3. DRIFTING SACRED GANGA WATER MIST & FOG */}
      <motion.div
        style={{ x: mistX }}
        className="absolute inset-x-[-10%] bottom-8 h-28 bg-gradient-to-t from-cyan-900/30 via-amber-100/10 to-transparent blur-2xl pointer-events-none"
      />

      {/* 4. FLOATING WATER SURFACE RIPPLE LIGHT SHIMMER */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-[radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.18)_0%,rgba(234,179,8,0.08)_40%,transparent_80%)] pointer-events-none" />

      {/* 5. TOP SACRED SCENE BADGE */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 flex flex-col gap-1.5 pointer-events-none">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-black/60 px-3.5 py-1.5 backdrop-blur-md shadow-lg">
          <Sparkles className="size-3.5 text-amber-400 animate-pulse" />
          <span className={`text-[11px] sm:text-xs font-semibold tracking-wide text-amber-200 ${deva}`}>
            {t(CROSSING_DATA.kicker)}
          </span>
        </div>
      </div>

      {/* 6. TOP RIGHT CHANT BADGE */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 hidden sm:flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-black/55 px-3.5 py-1 backdrop-blur-md">
        <Heart className="size-3 text-rose-400" />
        <span className="text-[11px] font-deva text-amber-100 font-medium">
          {CROSSING_DATA.shloka}
        </span>
      </div>

      {/* 7. BOTTOM EXPLANATORY GLASS CARD */}
      <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 z-20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/60 p-3 sm:p-4 backdrop-blur-md shadow-xl">
          <div className="flex items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300">
              <Waves className="size-4 animate-pulse" />
            </div>
            <div>
              <p className={`text-xs sm:text-sm font-medium text-amber-100 leading-snug ${deva}`}>
                {t(CROSSING_DATA.desc)}
              </p>
              <p className="text-[10px] sm:text-[11px] font-mono text-cyan-300/80 mt-0.5">
                {lang === 'en'
                  ? 'Sacred Ganga Waters • Shringverpur Ghat • 14-Year Exile Odyssey'
                  : 'पवित्र गंगा प्रवाह • शृंगवेरपुर तट • राम वनगमन महाप्रस्थान'}
              </p>
            </div>
          </div>

          <div className="hidden md:flex shrink-0 items-center gap-2 rounded-xl bg-amber-500/10 px-3 py-1.5 border border-amber-500/30 text-[11px] font-semibold text-amber-300">
            <Compass className="size-3.5 animate-spin [animation-duration:10s]" />
            <span>{lang === 'en' ? 'Living Tirtha' : 'पावन तीर्थ'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

