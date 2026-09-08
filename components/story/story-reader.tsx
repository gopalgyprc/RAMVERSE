'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Expand,
  Layers,
  MapPin,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
  X,
  BookOpen,
  Play,
  Pause,
  ArrowRight,
  Maximize2,
  Tv,
  Grid,
} from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'
import { storySteps, type StoryStep } from '@/lib/story-data'
import { ui } from '@/lib/i18n'
import { ForestParticles } from '@/components/journey/forest-particles'
import { CharacterBadge } from '@/components/journey/character-badge'
import { StoryShlokaCard } from './story-shloka-card'
import { DharmicLessonCard } from './dharmic-lesson-card'
import { StorySceneCanvas } from './story-scene-canvas'
import { StoryTimelineRibbon } from './story-timeline-ribbon'
import { StoryGalleryView } from './story-gallery-view'
import { DHARMIC_LESSONS } from '@/lib/story-dharmic-lessons'

const EASE = [0.22, 1, 0.36, 1] as const

function MandalaDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 py-3 ${className}`}>
      <div className="h-px w-16 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <span className="text-primary text-xs tracking-widest opacity-85">✦ ❖ ✦</span>
      <div className="h-px w-16 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </div>
  )
}

// Sound wave visualizer component
function SoundWaveVisualizer() {
  return (
    <div className="flex items-center gap-0.5 h-3 px-0.5">
      <span className="w-0.5 h-full bg-primary rounded-full animate-[pulse_0.6s_ease-in-out_infinite]" />
      <span className="w-0.5 h-3/4 bg-primary rounded-full animate-[pulse_0.8s_ease-in-out_infinite_0.2s]" />
      <span className="w-0.5 h-full bg-primary rounded-full animate-[pulse_0.5s_ease-in-out_infinite_0.4s]" />
      <span className="w-0.5 h-2/3 bg-primary rounded-full animate-[pulse_0.9s_ease-in-out_infinite_0.1s]" />
    </div>
  )
}

export function StoryReader() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [viewMode, setViewMode] = useState<'stage' | 'manuscript' | 'gallery'>('stage')
  const [isChapterDrawerOpen, setIsChapterDrawerOpen] = useState(false)
  const [isFullscreenModalOpen, setIsFullscreenModalOpen] = useState(false)
  const [isAutoPlaying, setIsAutoPlaying] = useState(false)
  const [autoProgress, setAutoProgress] = useState(0)
  const [autoPlayDuration, setAutoPlayDuration] = useState<number>(12000)
  const [isAudioMuted, setIsAudioMuted] = useState(true)

  const audioCtxRef = useRef<AudioContext | null>(null)
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null)

  const currentStep = storySteps[activeIndex] || storySteps[0]
  const currentLesson = DHARMIC_LESSONS[currentStep.id]

  const currentAtmosphere: import('@/components/journey/forest-particles').EnvironmentAtmosphere =
    activeIndex === 0 || activeIndex === 15
      ? 'dawn'
      : activeIndex === 1 || activeIndex === 7
      ? 'night'
      : activeIndex === 6 || activeIndex === 14
      ? 'sunset'
      : 'morning'

  const goToNext = useCallback(() => {
    if (activeIndex < storySteps.length - 1) {
      setDirection(1)
      setActiveIndex((prev) => prev + 1)
      setAutoProgress(0)
    } else {
      setIsAutoPlaying(false)
    }
  }, [activeIndex])

  const goToPrev = useCallback(() => {
    if (activeIndex > 0) {
      setDirection(-1)
      setActiveIndex((prev) => prev - 1)
      setAutoProgress(0)
    }
  }, [activeIndex])

  const selectStep = useCallback(
    (index: number) => {
      setDirection(index > activeIndex ? 1 : -1)
      setActiveIndex(index)
      setAutoProgress(0)
      setIsChapterDrawerOpen(false)
    },
    [activeIndex],
  )

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isFullscreenModalOpen || isChapterDrawerOpen) {
        if (e.key === 'Escape') {
          setIsFullscreenModalOpen(false)
          setIsChapterDrawerOpen(false)
        }
        return
      }
      if (e.key === 'ArrowRight') goToNext()
      if (e.key === 'ArrowLeft') goToPrev()
      if (e.key === ' ') {
        e.preventDefault()
        setIsAutoPlaying((v) => !v)
      }
      if (e.key === 'f' || e.key === 'F') setIsFullscreenModalOpen((v) => !v)
      if (e.key === 'm' || e.key === 'M') toggleAudio()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goToNext, goToPrev, isFullscreenModalOpen, isChapterDrawerOpen])

  // Autoplay loop
  useEffect(() => {
    if (!isAutoPlaying) {
      setAutoProgress(0)
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current)
      return
    }

    const interval = 100
    const step = (interval / autoPlayDuration) * 100

    autoPlayTimerRef.current = setInterval(() => {
      setAutoProgress((prev) => {
        if (prev >= 100) {
          goToNext()
          return 0
        }
        return prev + step
      })
    }, interval)

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current)
    }
  }, [isAutoPlaying, autoPlayDuration, goToNext])

  // Ambient 136.1 Hz Om Drone
  const toggleAudio = () => {
    if (isAudioMuted) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
        if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx()
        const ctx = audioCtxRef.current
        if (ctx.state === 'suspended') ctx.resume()

        const master = ctx.createGain()
        master.gain.setValueAtTime(0.01, ctx.currentTime)
        master.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 2)
        master.connect(ctx.destination)

        const frequencies = [136.1, 204.15, 272.2]
        frequencies.forEach((freq, idx) => {
          const osc = ctx.createOscillator()
          const gain = ctx.createGain()
          osc.type = idx === 0 ? 'sine' : 'triangle'
          osc.frequency.setValueAtTime(freq, ctx.currentTime)
          gain.gain.setValueAtTime(0.25 / (idx + 1), ctx.currentTime)
          osc.connect(gain)
          gain.connect(master)
          osc.start()
        })
        setIsAudioMuted(false)
      } catch {
        setIsAudioMuted(!isAudioMuted)
      }
    } else {
      if (audioCtxRef.current) {
        audioCtxRef.current.close()
        audioCtxRef.current = null
      }
      setIsAudioMuted(true)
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

  const getPhaseBadge = () => {
    if (activeIndex <= 12) {
      return { hi: 'अयोध्या काण्ड', en: 'Ayodhya Kanda', sa: 'अयोध्याकाण्डम्' }
    }
    if (activeIndex <= 14) {
      return { hi: 'अरण्य काण्ड', en: 'Aranya Kanda', sa: 'अरण्यकाण्डम्' }
    }
    return { hi: 'युद्ध काण्ड व रामराज्य', en: 'Yuddha & Return', sa: 'युद्धकाण्डम्' }
  }

  return (
    <section
      id="story-experience"
      className="relative min-h-screen bg-background text-foreground py-10 lg:py-16 overflow-hidden select-none"
    >
      {/* Ambient Forest Particles Background */}
      <ForestParticles atmosphere={currentAtmosphere} intensity={25} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* TOP HEADER CONTROLS BAR */}
        <div className="mb-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between border-b border-border/40 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-3.5 py-1 text-xs text-primary backdrop-blur-md shadow-[0_0_15px_rgba(234,179,8,0.2)]">
              <Sparkles className="size-3.5 animate-pulse text-primary" />
              <span className={deva}>{t(ui.storyReader.kicker)}</span>
            </div>
            <h1 className={`mt-2 text-3xl font-extrabold sm:text-4xl lg:text-5xl text-foreground ${titleFont}`}>
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 drop-shadow-[0_2px_14px_rgba(234,179,8,0.35)]">
                {t(ui.storyReader.heading)}
              </span>
            </h1>
          </div>

          {/* Action Control Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* View Mode Toggle */}
            <div className="inline-flex items-center rounded-full border border-border/70 bg-card/60 p-1 backdrop-blur-md shadow-sm">
              <button
                type="button"
                onClick={() => setViewMode('stage')}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === 'stage'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'text-foreground/75 hover:text-primary'
                } ${deva}`}
              >
                <Tv className="size-3.5" />
                <span>{lang === 'en' ? 'Stage' : 'सिनेमैटिक'}</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('manuscript')}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === 'manuscript'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'text-foreground/75 hover:text-primary'
                } ${deva}`}
              >
                <BookOpen className="size-3.5" />
                <span>{lang === 'en' ? 'Manuscript' : 'ग्रन्थ रूप'}</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === 'gallery'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'text-foreground/75 hover:text-primary'
                } ${deva}`}
              >
                <Grid className="size-3.5" />
                <span>{lang === 'en' ? 'Gallery' : 'गैलरी'}</span>
              </button>
            </div>

            {/* Autoplay Experience Toggle */}
            <div className="inline-flex items-center rounded-full border border-border/70 bg-card/60 backdrop-blur-md shadow-sm">
              <button
                type="button"
                onClick={() => setIsAutoPlaying((v) => !v)}
                className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                  isAutoPlaying
                    ? 'bg-primary text-primary-foreground shadow-[0_0_16px_rgba(234,179,8,0.4)]'
                    : 'text-foreground/85 hover:text-primary'
                } ${deva}`}
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="size-3.5 fill-current" />
                    <span>{lang === 'en' ? 'Pause' : 'विराम'}</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3.5 fill-current" />
                    <span>{lang === 'en' ? 'Autoplay' : 'स्वतः वाचन'}</span>
                  </>
                )}
              </button>

              <select
                aria-label="Story Autoplay Speed"
                value={autoPlayDuration}
                onChange={(e) => setAutoPlayDuration(Number(e.target.value))}
                className="bg-transparent text-[11px] font-mono text-muted-foreground hover:text-primary border-l border-border/50 px-2 py-1 outline-none cursor-pointer"
              >
                <option value={8000} className="bg-card text-foreground">8s Fast</option>
                <option value={12000} className="bg-card text-foreground">12s Med</option>
                <option value={18000} className="bg-card text-foreground">18s Slow</option>
              </select>
            </div>

            {/* Ambient Sound Toggle */}
            <button
              type="button"
              onClick={toggleAudio}
              title="Toggle sacred ambient drone"
              className="flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3.5 py-2 text-xs text-foreground/80 backdrop-blur transition-all hover:border-primary/60 hover:text-primary shadow-sm"
            >
              {!isAudioMuted ? (
                <>
                  <Volume2 className="size-3.5 text-primary animate-pulse" />
                  <span className="text-primary font-mono text-[11px]">136.1Hz</span>
                  <SoundWaveVisualizer />
                </>
              ) : (
                <>
                  <VolumeX className="size-3.5 text-muted-foreground" />
                  <span className="text-muted-foreground text-[11px]">Sound</span>
                </>
              )}
            </button>

            {/* Chapter Index Drawer Button */}
            <button
              type="button"
              onClick={() => setIsChapterDrawerOpen(true)}
              className="flex items-center gap-1.5 rounded-full border border-primary/50 bg-primary/10 px-3.5 py-2 text-xs font-semibold text-primary backdrop-blur transition-all hover:bg-primary hover:text-primary-foreground shadow-sm"
            >
              <Layers className="size-3.5" />
              <span className={deva}>{t(ui.storyReader.chapterDrawer)}</span>
              <span className="rounded-full bg-primary/20 px-1.5 py-0.5 font-mono text-[10px]">
                {activeIndex + 1}/16
              </span>
            </button>
          </div>
        </div>

        {/* ELEGANT CHAPTER TIMELINE RIBBON */}
        <StoryTimelineRibbon
          activeIndex={activeIndex}
          onSelectStep={selectStep}
          isAutoPlaying={isAutoPlaying}
          autoProgress={autoProgress}
        />

        {/* VIEW MODE 1: THEATRICAL CINEMATIC STAGE */}
        {viewMode === 'stage' && (
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={currentStep.id}
              custom={direction}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -20 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="relative overflow-hidden rounded-3xl border border-primary/40 bg-card/85 shadow-2xl backdrop-blur-xl"
            >
              {/* Top Golden Light Strip */}
              <div className="h-1.5 w-full bg-gradient-to-r from-amber-500 via-primary to-yellow-400" />

              <div className="p-6 md:p-10 lg:p-12">
                {/* Scene Meta Badges Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-border/40 pb-5">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-2xl border border-primary/60 bg-primary/15 font-serif text-xl font-extrabold text-primary shadow-[0_0_15px_rgba(234,179,8,0.3)]">
                      {currentStep.stepNumber}
                    </span>
                    <div>
                      <p className={`text-xs uppercase tracking-brand text-primary font-bold ${deva}`}>
                        {t(currentStep.kicker)}
                      </p>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                        <MapPin className="size-3 text-primary animate-bounce" />
                        <span className={deva}>{t(currentStep.location)}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsFullscreenModalOpen(true)}
                    className="flex items-center gap-1.5 rounded-full border border-primary/40 bg-background/60 px-4 py-2 text-xs font-semibold text-primary backdrop-blur hover:bg-primary hover:text-primary-foreground transition-all shadow-sm"
                  >
                    <Maximize2 className="size-3.5" />
                    <span className={deva}>{t(ui.storyReader.fullscreenToggle)}</span>
                  </button>
                </div>

                {/* SCENE CONTENT BALANCED GRID (Zero Left Empty Space) */}
                <div className="grid gap-8 lg:grid-cols-12 items-start">
                  {/* LEFT COLUMN: 3D Artwork, Characters & Dharmic Lesson (5 Cols) */}
                  <div className="lg:col-span-5 flex flex-col gap-4">
                    {/* 3D Visual Canvas */}
                    <StorySceneCanvas
                      step={currentStep}
                      phaseBadge={getPhaseBadge()}
                      onOpenFullscreen={() => setIsFullscreenModalOpen(true)}
                    />

                    {/* Key Characters in Scene */}
                    {currentStep.characters.length > 0 && (
                      <div className="rounded-2xl border border-border/50 bg-card/60 p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-2.5">
                          <Users className="size-3.5 text-primary" />
                          <h3 className={`text-xs uppercase tracking-wider text-muted-foreground font-bold ${deva}`}>
                            {t(ui.storyReader.charactersHeading)}
                          </h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {currentStep.characters.map((char, cIdx) => (
                            <CharacterBadge
                              key={cIdx}
                              character={{
                                name: char.name,
                                epithet: char.role,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Dharmic Wisdom & Life Lesson Box */}
                    <DharmicLessonCard lesson={currentLesson} />
                  </div>

                  {/* RIGHT COLUMN: Title, Narrative & Sacred Shloka (7 Cols) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <h2
                      className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight text-foreground ${titleFont}`}
                    >
                      {t(currentStep.title)}
                    </h2>

                    <p className={`mt-2 text-base sm:text-lg text-primary font-medium ${deva}`}>
                      {t(currentStep.subtitle)}
                    </p>

                    <MandalaDivider className="my-2" />

                    {/* Paragraphs */}
                    <div className="space-y-4">
                      {currentStep.paragraphs.map((p, idx) => (
                        <p
                          key={idx}
                          className={`text-sm sm:text-base leading-relaxed text-foreground/90 font-normal ${deva}`}
                        >
                          {t(p)}
                        </p>
                      ))}
                    </div>

                    {/* Sacred Shloka Card */}
                    <StoryShlokaCard
                      quote={currentStep.quote}
                      stepNumber={currentStep.stepNumber}
                    />
                  </div>
                </div>

                {/* BOTTOM PREV / NEXT CONTROLS */}
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border/40 pt-6">
                  <button
                    type="button"
                    onClick={goToPrev}
                    disabled={activeIndex === 0}
                    className={`flex items-center gap-2 rounded-full border border-border/70 px-6 py-3 text-xs sm:text-sm font-bold transition-all ${
                      activeIndex === 0
                        ? 'opacity-30 cursor-not-allowed bg-card/30 text-muted-foreground'
                        : 'bg-card text-foreground hover:border-primary hover:text-primary hover:bg-primary/10 shadow-md'
                    } ${deva}`}
                  >
                    <ChevronLeft className="size-4" />
                    <span>{t(ui.storyReader.prevStep)}</span>
                  </button>

                  {/* Step dots */}
                  <div className="flex items-center gap-1.5">
                    {storySteps.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => selectStep(i)}
                        aria-label={`Go to step ${i + 1}`}
                        className={`size-2.5 rounded-full transition-all ${
                          i === activeIndex
                            ? 'scale-150 bg-primary shadow-[0_0_10px_var(--gold)]'
                            : 'bg-muted-foreground/30 hover:bg-primary/60'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={goToNext}
                    disabled={activeIndex === storySteps.length - 1}
                    className={`flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-xs sm:text-sm font-bold text-primary-foreground shadow-[0_0_20px_rgba(234,179,8,0.4)] transition-all ${
                      activeIndex === storySteps.length - 1
                        ? 'opacity-40 cursor-not-allowed'
                        : 'hover:scale-105 hover:shadow-[0_0_30px_rgba(234,179,8,0.6)]'
                    } ${deva}`}
                  >
                    <span>{t(ui.storyReader.nextStep)}</span>
                    <ChevronRight className="size-4" />
                  </button>
                </div>

                {/* Keyboard Shortcuts Hint */}
                <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-muted-foreground/70">
                  <span>[← / →] {lang === 'en' ? 'Navigate' : 'आगे-पीछे'}</span>
                  <span>•</span>
                  <span>[Space] {lang === 'en' ? 'Play/Pause' : 'चलाएं/रोकें'}</span>
                  <span>•</span>
                  <span>[M] {lang === 'en' ? 'Sound' : 'ध्वनि'}</span>
                  <span>•</span>
                  <span>[F] {lang === 'en' ? 'Fullscreen' : 'पूर्ण दृश्य'}</span>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        )}

        {/* VIEW MODE 2: MANUSCRIPT BOOK VIEW */}
        {viewMode === 'manuscript' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-parchment-muted/40 bg-parchment text-parchment-foreground p-8 sm:p-12 shadow-2xl relative overflow-hidden"
          >
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8 border-b border-parchment-muted/30 pb-6">
                <span className="font-deva text-xs font-bold uppercase tracking-widest text-parchment-muted">
                  {t(currentStep.kicker)} • {t(currentStep.location)}
                </span>
                <h2 className={`mt-2 text-3xl sm:text-5xl font-extrabold text-parchment-foreground ${titleFont}`}>
                  {t(currentStep.title)}
                </h2>
                <p className={`mt-2 text-base text-parchment-muted font-medium ${deva}`}>
                  {t(currentStep.subtitle)}
                </p>
              </div>

              {currentStep.quote && (
                <div className="my-6 rounded-2xl border border-parchment-muted/30 bg-parchment-muted/10 p-6 text-center shadow-inner">
                  <p className="font-deva text-lg sm:text-xl font-bold text-parchment-foreground leading-relaxed">
                    {t(currentStep.quote.text)}
                  </p>
                  <p className="mt-2 text-xs text-parchment-muted font-deva font-semibold">
                    — {t(currentStep.quote.source)}
                  </p>
                </div>
              )}

              <div className="space-y-5 my-8">
                {currentStep.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className={`text-base sm:text-lg leading-relaxed text-parchment-foreground/90 font-serif ${deva}`}
                  >
                    {t(p)}
                  </p>
                ))}
              </div>

              {currentLesson && (
                <div className="my-6 rounded-2xl border border-parchment-muted/40 bg-parchment-muted/15 p-5">
                  <h4 className="font-deva text-xs font-bold uppercase text-parchment-muted tracking-wider mb-1">
                    {lang === 'en' ? 'Dharmic Wisdom' : 'धर्म संदेश'} • {t(currentLesson.title)}
                  </h4>
                  <p className={`text-sm text-parchment-foreground/95 leading-relaxed ${deva}`}>
                    {t(currentLesson.body)}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-parchment-muted/30 pt-6">
                <button
                  type="button"
                  onClick={goToPrev}
                  disabled={activeIndex === 0}
                  className={`flex items-center gap-2 rounded-full border border-parchment-muted/40 px-5 py-2.5 text-xs font-bold transition-all ${
                    activeIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-parchment-muted/20'
                  } ${deva}`}
                >
                  <ChevronLeft className="size-4" />
                  <span>{t(ui.storyReader.prevStep)}</span>
                </button>

                <span className="font-mono text-xs font-bold text-parchment-muted">
                  Chapter {currentStep.stepNumber} / 16
                </span>

                <button
                  type="button"
                  onClick={goToNext}
                  disabled={activeIndex === storySteps.length - 1}
                  className={`flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-md transition-all ${
                    activeIndex === storySteps.length - 1 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-105'
                  } ${deva}`}
                >
                  <span>{t(ui.storyReader.nextStep)}</span>
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW MODE 3: VISUAL 16-CHAPTER GALLERY */}
        {viewMode === 'gallery' && (
          <StoryGalleryView
            activeIndex={activeIndex}
            onSelectStep={selectStep}
            onSwitchToStage={() => setViewMode('stage')}
          />
        )}

        {/* FULLSCREEN THEATRE MODAL */}
        <AnimatePresence>
          {isFullscreenModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFullscreenModalOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-6 backdrop-blur-2xl"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-primary/50 bg-card p-6 sm:p-10 shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setIsFullscreenModalOpen(false)}
                  className="absolute right-4 top-4 z-10 flex size-10 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground transition-colors hover:border-primary hover:text-primary shadow-lg"
                >
                  <X className="size-5" />
                </button>

                <div className="relative aspect-video w-full overflow-hidden rounded-3xl mb-8 bg-black shadow-2xl">
                  <Image
                    src={currentStep.image}
                    alt={t(currentStep.title)}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                    <div>
                      <p className={`text-xs uppercase tracking-wider text-primary font-bold ${deva}`}>
                        {t(currentStep.kicker)} • {t(currentStep.location)}
                      </p>
                      <h3 className={`text-2xl sm:text-4xl font-extrabold text-white mt-1 ${titleFont}`}>
                        {t(currentStep.title)}
                      </h3>
                    </div>
                  </div>
                </div>

                <StoryShlokaCard
                  quote={currentStep.quote}
                  stepNumber={currentStep.stepNumber}
                />

                <div className="space-y-4 my-6">
                  {currentStep.paragraphs.map((p, i) => (
                    <p key={i} className={`text-base leading-relaxed text-foreground/90 ${deva}`}>
                      {t(p)}
                    </p>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-border/40 pt-6">
                  <button
                    type="button"
                    onClick={goToPrev}
                    disabled={activeIndex === 0}
                    className="rounded-full border border-border/80 px-6 py-2.5 text-xs font-bold hover:border-primary"
                  >
                    ← Previous
                  </button>
                  <span className="font-mono text-xs text-primary font-bold">
                    {activeIndex + 1} / 16
                  </span>
                  <button
                    type="button"
                    onClick={goToNext}
                    disabled={activeIndex === storySteps.length - 1}
                    className="rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-md hover:scale-105"
                  >
                    Next →
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ALL 16 CHAPTERS DRAWER POPUP */}
        <AnimatePresence>
          {isChapterDrawerOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsChapterDrawerOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-primary/50 bg-card p-6 sm:p-8 shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-border/40 pb-4 mb-6">
                  <div>
                    <h3 className={`text-2xl font-bold text-foreground ${titleFont}`}>
                      {lang === 'en' ? 'All 16 Chapters of Ram Vanvas' : 'श्रीराम वनवास के सभी १६ प्रसंग'}
                    </h3>
                    <p className={`text-xs text-muted-foreground mt-0.5 ${deva}`}>
                      {lang === 'en' ? 'Select any chapter to jump directly' : 'किसी भी अध्याय पर क्लिक कर सीधे पढ़ें'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsChapterDrawerOpen(false)}
                    className="flex size-9 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground hover:text-primary transition-colors"
                  >
                    <X className="size-4" />
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                  {storySteps.map((step, idx) => {
                    const isCurrent = idx === activeIndex
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => selectStep(idx)}
                        className={`group flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                          isCurrent
                            ? 'border-primary bg-primary/20 shadow-lg'
                            : 'border-border/60 bg-background/60 hover:border-primary/60 hover:bg-card'
                        }`}
                      >
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/15 font-mono text-xs font-bold text-primary">
                          {step.stepNumber}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className={`text-xs font-bold truncate group-hover:text-primary transition-colors ${titleFont}`}>
                            {t(step.title)}
                          </p>
                          <p className={`text-[10px] text-muted-foreground truncate mt-0.5 ${deva}`}>
                            {t(step.location).split(',')[0]}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
