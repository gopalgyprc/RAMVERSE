'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin,
  Sparkles,
  Compass,
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  Volume2,
  Image as ImageIcon,
  Plane,
  Train,
  Car,
  Calendar,
  Landmark,
  Waves,
  BookOpen,
  ChevronRight,
  Shield,
  Layers,
} from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { useLang, type LangText } from '@/components/language-provider'
import { ForestParticles } from '@/components/journey/forest-particles'
import { ShlokaGeneratorModal } from '@/components/ui/shloka-generator-modal'
import { Reveal, Stagger, StaggerItem } from '@/components/reveal'
import type { SacredPlaceDetail } from '@/lib/places-data'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

interface PlaceDetailPageProps {
  place: SacredPlaceDetail
  prevPlace?: SacredPlaceDetail
  nextPlace?: SacredPlaceDetail
}

export function PlaceDetailPage({ place, prevPlace, nextPlace }: PlaceDetailPageProps) {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  const [activeTab, setActiveTab] = useState<'chronicles' | 'shrines' | 'rituals' | 'travel'>('chronicles')
  const [copied, setCopied] = useState(false)
  const [isChanting, setIsChanting] = useState(false)
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false)
  const [selectedGalleryImg, setSelectedGalleryImg] = useState<string | null>(null)

  // Copy Shloka handler
  const handleCopyShloka = async () => {
    const textToCopy = `${t(place.shloka.text)}\n— ${t(place.shloka.source)}`
    try {
      await navigator.clipboard.writeText(textToCopy)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      // Fallback
    }
  }

  // Synthesize Temple Bell Chime (Web Audio API)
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
    <>
      <SiteNav />

      <main className="bg-background text-foreground min-h-screen relative overflow-hidden pt-20">
        {/* Dynamic Atmosphere Background Particles */}
        <ForestParticles atmosphere={place.region === 'lanka' ? 'sunset' : 'morning'} intensity={26} />

        {/* ========================================================================= */}
        {/* 1. CINEMATIC HERO BANNER WITH PARALLAX BACKDROP */}
        {/* ========================================================================= */}
        <section className="relative min-h-[60vh] lg:min-h-[72vh] w-full flex items-end overflow-hidden border-b border-border/40 pb-12 lg:pb-16">
          {/* Main Hero Background Photo */}
          <div className="absolute inset-0 size-full pointer-events-none">
            <Image
              src={place.image}
              alt={t(place.name)}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center brightness-[0.45] saturate-[1.15]"
            />
            {/* Multi-layer Dark Gradient Vignettes */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/70" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-background/90" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_30%,rgba(234,179,8,0.12)_0%,transparent_70%)]" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8 w-full">
            {/* Breadcrumb Navigation */}
            <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground font-medium">
              <Link href="/" className="hover:text-primary transition-colors">
                {lang === 'en' ? 'Home' : 'मुख्य पृष्ठ'}
              </Link>
              <ChevronRight className="size-3 text-muted-foreground/60" />
              <Link href="/places" className="hover:text-primary transition-colors">
                {lang === 'en' ? 'Sacred Places' : 'पावन तीर्थ'}
              </Link>
              <ChevronRight className="size-3 text-muted-foreground/60" />
              <span className="text-primary font-semibold">{t(place.name)}</span>
            </nav>

            {/* Badges Row */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="flex items-center gap-1.5 rounded-full border border-primary/50 bg-primary/20 px-3.5 py-1 text-xs font-bold text-primary backdrop-blur-md shadow-xs">
                <Sparkles className="size-3 animate-pulse" />
                <span>Phase {place.phaseNumber}</span>
              </span>

              <span className="flex items-center gap-1.5 rounded-full border border-border/80 bg-background/80 px-3 py-1 text-xs font-mono text-muted-foreground backdrop-blur">
                <MapPin className="size-3.5 text-primary" />
                <span>{place.coordinates}</span>
              </span>

              <span className={`rounded-full border border-border/80 bg-background/70 px-3 py-1 text-xs text-primary font-semibold backdrop-blur ${deva}`}>
                {place.region === 'north'
                  ? lang === 'en'
                    ? 'North India'
                    : 'उत्तर भारत'
                  : place.region === 'south'
                  ? lang === 'en'
                    ? 'South India'
                    : 'दक्षिण भारत'
                  : lang === 'en'
                  ? 'Sri Lanka'
                  : 'श्रीलंका'}
              </span>
            </div>

            {/* Epithet & Main Title */}
            <p className={`text-sm sm:text-base font-semibold text-amber-300 mb-2 ${deva}`}>
              ✦ {t(place.epithet)}
            </p>

            <h1
              className={`text-4xl sm:text-6xl lg:text-7xl font-black text-foreground ${titleFont} pt-1 pb-3 leading-[1.18] sm:leading-[1.2]`}
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-yellow-200 to-amber-400 drop-shadow-[0_4px_24px_rgba(234,179,8,0.35)]">
                {t(place.name)}
              </span>
            </h1>

            <p className={`mt-3 max-w-4xl text-base sm:text-lg text-foreground/90 leading-relaxed font-normal ${deva}`}>
              {t(place.summary)}
            </p>

            {/* Hero Quick Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/places"
                className={`inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-5 py-2.5 text-xs font-bold text-foreground transition-all hover:border-primary hover:text-primary backdrop-blur ${deva}`}
              >
                <ArrowLeft className="size-3.5" />
                <span>{lang === 'en' ? 'Back to All Places' : 'समस्त तीर्थ सूची'}</span>
              </Link>

              {place.sceneId && (
                <Link
                  href={`/journey#${place.sceneId}`}
                  className={`inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-[0_0_20px_rgba(234,179,8,0.4)] transition-all hover:scale-105 ${deva}`}
                >
                  <Compass className="size-3.5 animate-spin [animation-duration:12s]" />
                  <span>{lang === 'en' ? 'View in 3D Vanvas Odyssey' : '3D वन गमन प्रसंग देखें'}</span>
                </Link>
              )}

              <Link
                href={`/phase/${place.phaseSlug}`}
                className={`inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs font-bold text-primary transition-all hover:bg-primary hover:text-primary-foreground ${deva}`}
              >
                <BookOpen className="size-3.5" />
                <span>{lang === 'en' ? 'Explore Journey Phase' : 'यात्रा चरण विवरण'}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. SACRED SHLOKA CARD & WALLPAPER GENERATOR STUDIO BANNER */}
        {/* ========================================================================= */}
        <section className="relative z-20 -mt-8 mx-auto max-w-5xl px-5 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border-2 border-primary/40 bg-gradient-to-br from-card/95 via-card/85 to-primary/15 p-6 sm:p-8 shadow-2xl backdrop-blur-2xl relative overflow-hidden group"
          >
            {/* Background filigree glow */}
            <div className="absolute -top-12 -right-12 size-36 bg-primary/20 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 border-b border-primary/20 pb-3">
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold">
                  ॐ
                </span>
                <span className={`text-xs uppercase tracking-widest text-primary font-bold ${deva}`}>
                  {lang === 'en' ? 'Sacred Shloka & Scriptural Verse' : 'पावन श्लोक एवं शास्त्रीय प्रमाण'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Wallpaper Studio Button */}
                <button
                  type="button"
                  onClick={() => setIsGeneratorOpen(true)}
                  title={lang === 'en' ? 'Create HD Shloka Wallpaper' : 'श्लोक वॉलपेपर बनाएं'}
                  className="flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/15 px-3 py-1.5 text-xs font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground shadow-xs cursor-pointer"
                >
                  <ImageIcon className="size-3.5" />
                  <span>{lang === 'en' ? 'Wallpaper Studio' : 'वॉलपेपर बनाएं'}</span>
                </button>

                {/* Play Chime Button */}
                <button
                  type="button"
                  onClick={playSacredBell}
                  title={lang === 'en' ? 'Play Sacred Temple Bell' : 'मन्दिर घंटी नाद'}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all border cursor-pointer ${
                    isChanting
                      ? 'border-primary bg-primary text-primary-foreground shadow-[0_0_15px_rgba(234,179,8,0.7)] scale-105'
                      : 'border-primary/30 bg-background/50 text-foreground/80 hover:border-primary hover:text-primary'
                  }`}
                >
                  <Volume2 className={`size-3.5 ${isChanting ? 'animate-bounce text-current' : 'text-primary'}`} />
                  <span>{isChanting ? (lang === 'en' ? 'Ringing...' : 'गुंजायमान...') : (lang === 'en' ? 'Chime' : 'नाद')}</span>
                </button>

                {/* Copy Verse Button */}
                <button
                  type="button"
                  onClick={handleCopyShloka}
                  title={lang === 'en' ? 'Copy Shloka' : 'श्लोक कॉपी करें'}
                  className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-background/50 px-3 py-1.5 text-xs font-semibold text-foreground/80 transition-all hover:border-primary hover:text-primary cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="size-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-mono text-[11px]">{lang === 'en' ? 'Copied' : 'कॉपी हुआ'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5 text-primary" />
                      <span className="font-mono text-[11px]">{lang === 'en' ? 'Copy' : 'कॉपी'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Sanskrit Shloka Verse */}
            <blockquote className="my-3 pl-4 border-l-2 border-primary/60">
              <p className="font-deva text-lg sm:text-2xl font-bold leading-relaxed text-amber-200 drop-shadow-[0_2px_10px_rgba(234,179,8,0.25)]">
                {t(place.shloka.text)}
              </p>
              <p className={`mt-3 text-sm sm:text-base text-foreground/90 font-normal leading-relaxed ${deva}`}>
                {t(place.shloka.translation)}
              </p>
              <p className="mt-2 text-right text-xs text-muted-foreground font-deva font-medium">
                — {t(place.shloka.source)}
              </p>
            </blockquote>
          </motion.div>
        </section>

        {/* ========================================================================= */}
        {/* 3. INTERACTIVE TABBED DETAILS SUITE */}
        {/* ========================================================================= */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            {/* Section Tab Buttons */}
            <div className="flex justify-center mb-12">
              <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-border/80 bg-card/70 p-1.5 backdrop-blur-md shadow-lg">
                {[
                  {
                    key: 'chronicles',
                    label: T('रामायण इतिहास', 'Ramayana History', 'रामायणकालीनइतिहासः'),
                    icon: BookOpen,
                  },
                  {
                    key: 'shrines',
                    label: T('प्रमुख मन्दिर व तीर्थ', 'Key Shrines & Temples', 'प्रमुखमन्दिराणि'),
                    icon: Landmark,
                  },
                  {
                    key: 'rituals',
                    label: T('पावन परम्पराएँ व पूजा', 'Sacred Traditions', 'पावनपरम्पराः'),
                    icon: Waves,
                  },
                  {
                    key: 'travel',
                    label: T('पहुंच मार्ग व निर्देश', 'Pilgrimage Access', 'यात्रासुलभता'),
                    icon: Compass,
                  },
                ].map((tab) => {
                  const Icon = tab.icon
                  const isActive = activeTab === tab.key
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTab(tab.key as typeof activeTab)}
                      className={`flex items-center gap-2 rounded-full px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-primary text-primary-foreground shadow-[0_0_16px_rgba(234,179,8,0.45)] scale-[1.02]'
                          : 'text-foreground/75 hover:text-primary hover:bg-primary/10'
                      } ${deva}`}
                    >
                      <Icon className="size-4" />
                      <span>{t(tab.label)}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* TAB 1: RAMAYANA HISTORY & SCRIPTURAL CHRONICLES */}
            {activeTab === 'chronicles' && (
              <motion.div
                key="chronicles"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="grid gap-8 lg:grid-cols-12 items-start"
              >
                {/* Left: Narrative Text & Event Spotlight */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="rounded-3xl border border-border/60 bg-card/85 p-6 sm:p-8 backdrop-blur-md shadow-xl">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary font-deva">
                      {lang === 'en' ? 'Valmiki & Puranic Context' : 'शास्त्रीय एवं ऐतिहासिक संदर्भ'}
                    </span>
                    <h2 className={`mt-2 text-2xl sm:text-3xl font-extrabold text-foreground ${titleFont}`}>
                      {lang === 'en' ? 'The Vanvas Episode & Eternal Legacy' : 'श्रीराम वन गमन प्रसंग एवं पावन महत्त्व'}
                    </h2>
                    <div className="my-4 h-px w-20 bg-primary/40" />

                    <div className="space-y-4">
                      {place.historyAndScriptures.map((par, idx) => (
                        <p key={idx} className={`text-sm sm:text-base leading-relaxed text-foreground/90 ${deva}`}>
                          {t(par)}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Core Historic Event Card */}
                  <div className="rounded-3xl border border-primary/40 bg-primary/10 p-6 backdrop-blur-md">
                    <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider mb-2">
                      <Sparkles className="size-3.5" />
                      <span className={deva}>{lang === 'en' ? 'Key Historic Event' : 'प्रमुख रामायण प्रसंग'}</span>
                    </div>
                    <p className={`text-base font-semibold text-foreground ${deva}`}>
                      ✦ {t(place.ramayanaEvent)}
                    </p>
                  </div>
                </div>

                {/* Right: Visual Showcase Gallery */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-3xl border border-border/60 bg-card/85 p-6 backdrop-blur-md shadow-xl">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-mono flex items-center gap-2 mb-4">
                      <Layers className="size-3.5 text-primary" />
                      <span>VISUAL EXPEDITION ARCHIVES</span>
                    </span>

                    <div className="grid grid-cols-2 gap-3">
                      {place.gallery.map((imgUrl, i) => (
                        <div
                          key={i}
                          onClick={() => setSelectedGalleryImg(imgUrl)}
                          className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border/60 bg-black cursor-pointer"
                        >
                          <Image
                            src={imgUrl}
                            alt={`${t(place.name)} photo ${i + 1}`}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110 brightness-[0.8] group-hover:brightness-100"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                          <div className="absolute bottom-2 right-2 rounded-full bg-background/80 p-1.5 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity">
                            <Sparkles className="size-3 text-primary" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Geographic Details Box */}
                  <div className="rounded-2xl border border-border/60 bg-background/60 p-5 backdrop-blur-md flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-mono text-muted-foreground uppercase font-bold">
                        COORDINATES
                      </span>
                      <p className="font-mono text-sm font-bold text-primary mt-0.5">{place.coordinates}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-mono text-muted-foreground uppercase font-bold">REGION</span>
                      <p className={`text-xs font-bold text-foreground mt-0.5 ${deva}`}>
                        {place.region === 'north'
                          ? lang === 'en'
                            ? 'North India'
                            : 'उत्तर भारत'
                          : place.region === 'south'
                          ? lang === 'en'
                            ? 'South India'
                            : 'दक्षिण भारत'
                          : 'Sri Lanka'}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: KEY SHRINES & TEMPLES */}
            {activeTab === 'shrines' && (
              <motion.div
                key="shrines"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="text-center max-w-3xl mx-auto mb-10">
                  <span className="text-xs uppercase tracking-brand text-primary font-deva font-bold">
                    प्रमुख मन्दिर व दर्शनीय स्थल
                  </span>
                  <h2 className={`mt-2 text-3xl font-bold text-foreground ${titleFont}`}>
                    {lang === 'en' ? 'Sacred Temples & Historic Shrines' : 'पावन देवालय एवं दर्शनीय तीर्थ स्थल'}
                  </h2>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {place.keyShrines.map((shrine, idx) => (
                    <div
                      key={idx}
                      className="group flex flex-col rounded-3xl border border-border/60 bg-card/85 p-6 backdrop-blur-md shadow-lg transition-all hover:border-primary/60 hover:shadow-2xl hover:-translate-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex size-9 items-center justify-center rounded-xl border border-primary/40 bg-primary/15 text-primary">
                          <Landmark className="size-4" />
                        </div>
                        {shrine.timings && (
                          <span className="rounded-full border border-border/70 bg-background/80 px-2.5 py-0.5 text-[10px] font-mono text-muted-foreground">
                            {shrine.timings}
                          </span>
                        )}
                      </div>

                      <h3 className={`text-xl font-bold text-foreground group-hover:text-primary transition-colors ${titleFont}`}>
                        {t(shrine.name)}
                      </h3>

                      <p className={`mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground flex-1 ${deva}`}>
                        {t(shrine.description)}
                      </p>

                      <div className="mt-5 pt-3 border-t border-border/40 flex items-center justify-between text-xs font-semibold text-primary">
                        <span>✦ {lang === 'en' ? 'Sacred Darshan' : 'पावन दर्शन'}</span>
                        <Sparkles className="size-3.5 opacity-60 group-hover:opacity-100 group-hover:rotate-45 transition-all" />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB 3: SACRED RITUALS & TRADITIONS */}
            {activeTab === 'rituals' && (
              <motion.div
                key="rituals"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="max-w-4xl mx-auto space-y-6"
              >
                <div className="text-center mb-8">
                  <span className="text-xs uppercase tracking-brand text-primary font-deva font-bold">
                    आध्यात्मिक अनुष्ठान व परम्पराएं
                  </span>
                  <h2 className={`mt-2 text-3xl font-bold text-foreground ${titleFont}`}>
                    {lang === 'en' ? 'Living Traditions & Holy Rituals' : 'जीवंत परम्पराएँ, स्नान एवं अनुष्ठान'}
                  </h2>
                </div>

                <div className="rounded-3xl border border-primary/40 bg-card/85 p-6 sm:p-8 backdrop-blur-md shadow-xl space-y-4">
                  {place.ritualsAndPractices.map((ritual, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3.5 rounded-2xl border border-border/50 bg-background/60 p-4 transition-colors hover:border-primary/50"
                    >
                      <span className="flex size-7 items-center justify-center rounded-full bg-primary/20 text-primary font-mono text-xs font-bold shrink-0 mt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <p className={`text-sm sm:text-base font-semibold text-foreground ${deva}`}>
                          {t(ritual)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB 4: TRAVEL GUIDE & PILGRIMAGE ACCESS */}
            {activeTab === 'travel' && (
              <motion.div
                key="travel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="max-w-4xl mx-auto space-y-6"
              >
                <div className="text-center mb-8">
                  <span className="text-xs uppercase tracking-brand text-primary font-deva font-bold">
                    यात्रा निर्देश व सुलभता
                  </span>
                  <h2 className={`mt-2 text-3xl font-bold text-foreground ${titleFont}`}>
                    {lang === 'en' ? 'How to Reach & Best Pilgrimage Seasons' : 'यात्रा सुलभता एवं तीर्थ दर्शन मार्ग'}
                  </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-border/60 bg-card/85 p-6 backdrop-blur-md shadow-lg">
                    <div className="flex items-center gap-2.5 text-primary text-xs font-bold uppercase tracking-wider mb-2">
                      <Plane className="size-4" />
                      <span className={deva}>{lang === 'en' ? 'Nearest Airport' : 'निकटतम हवाई अड्डा'}</span>
                    </div>
                    <p className={`text-sm text-foreground/90 font-medium ${deva}`}>
                      {t(place.travelInfo.nearestAirport)}
                    </p>
                  </div>

                  <div className="rounded-3xl border border-border/60 bg-card/85 p-6 backdrop-blur-md shadow-lg">
                    <div className="flex items-center gap-2.5 text-primary text-xs font-bold uppercase tracking-wider mb-2">
                      <Train className="size-4" />
                      <span className={deva}>{lang === 'en' ? 'Nearest Railway' : 'निकटतम रेलवे स्टेशन'}</span>
                    </div>
                    <p className={`text-sm text-foreground/90 font-medium ${deva}`}>
                      {t(place.travelInfo.nearestRailway)}
                    </p>
                  </div>

                  <div className="rounded-3xl border border-border/60 bg-card/85 p-6 backdrop-blur-md shadow-lg">
                    <div className="flex items-center gap-2.5 text-primary text-xs font-bold uppercase tracking-wider mb-2">
                      <Car className="size-4" />
                      <span className={deva}>{lang === 'en' ? 'Road Connectivity' : 'सड़क मार्ग'}</span>
                    </div>
                    <p className={`text-sm text-foreground/90 font-medium ${deva}`}>
                      {t(place.travelInfo.byRoad)}
                    </p>
                  </div>

                  <div className="rounded-3xl border border-border/60 bg-card/85 p-6 backdrop-blur-md shadow-lg">
                    <div className="flex items-center gap-2.5 text-primary text-xs font-bold uppercase tracking-wider mb-2">
                      <Calendar className="size-4" />
                      <span className={deva}>{lang === 'en' ? 'Best Time to Visit' : 'दर्शन का सर्वोत्तम समय'}</span>
                    </div>
                    <p className={`text-sm text-foreground/90 font-medium ${deva}`}>
                      {t(place.travelInfo.bestTimeToVisit)}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. PREVIOUS / NEXT SACRED PLACE NAVIGATION CAROUSEL */}
        {/* ========================================================================= */}
        <section className="border-t border-border/40 bg-card/30 py-14 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                CONTINUE THE SACRED PILGRIMAGE TRAIL
              </span>
              <Link
                href="/places"
                className={`text-xs font-bold text-primary hover:underline ${deva}`}
              >
                {lang === 'en' ? 'View All 11 Places ➔' : 'समस्त ११ तीर्थ देखें ➔'}
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {/* Previous Place */}
              {prevPlace ? (
                <Link
                  href={`/places/${prevPlace.slug}`}
                  className="group flex items-center gap-4 rounded-3xl border border-border/60 bg-card/80 p-5 transition-all hover:border-primary/60 hover:shadow-xl hover:-translate-x-1"
                >
                  <div className="relative size-20 rounded-2xl overflow-hidden shrink-0 bg-black">
                    <Image
                      src={prevPlace.image}
                      alt={t(prevPlace.name)}
                      fill
                      className="object-cover transition-transform group-hover:scale-110 brightness-75"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase font-bold text-muted-foreground flex items-center gap-1">
                      <ArrowLeft className="size-3" />
                      <span>PREVIOUS SACRED TIRTHA</span>
                    </span>
                    <h4 className={`text-lg font-bold text-foreground group-hover:text-primary transition-colors ${titleFont}`}>
                      {t(prevPlace.name)}
                    </h4>
                    <p className={`text-xs text-muted-foreground line-clamp-1 ${deva}`}>
                      {t(prevPlace.epithet)}
                    </p>
                  </div>
                </Link>
              ) : (
                <div className="rounded-3xl border border-border/40 bg-card/40 p-5 flex items-center justify-center text-xs text-muted-foreground font-mono">
                  ✦ STARTING POINT OF VANVAS (AYODHYA DHAM)
                </div>
              )}

              {/* Next Place */}
              {nextPlace ? (
                <Link
                  href={`/places/${nextPlace.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-3xl border border-border/60 bg-card/80 p-5 transition-all hover:border-primary/60 hover:shadow-xl hover:translate-x-1 text-right"
                >
                  <div>
                    <span className="text-[10px] font-mono uppercase font-bold text-muted-foreground flex items-center justify-end gap-1">
                      <span>NEXT SACRED TIRTHA</span>
                      <ArrowRight className="size-3" />
                    </span>
                    <h4 className={`text-lg font-bold text-foreground group-hover:text-primary transition-colors ${titleFont}`}>
                      {t(nextPlace.name)}
                    </h4>
                    <p className={`text-xs text-muted-foreground line-clamp-1 ${deva}`}>
                      {t(nextPlace.epithet)}
                    </p>
                  </div>
                  <div className="relative size-20 rounded-2xl overflow-hidden shrink-0 bg-black">
                    <Image
                      src={nextPlace.image}
                      alt={t(nextPlace.name)}
                      fill
                      className="object-cover transition-transform group-hover:scale-110 brightness-75"
                    />
                  </div>
                </Link>
              ) : (
                <div className="rounded-3xl border border-border/40 bg-card/40 p-5 flex items-center justify-center text-xs text-muted-foreground font-mono">
                  ✦ CULMINATION OF EXPEDITION (SRI LANKA)
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Shloka Generator Studio Modal */}
        <ShlokaGeneratorModal
          isOpen={isGeneratorOpen}
          onClose={() => setIsGeneratorOpen(false)}
          initialShloka={{
            shloka: t(place.shloka.text),
            translation: t(place.shloka.translation),
            source: t(place.shloka.source),
            tag: t(place.name),
          }}
        />

        {/* Lightbox / Gallery Image Modal */}
        <AnimatePresence>
          {selectedGalleryImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedGalleryImg(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md cursor-pointer"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-h-[85vh] max-w-4xl w-full aspect-[4/3] rounded-3xl overflow-hidden border border-primary/50 shadow-2xl"
              >
                <Image
                  src={selectedGalleryImg}
                  alt={t(place.name)}
                  fill
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <SiteFooter />
    </>
  )
}
