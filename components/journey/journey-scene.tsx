'use client'

import { useRef, useState, useCallback, useEffect } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion'
import { MapPin, Sparkles, BookOpen, Quote, ChevronDown, Compass, Copy, Check, Volume2, Image as ImageIcon } from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'
import { ForestParticles, type EnvironmentAtmosphere } from './forest-particles'
import { CharacterBadge, type CharacterInfo } from './character-badge'
import { RiverCrossing3D } from './river-crossing-3d'
import { ShlokaGeneratorModal } from '@/components/ui/shloka-generator-modal'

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
  const cardRef = useRef<HTMLDivElement | null>(null)
  const [isExpanded, setIsExpanded] = useState(false)
  const [copied, setCopied] = useState(false)
  const [isChanting, setIsChanting] = useState(false)
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false)

  // 3D Card Tilt on Mouse Move
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Smooth springs for 3D card tilt
  const springConfig = { damping: 25, stiffness: 220 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), springConfig)
  const glossX = useSpring(useTransform(mouseX, [-0.5, 0.5], ['20%', '80%']), springConfig)
  const glossY = useSpring(useTransform(mouseY, [-0.5, 0.5], ['20%', '80%']), springConfig)

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return
      const rect = cardRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      mouseX.set(x)
      mouseY.set(y)
    },
    [mouseX, mouseY]
  )

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0)
    mouseY.set(0)
  }, [mouseX, mouseY])

  // Scroll parallax effects for background and layers
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [50, 0, -50])
  const cardOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.55, 1, 1, 0.55])

  // Atmosphere tint styles
  const getAtmosphereGradient = (atm: EnvironmentAtmosphere) => {
    switch (atm) {
      case 'dawn':
        return 'from-amber-950/80 via-amber-950/40 via-background/85 to-background'
      case 'morning':
        return 'from-sky-950/75 via-sky-950/30 via-background/80 to-background'
      case 'deep-forest':
        return 'from-emerald-950/85 via-emerald-950/35 via-background/85 to-background'
      case 'sunset':
        return 'from-orange-950/90 via-amber-950/45 via-background/85 to-background'
      case 'night':
        return 'from-indigo-950/95 via-purple-950/40 via-slate-950/90 to-background'
      case 'divine-dawn':
        return 'from-amber-900/90 via-yellow-950/45 via-background/80 to-background'
      default:
        return 'from-background/85 via-background/70 to-background'
    }
  }

  // Copy shloka
  const handleCopy = async () => {
    const textToCopy = `${t(scene.shloka.text)}\n— ${t(scene.shloka.source)}`
    try {
      await navigator.clipboard.writeText(textToCopy)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      // Fallback
    }
  }

  // Synthesize temple bell sound via Web Audio API
  const playSacredBell = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new AudioCtx()
      if (ctx.state === 'suspended') ctx.resume()

      setIsChanting(true)
      const now = ctx.currentTime
      const fundamental = 216
      const harmonics = [
        { freq: fundamental, gain: 0.35, decay: 3.5 },
        { freq: fundamental * 2.01, gain: 0.2, decay: 2.8 },
        { freq: fundamental * 3.02, gain: 0.12, decay: 2.2 },
        { freq: fundamental * 4.24, gain: 0.08, decay: 1.6 },
        { freq: fundamental * 5.4, gain: 0.04, decay: 1.2 },
      ]

      harmonics.forEach(({ freq, gain, decay }) => {
        const osc = ctx.createOscillator()
        const g = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, now)

        g.gain.setValueAtTime(0, now)
        g.gain.linearRampToValueAtTime(gain, now + 0.04)
        g.gain.exponentialRampToValueAtTime(0.0001, now + decay)

        osc.connect(g)
        g.connect(ctx.destination)

        osc.start(now)
        osc.stop(now + decay)
      })

      setTimeout(() => {
        setIsChanting(false)
        try {
          ctx.close()
        } catch {}
      }, 3500)
    } catch {
      setIsChanting(false)
    }
  }

  return (
    <section
      id={scene.id}
      ref={containerRef}
      className="relative min-h-[110vh] w-full overflow-hidden border-b border-border/30 bg-background py-24 lg:py-32 flex flex-col justify-center"
      style={{ perspective: 1400 }}
    >
      {/* LAYER 1: CLEAN ATMOSPHERIC GRADIENT & SUBTLE SACRED AURA (NO DUPLICATE BACKGROUND IMAGE) */}
      <div className="absolute inset-0 size-full pointer-events-none bg-[#050807]">
        {/* Subtle Atmospheric Color Tone Glow */}
        <div className={`absolute inset-0 bg-gradient-to-b ${getAtmosphereGradient(scene.atmosphere)} opacity-60`} />
        
        {/* Soft Radial Ambient Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_30%,rgba(234,179,8,0.06)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background pointer-events-none" />
      </div>

      {/* LAYER 2: ATMOSPHERIC PARTICLES (LEAVES / STARDUST / EMBERS / FIREFLIES) */}
      <ForestParticles atmosphere={scene.atmosphere} intensity={24} />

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
          <span className="flex size-8 items-center justify-center rounded-full border border-primary/50 bg-primary/20 font-mono text-xs font-bold text-primary shadow-[0_0_15px_rgba(234,179,8,0.4)]">
            {scene.num}
          </span>
          <p className="font-deva text-xs tracking-widest uppercase text-amber-300 font-semibold pt-0.5">
            {t(scene.sanskritHeader)}
          </p>
          <span className="text-muted-foreground/40">•</span>
          <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-mono">
            {scene.num} of {String(totalScenes).padStart(2, '0')}
          </span>
        </div>

        {/* Location & Scene Title */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-primary text-sm font-semibold mb-2">
            <MapPin className="size-4 animate-bounce [animation-duration:3s]" />
            <span className={deva}>{t(scene.location)}</span>
          </div>

          <h2
            className={`text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground ${titleFont} pt-1 pb-2 leading-[1.25] sm:leading-[1.2]`}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-yellow-200 to-amber-400 drop-shadow-[0_2px_12px_rgba(234,179,8,0.25)]">
              {t(scene.title)}
            </span>
          </h2>

          <p className={`mt-2 max-w-3xl text-base sm:text-lg text-foreground/85 leading-relaxed ${deva}`}>
            {t(scene.subtitle)}
          </p>
        </div>

        {/* DEDICATED SCENE ARTWORK SHOWCASE BANNER FOR EVERY JOURNEY SCENE */}
        {scene.id === 'scene-02' ? (
          <div className="mb-8">
            <RiverCrossing3D />
          </div>
        ) : (
          <div className="relative mb-8 h-64 sm:h-80 md:h-[400px] w-full overflow-hidden rounded-3xl border border-primary/40 shadow-2xl shadow-black/80 group/art">
            <Image
              src={scene.image}
              alt={t(scene.title)}
              fill
              sizes="(max-width: 1024px) 100vw, 85vw"
              priority={index < 2}
              className="object-cover object-center brightness-[0.96] contrast-[1.04] saturate-[1.08] transition-transform duration-700 group-hover/art:scale-105"
            />
            {/* Soft border vignettes */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />

            {/* Bottom Left: Sacred Location Pill */}
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-10 flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2 rounded-full bg-black/60 px-3.5 py-1.5 backdrop-blur-md border border-amber-400/40 text-xs font-semibold text-amber-200">
                <MapPin className="size-3.5 text-primary animate-pulse" />
                <span className={deva}>{t(scene.location)}</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 backdrop-blur-md border border-white/15 text-[11px] text-slate-200 font-mono">
                <Sparkles className="size-3 text-amber-400" />
                <span>{scene.num} / {String(totalScenes).padStart(2, '0')}</span>
              </div>
            </div>

            {/* Top Right: Quick Wallpaper Studio Trigger */}
            <button
              type="button"
              onClick={() => setIsGeneratorOpen(true)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 flex items-center gap-1.5 rounded-full bg-black/65 px-3.5 py-1.5 backdrop-blur-md border border-amber-400/40 text-xs font-semibold text-amber-100 hover:bg-primary hover:text-black transition-all cursor-pointer shadow-lg hover:scale-105"
            >
              <ImageIcon className="size-3.5 text-amber-400" />
              <span className="font-mono">{lang === 'en' ? 'Create Wallpaper' : 'वॉलपेपर बनाएं'}</span>
            </button>
          </div>
        )}

        {/* 3D FLOATING ANCIENT MANUSCRIPT GLASS PANEL */}
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative overflow-hidden rounded-3xl border-2 border-primary/40 bg-gradient-to-br from-card/90 via-card/80 to-primary/10 p-6 sm:p-9 backdrop-blur-2xl shadow-2xl shadow-black/80 transition-shadow duration-300 hover:shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(234,179,8,0.15)] group"
        >
          {/* Dynamic 3D Cursor Specular Sheen Glow */}
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
            style={{
              background: useTransform(
                [glossX, glossY],
                ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(234,179,8,0.18), transparent 65%)`
              ),
            }}
          />

          {/* Subtle Golden Filigree Accent Corners */}
          <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-primary/20 blur-2xl" />
          <div className="pointer-events-none absolute -left-8 -bottom-8 size-32 rounded-full bg-primary/20 blur-2xl" />

          {/* Sacred Shloka / Dialogue Banner */}
          <div
            style={{ transform: 'translateZ(25px)' }}
            className="relative mb-6 rounded-2xl border border-primary/40 bg-primary/10 p-4 sm:p-6 backdrop-blur-md shadow-inner"
          >
            <div className="flex items-center justify-between gap-3 mb-3 border-b border-primary/20 pb-2">
              <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider">
                <Quote className="size-4 opacity-90" />
                <span className={deva}>
                  {lang === 'en' ? 'Sacred Verse / Dialogue' : 'पावन श्लोक एवं संवाद'}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {/* Wallpaper Studio Button */}
                <button
                  type="button"
                  onClick={() => setIsGeneratorOpen(true)}
                  title={lang === 'en' ? 'Create HD Shloka Wallpaper' : 'श्लोक वॉलपेपर बनाएं'}
                  className="flex items-center gap-1 rounded-full border border-primary/40 bg-primary/15 px-2.5 py-1 text-[11px] font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground shadow-xs cursor-pointer"
                >
                  <ImageIcon className="size-3" />
                  <span className="font-mono">{lang === 'en' ? 'Card' : 'कार्ड'}</span>
                </button>

                {/* Play Temple Chime */}
                <button
                  type="button"
                  onClick={playSacredBell}
                  title={lang === 'en' ? 'Play Sacred Bell Sound' : 'पवित्र मन्दिर घंटी नाद'}
                  className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all border cursor-pointer ${
                    isChanting
                      ? 'border-primary bg-primary text-primary-foreground shadow-[0_0_12px_rgba(234,179,8,0.6)] scale-105'
                      : 'border-primary/30 bg-background/50 text-foreground/80 hover:border-primary hover:text-primary'
                  }`}
                >
                  <Volume2 className={`size-3 ${isChanting ? 'animate-bounce text-current' : 'text-primary'}`} />
                  <span className="font-mono">
                    {isChanting ? (lang === 'en' ? 'Ringing...' : 'गुंजायमान...') : (lang === 'en' ? 'Chant' : 'नाद')}
                  </span>
                </button>

                {/* Copy Shloka */}
                <button
                  type="button"
                  onClick={handleCopy}
                  title={lang === 'en' ? 'Copy Shloka' : 'श्लोक कॉपी करें'}
                  className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-background/50 px-2.5 py-1 text-[11px] font-semibold text-foreground/80 transition-all hover:border-primary hover:text-primary cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="size-3 text-emerald-400" />
                      <span className="text-emerald-400 font-mono text-[10px]">
                        {lang === 'en' ? 'Copied' : 'कॉपी हुआ'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3 text-primary" />
                      <span className="font-mono text-[10px]">
                        {lang === 'en' ? 'Copy' : 'कॉपी'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="font-deva text-base sm:text-xl font-bold leading-relaxed text-amber-200 drop-shadow-[0_2px_8px_rgba(234,179,8,0.2)]">
              {t(scene.shloka.text)}
            </p>
            <p className="mt-2.5 text-right text-xs text-muted-foreground font-deva font-medium">
              — {t(scene.shloka.source)}
            </p>
          </div>

          {/* Interactive Character Chips */}
          <div style={{ transform: 'translateZ(20px)' }} className="mb-6">
            <p className={`text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 ${deva}`}>
              {lang === 'en' ? 'Characters Present' : 'प्रमुख चरित्र'}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {scene.characters.map((char, ci) => (
                <CharacterBadge key={ci} character={char} />
              ))}
            </div>
          </div>

          {/* Story Narrative Text */}
          <div style={{ transform: 'translateZ(15px)' }} className="space-y-3.5 border-t border-border/40 pt-5">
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
          <div
            style={{ transform: 'translateZ(20px)' }}
            className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/40 pt-4"
          >
            <div className="flex flex-wrap gap-2">
              {scene.highlights.map((h, hi) => (
                <span
                  key={hi}
                  className={`rounded-full border border-primary/40 bg-background/70 px-3 py-1 text-[11px] font-semibold text-amber-300 shadow-xs ${deva}`}
                >
                  ✦ {t(h)}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsExpanded((v) => !v)}
              className={`inline-flex items-center gap-1.5 text-xs font-bold text-primary transition-colors hover:text-amber-300 cursor-pointer ${deva}`}
            >
              <span>
                {isExpanded
                  ? lang === 'en'
                    ? 'Show Less'
                    : 'संक्षिप्त करें'
                  : lang === 'en'
                  ? 'Read Full Event'
                  : 'विस्तार से पढ़ें'}
              </span>
              <ChevronDown className={`size-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </motion.div>

        {/* ORGANIC PATH TRAIL CONNECTOR TO NEXT SCENE */}
        {index < totalScenes - 1 && (
          <div className="mt-14 flex flex-col items-center justify-center pointer-events-none" aria-hidden>
            <div className="h-16 w-px bg-gradient-to-b from-primary/80 via-primary/30 to-transparent" />
            <div className="my-1.5 flex size-7 items-center justify-center rounded-full border-2 border-primary/50 bg-background text-primary shadow-[0_0_15px_rgba(234,179,8,0.5)]">
              <Compass className="size-3.5 animate-spin [animation-duration:12s]" />
            </div>
            <div className="h-16 w-px bg-gradient-to-b from-transparent via-primary/30 to-primary/80" />
          </div>
        )}
      </motion.div>

      {/* Shloka Generator Studio Modal */}
      <ShlokaGeneratorModal
        isOpen={isGeneratorOpen}
        onClose={() => setIsGeneratorOpen(false)}
        initialShloka={{
          shloka: t(scene.shloka.text),
          source: t(scene.shloka.source),
        }}
      />
    </section>
  )
}

