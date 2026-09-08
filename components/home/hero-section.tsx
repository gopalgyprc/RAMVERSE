'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { Play, Volume2, VolumeX, X, Sparkles } from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'
import { HeroParticles3D } from '@/components/home/hero-particles-3d'
import { HeroSacredRings } from '@/components/home/hero-sacred-rings'
import { ui } from '@/lib/i18n'

const EASE = [0.22, 1, 0.36, 1] as const

const SIDE_NAV: { n: string; label: LangText }[] = [
  { n: '01', label: { hi: 'यात्रा', en: 'The Journey', sa: 'यात्रा' } },
  { n: '02', label: { hi: 'चरण', en: 'Phases', sa: 'चरणानि' } },
  { n: '03', label: { hi: 'मार्ग', en: 'Route', sa: 'मार्गः' } },
  { n: '04', label: { hi: 'स्थान', en: 'Places', sa: 'स्थानानि' } },
  { n: '05', label: { hi: 'अनुभव', en: 'Experience', sa: 'अनुभवः' } },
]

export function HeroSection() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const audioCtxRef = useRef<AudioContext | null>(null)

  // 3D Mouse Parallax values
  const rawMouseX = useMotionValue(0)
  const rawMouseY = useMotionValue(0)

  const springConfig = { damping: 30, stiffness: 80, mass: 0.5 }
  const mouseX = useSpring(rawMouseX, springConfig)
  const mouseY = useSpring(rawMouseY, springConfig)

  // 3D Rotations & Translations
  const bgRotateX = useTransform(mouseY, [-1, 1], [4, -4])
  const bgRotateY = useTransform(mouseX, [-1, 1], [-6, 6])
  const bgTranslateX = useTransform(mouseX, [-1, 1], [-20, 20])
  const bgTranslateY = useTransform(mouseY, [-1, 1], [-15, 15])

  const contentTranslateX = useTransform(mouseX, [-1, 1], [14, -14])
  const contentTranslateY = useTransform(mouseY, [-1, 1], [10, -10])

  const sunGlowX = useTransform(mouseX, [-1, 1], [-30, 30])
  const sunGlowY = useTransform(mouseY, [-1, 1], [-20, 20])

  // Track raw values for canvas
  const [canvasMouse, setCanvasMouse] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      rawMouseX.set(nx)
      rawMouseY.set(ny)
      setCanvasMouse({ x: nx, y: ny })
    },
    [rawMouseX, rawMouseY],
  )

  const handleMouseLeave = useCallback(() => {
    rawMouseX.set(0)
    rawMouseY.set(0)
    setCanvasMouse({ x: 0, y: 0 })
  }, [rawMouseX, rawMouseY])

  // Play subtle meditative ambient harmonic drone on toggle
  const toggleAmbientAudio = () => {
    if (isMuted) {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx()
        }
        const ctx = audioCtxRef.current
        if (ctx.state === 'suspended') {
          ctx.resume()
        }

        // Create warm sacred harmonic tanpura drone chords
        const masterGain = ctx.createGain()
        masterGain.gain.setValueAtTime(0.01, ctx.currentTime)
        masterGain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 3)
        masterGain.connect(ctx.destination)

        const frequencies = [136.1, 204.15, 272.2, 408.3] // Om resonance / 136.1 Hz tuning
        frequencies.forEach((freq, idx) => {
          const osc = ctx.createOscillator()
          const oscGain = ctx.createGain()
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle'
          osc.frequency.setValueAtTime(freq, ctx.currentTime)
          oscGain.gain.setValueAtTime(0.3 / (idx + 1), ctx.currentTime)
          osc.connect(oscGain)
          oscGain.connect(masterGain)
          osc.start()
        })

        setIsMuted(false)
        setIsPlayingAudio(true)
      } catch {
        setIsMuted(!isMuted)
      }
    } else {
      if (audioCtxRef.current) {
        audioCtxRef.current.close()
        audioCtxRef.current = null
      }
      setIsMuted(true)
      setIsPlayingAudio(false)
    }
  }

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close()
        audioCtxRef.current = null
      }
    }
  }, [])

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] w-full overflow-hidden bg-background select-none"
      style={{ perspective: 1200 }}
    >
      {/* 3D BACKGROUND LAYER WITH PARALLAX & CONTINUOUS VIDEO LOOP */}
      <motion.div
        style={{
          x: bgTranslateX,
          y: bgTranslateY,
          rotateX: bgRotateX,
          rotateY: bgRotateY,
          transformStyle: 'preserve-3d',
        }}
        className="absolute -inset-10 will-change-transform overflow-hidden"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/hero-main.png"
          className="h-full w-full object-cover object-center scale-105"
        >
          <source src="/videos/hero-video.mp4" type="video/mp4" />
        </video>

        {/* 3D Radiant Sunbeams & Atmospheric Godrays */}
        <motion.div
          style={{ x: sunGlowX, y: sunGlowY }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_25%,rgba(245,190,80,0.22)_0%,rgba(234,140,40,0.08)_45%,transparent_75%)] mix-blend-screen"
        />

        {/* Atmospheric Gradients & Deep Vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/65 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        <div className="absolute inset-0 vignette" />
      </motion.div>

      {/* 3D GOLDEN EMBERS & SACRED STARDUST CANVAS */}
      <HeroParticles3D mouseX={canvasMouse.x} mouseY={canvasMouse.y} />

      {/* 3D SACRED GYROSCOPIC ASTROLABE RINGS */}
      <HeroSacredRings tiltX={canvasMouse.x} tiltY={canvasMouse.y} />

      {/* 3D FOREGROUND CONTENT LAYER */}
      <motion.div
        style={{
          x: contentTranslateX,
          y: contentTranslateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pt-24 pb-16 lg:px-8"
      >
        {/* Sacred Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-4 inline-flex items-center gap-2"
        >
          <span className="flex size-2 rounded-full bg-primary shadow-[0_0_8px_var(--gold)]" />
          <p className={`text-xs uppercase tracking-brand text-primary ${deva}`}>
            {t(ui.hero.kicker)}
          </p>
        </motion.div>

        {/* 3D Heading with Staggered Elevation */}
        <h1
          className={`max-w-3xl text-balance ${titleFont}`}
          style={{ transform: 'translateZ(30px)' }}
        >
          {[ui.hero.titleLine1, ui.hero.titleLine2, ui.hero.titleLine3].map(
            (line, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 35, rotateX: 20 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.14, ease: EASE }}
                className="block text-5xl font-semibold leading-[1.02] text-foreground sm:text-6xl lg:text-7xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]"
              >
                {t(line)}
              </motion.span>
            ),
          )}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
          className={`mt-6 max-w-xl text-lg text-foreground/90 ${deva} drop-shadow-md`}
          style={{ transform: 'translateZ(20px)' }}
        >
          {t(ui.hero.subtitle)}
        </motion.p>

        {/* Body Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
          className={`mt-4 max-w-md text-sm leading-relaxed text-muted-foreground ${deva}`}
          style={{ transform: 'translateZ(15px)' }}
        >
          {t(ui.hero.body)}
        </motion.p>

        {/* Interactive Action Controls */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.95, ease: EASE }}
          className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6"
          style={{ transform: 'translateZ(35px)' }}
        >
          {/* Primary Story Mode CTA */}
          <Link
            href="/story-experience"
            className={`group inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_rgba(234,179,8,0.4)] transition-all hover:scale-[1.04] hover:shadow-[0_0_32px_rgba(234,179,8,0.6)] ${deva}`}
          >
            <Sparkles className="size-4 animate-pulse text-primary-foreground" />
            <span>{t(ui.hero.exploreStory)}</span>
          </Link>

          {/* 3D Glow Play Button */}
          <button
            type="button"
            onClick={() => setIsVideoModalOpen(true)}
            className="group relative flex items-center gap-3.5 rounded-full border border-border/70 bg-card/60 px-4 py-2 text-left backdrop-blur-md transition-all hover:border-primary/70 hover:scale-[1.02]"
          >
            <span className="relative flex size-9 items-center justify-center rounded-full border border-primary/70 bg-primary/20 text-primary backdrop-blur-md transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
              <Play className="size-3.5 translate-x-0.5 fill-current" strokeWidth={0} />
            </span>
            <div className="flex flex-col">
              <span
                className={`text-xs font-medium text-foreground/90 transition-colors group-hover:text-primary ${deva}`}
              >
                {t(ui.hero.watch)}
              </span>
              <span className="text-[10px] text-muted-foreground">4K Trailer</span>
            </div>
          </button>

          {/* Ambient Audio Drone Toggle */}
          <button
            type="button"
            onClick={toggleAmbientAudio}
            title={isPlayingAudio ? 'Mute sacred ambient tone' : 'Play sacred ambient tone (136.1 Hz)'}
            className="flex items-center gap-2 rounded-full border border-border/70 bg-background/50 px-3.5 py-2.5 text-xs text-foreground/80 backdrop-blur-md transition-all hover:border-primary/60 hover:text-primary"
          >
            {isPlayingAudio ? (
              <>
                <Volume2 className="size-3.5 text-primary animate-pulse" />
                <span className="flex items-center gap-1 font-mono text-[11px] text-primary">
                  <span className="inline-block h-2 w-0.5 animate-bounce bg-primary" />
                  <span className="inline-block h-3 w-0.5 animate-bounce bg-primary [animation-delay:0.15s]" />
                  <span className="inline-block h-1.5 w-0.5 animate-bounce bg-primary [animation-delay:0.3s]" />
                  136.1Hz
                </span>
              </>
            ) : (
              <>
                <VolumeX className="size-3.5 text-muted-foreground" />
                <span className="text-[11px] text-muted-foreground">Ambient Sound</span>
              </>
            )}
          </button>
        </motion.div>
      </motion.div>

      {/* RIGHT VERTICAL 3D SECTION INDICATOR */}
      <motion.nav
        initial={{ opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
        className="absolute right-8 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-5 lg:flex"
        aria-hidden
      >
        {SIDE_NAV.map((item, i) => (
          <div key={item.n} className="group flex items-center justify-end gap-3">
            <span
              className={`text-[11px] tracking-widest transition-colors ${
                i === 0
                  ? 'text-primary drop-shadow-[0_0_6px_rgba(234,179,8,0.6)]'
                  : 'text-muted-foreground/60 group-hover:text-foreground/80'
              } ${deva}`}
            >
              {t(item.label)}
            </span>
            <span
              className={`size-2 rounded-full transition-all ${
                i === 0
                  ? 'scale-125 bg-primary shadow-[0_0_10px_var(--gold)]'
                  : 'bg-muted-foreground/40 group-hover:bg-primary/70'
              }`}
            />
          </div>
        ))}
      </motion.nav>

      {/* BOTTOM-RIGHT 3D MANTRA BADGE */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.1, ease: EASE }}
        className="absolute bottom-10 right-8 z-20 hidden text-right md:block"
        style={{ transform: 'translateZ(25px)' }}
      >
        <div className="flex items-center justify-end gap-2 text-primary">
          <Sparkles className="size-4 animate-pulse" />
          <p className="font-deva text-2xl tracking-wide text-primary drop-shadow-[0_2px_12px_rgba(234,179,8,0.35)]">
            {ui.hero.mantra.hi}
          </p>
        </div>
        <p className={`mt-1 text-[11px] tracking-widest text-muted-foreground ${deva}`}>
          {t(ui.hero.mantraSub)}
        </p>
        <div className="ml-auto mt-3 h-px w-20 gold-hairline" />
      </motion.div>

      {/* CINEMATIC VIDEO MODAL */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsVideoModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-primary/40 bg-card p-2 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(false)}
                className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <X className="size-5" />
              </button>

              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
                <video
                  controls
                  autoPlay
                  playsInline
                  className="size-full object-contain bg-black"
                >
                  <source src="/videos/hero-video.mp4" type="video/mp4" />
                </video>
              </div>

              <div className="p-4">
                <h3 className={`text-xl font-semibold text-foreground ${titleFont}`}>
                  RAMVERSE — {t(ui.brandTagline)}
                </h3>
                <p className={`mt-1 text-sm text-muted-foreground ${deva}`}>
                  {t(ui.hero.subtitle)}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
