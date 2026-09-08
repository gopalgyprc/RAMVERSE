'use client'

import { useState, useRef, MouseEvent } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Expand, Sparkles, Compass } from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'
import type { StoryStep } from '@/lib/story-data'

interface StorySceneCanvasProps {
  step: StoryStep
  phaseBadge?: { hi: string; en: string; sa: string }
  onOpenFullscreen: () => void
}

export function StorySceneCanvas({ step, phaseBadge, onOpenFullscreen }: StorySceneCanvasProps) {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'

  const cardRef = useRef<HTMLDivElement | null>(null)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = ((y - centerY) / centerY) * -7 // max 7 deg tilt
    const rotateY = ((x - centerX) / centerX) * 7

    const glareX = (x / rect.width) * 100
    const glareY = (y / rect.height) * 100

    setTilt({ rotateX, rotateY, glareX, glareY })
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 })
  }

  return (
    <div className="relative group perspective-[1200px]">
      {/* Revolving Sacred Vedic Mandala Halo behind artwork */}
      <div className="absolute -inset-6 -z-10 flex items-center justify-center opacity-40 group-hover:opacity-75 transition-opacity duration-700 pointer-events-none">
        <div className="size-full rounded-full border border-primary/20 animate-[spin_60s_linear_infinite]" />
        <div className="absolute size-4/5 rounded-full border border-dashed border-primary/30 animate-[spin_40s_linear_infinite_reverse]" />
        <div className="absolute size-3/5 rounded-full bg-gradient-to-tr from-amber-500/10 via-primary/10 to-yellow-300/10 blur-2xl" />
      </div>

      {/* 3D Tilted Card Canvas */}
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-2 border-primary/40 bg-black shadow-[0_15px_45px_rgba(0,0,0,0.6)]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Main Sacred Artwork */}
        <Image
          src={step.image}
          alt={t(step.title)}
          fill
          priority
          className="object-cover transition-transform duration-[2.2s] ease-out group-hover:scale-108 brightness-[0.88] group-hover:brightness-100"
        />

        {/* Dynamic Interactive Glare Sheen */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100 mix-blend-overlay"
          style={{
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 65%)`,
          }}
        />

        {/* Ambient Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />

        {/* Top Badges (Kaand & Step Number) */}
        <div className="absolute left-4 top-4 right-4 flex items-center justify-between z-10">
          {phaseBadge && (
            <span className={`inline-flex items-center gap-1.5 rounded-full border border-primary/60 bg-black/75 px-3 py-1 text-[11px] font-bold text-amber-300 backdrop-blur-md shadow-lg ${deva}`}>
              <Compass className="size-3 text-primary animate-spin" style={{ animationDuration: '10s' }} />
              <span>{lang === 'en' ? phaseBadge.en : lang === 'sa' ? phaseBadge.sa : phaseBadge.hi}</span>
            </span>
          )}

          <span className="flex size-8 items-center justify-center rounded-xl border border-primary/50 bg-black/70 font-mono text-xs font-black text-primary backdrop-blur shadow-md">
            {step.stepNumber}
          </span>
        </div>

        {/* Bottom Bar: Location & Fullscreen Launcher */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2 rounded-2xl border border-primary/40 bg-black/75 px-3.5 py-1.5 backdrop-blur-md shadow-lg">
            <span className="relative flex size-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full size-2.5 bg-primary" />
            </span>
            <span className={`text-xs font-bold text-foreground truncate max-w-[180px] sm:max-w-[220px] ${deva}`}>
              {t(step.location).split(',')[0]}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenFullscreen}
            title={lang === 'en' ? 'Fullscreen Cinematic View' : 'सिनेमैटिक पूर्ण दृश्य'}
            className="flex size-10 items-center justify-center rounded-2xl border border-primary/60 bg-primary/20 text-primary backdrop-blur-md transition-all hover:scale-110 hover:bg-primary hover:text-primary-foreground shadow-lg active:scale-95"
          >
            <Expand className="size-4" />
          </button>
        </div>
      </motion.div>

      {/* Key Themes Chips with Glowing Micro-animations */}
      <div className="mt-4 flex flex-wrap gap-2">
        {step.keyThemes.map((theme, i) => (
          <span
            key={i}
            className={`group/chip relative flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-all duration-300 hover:border-primary hover:bg-primary/20 hover:scale-105 shadow-sm ${deva}`}
          >
            <Sparkles className="size-3 text-primary group-hover/chip:rotate-12 transition-transform" />
            <span>{t(theme)}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
