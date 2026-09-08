'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Volume2, VolumeX, ChevronLeft, ChevronRight, Compass, Quote, Image as ImageIcon } from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'
import { ShlokaGeneratorModal } from '@/components/ui/shloka-generator-modal'
import { Reveal } from '@/components/reveal'
import { ForestParticles } from '@/components/journey/forest-particles'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

interface SacredQuoteItem {
  id: string
  quote: LangText
  author: LangText
  theme: LangText
}

const QUOTES: SacredQuoteItem[] = [
  {
    id: 'inner-journey',
    quote: T(
      '“स्थान भले ही मानचित्र पर हों, किन्तु वास्तविक यात्रा अंतर्मन में घटित होती है।”',
      '“The places may be on a map, but the real journey happens within.”',
      '“स्थानानि मानचित्रे भवेयुः, किन्तु यथार्था यात्रा अन्तःकरणे एव सिद्ध्यति।”',
    ),
    author: T('रामवर्स अनुसंधान यात्रा डायरी', 'RAMVERSE Expedition Journal', 'रामवर्स-अनुसन्धान-पत्रिका'),
    theme: T('अंतर्यात्रा • The Inner Pilgrimage', 'The Inner Pilgrimage', 'अन्तर्यात्रा'),
  },
  {
    id: 'dharma-embodiment',
    quote: T(
      '“रामो विग्रहवान् धर्मः साधुः सत्यपराक्रमः। राजा सर्वस्य लोकस्य देवानां मघवानिव॥”',
      '“Shri Ram is the living embodiment of Dharma, of truth, and unyielding virtue—cherished by all realms like Indra among celestials.”',
      '“रामो विग्रहवान् धर्मः साधुः सत्यपराक्रमः। राजा सर्वस्य लोकस्य देवानां मघवानिव॥”',
    ),
    author: T('महर्षि वाल्मीकि, अरण्यकाण्ड ३७.१३', 'Maharshi Valmiki, Aranya Kanda 37.13', 'वाल्मीकिरामायणम्, अरण्यकाण्डम् ३७.१३'),
    theme: T('धर्म का मूर्त रूप • Dharma Embodied', 'Dharma Embodied', 'धर्मस्वरूपम्'),
  },
  {
    id: 'universal-unity',
    quote: T(
      '“राजमहलों के स्वर्ण से लेकर वनवासियों के आलिंगन तक — श्री राम ने भारत की आत्मा को प्रेम और समरसता के अखंड सूत्र में पिरोया।”',
      '“From the golden palaces of Ayodhya to the humble embraces of forest dwellers — Shri Ram united the soul of the subcontinent in unbreakable fraternity.”',
      '“राजप्रासादात् आरभ्य वनवासिनाम् आलिङ्गनं यावत् — श्रीरामेण भारतभूमिः प्रेम्णा समरसतायाः सूत्रेण बद्धा।”',
    ),
    author: T('सांस्कृतिक एकात्मता दर्शन', 'Cultural Unity & Living Heritage', 'सांस्कृतिकैकात्मतादर्शनम्'),
    theme: T('सामाजिक समरसता • Universal Brotherhood', 'Universal Brotherhood', 'सामाजिकसमरसता'),
  },
]

export function QuoteSection({
  quote,
  image,
}: {
  quote?: LangText
  image?: string
}) {
  const { t, lang } = useLang()
  const font = lang === 'en' ? 'font-serif' : 'font-deva'
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'

  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false)
  const audioCtxRef = useRef<AudioContext | null>(null)

  const currentQuote = QUOTES[activeQuoteIndex]

  // Synthesize a soothing meditative ambient reflection tone
  const toggleAudio = () => {
    if (!isPlayingAudio) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
        if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx()
        const ctx = audioCtxRef.current
        if (ctx.state === 'suspended') ctx.resume()

        const master = ctx.createGain()
        master.gain.setValueAtTime(0.01, ctx.currentTime)
        master.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 2.5)
        master.connect(ctx.destination)

        // 432 Hz Pythagorean Golden Harmony Tuning
        const frequencies = [216, 324, 432, 648]
        frequencies.forEach((freq, idx) => {
          const osc = ctx.createOscillator()
          const gain = ctx.createGain()
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle'
          osc.frequency.setValueAtTime(freq, ctx.currentTime)
          gain.gain.setValueAtTime(0.2 / (idx + 1), ctx.currentTime)
          osc.connect(gain)
          gain.connect(master)
          osc.start()
        })
        setIsPlayingAudio(true)
      } catch {
        setIsPlayingAudio(!isPlayingAudio)
      }
    } else {
      if (audioCtxRef.current) {
        audioCtxRef.current.close()
        audioCtxRef.current = null
      }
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

  const nextQuote = () => setActiveQuoteIndex((prev) => (prev + 1) % QUOTES.length)
  const prevQuote = () => setActiveQuoteIndex((prev) => (prev - 1 + QUOTES.length) % QUOTES.length)

  return (
    <>
      <section className="relative overflow-hidden border-y border-primary/30 py-24 sm:py-32 lg:py-40 bg-black text-foreground">
        {/* 1. CINEMATIC BACKGROUND IMAGE WITH KEN BURNS ZOOM */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src={image || '/images/quote-cliff.png'}
            alt="Pilgrim reflecting on mountain ledge at sunrise"
            fill
            priority
            className="object-cover object-center brightness-[0.38] contrast-[1.15] scale-105 transition-transform duration-[20s] ease-out hover:scale-110"
          />
          {/* Deep Dark Vignette + Radial Gold Glow */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-black/60 to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-black/50 to-black/90" />
        </div>

        {/* 2. SACRED GOLDEN PARTICLES */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <ForestParticles atmosphere="sunset" intensity={20} />
        </div>

        {/* 3. REVOLVING SACRED MANDALA HALO IN CENTER */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[420px] sm:size-[560px] opacity-20 pointer-events-none z-0">
          <div className="size-full rounded-full border border-primary/30 animate-[spin_80s_linear_infinite]" />
          <div className="absolute inset-8 rounded-full border border-dashed border-primary/20 animate-[spin_50s_linear_infinite_reverse]" />
          <div className="absolute inset-20 rounded-full bg-gradient-to-tr from-amber-500/10 via-primary/10 to-transparent blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 text-center">
          {/* Top Tag & Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-1.5 text-xs text-primary backdrop-blur-md shadow-[0_0_15px_rgba(234,179,8,0.2)]">
              <Sparkles className="size-3.5 animate-pulse text-primary" />
              <span className={deva}>{t(currentQuote.theme)}</span>
            </div>

            {/* 432Hz Drone */}
            <button
              type="button"
              onClick={toggleAudio}
              title="Toggle 432Hz Meditative Harmony"
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md transition-all border ${
                isPlayingAudio
                  ? 'border-primary bg-primary/20 text-primary shadow-[0_0_15px_rgba(234,179,8,0.4)]'
                  : 'border-border/60 bg-black/40 text-muted-foreground hover:border-primary/60 hover:text-white'
              }`}
            >
              {isPlayingAudio ? (
                <>
                  <Volume2 className="size-3.5 text-primary animate-pulse" />
                  <span className="font-mono text-[11px] text-primary">432Hz Drone</span>
                </>
              ) : (
                <>
                  <VolumeX className="size-3.5 text-muted-foreground" />
                  <span className="font-mono text-[11px]">Play Reflection</span>
                </>
              )}
            </button>

            {/* Generate Wallpaper / Card Studio */}
            <button
              type="button"
              onClick={() => setIsGeneratorOpen(true)}
              title="Generate Shloka Wallpaper Card"
              className="flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md transition-all border border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground shadow-sm"
            >
              <ImageIcon className="size-3.5" />
              <span>{lang === 'en' ? 'Create Wallpaper' : 'कार्ड बनाएं'}</span>
            </button>
          </div>

          {/* Center Illuminated Quote Icon */}
          <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-2xl border border-primary/50 bg-primary/15 text-primary shadow-[0_0_24px_rgba(234,179,8,0.3)]">
            <Quote className="size-7 rotate-180 text-primary" />
          </div>

          {/* Quote Content with Smooth Transition */}
          <div className="min-h-[160px] sm:min-h-[140px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuote.id}
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.98 }}
                transition={{ duration: 0.4 }}
              >
                <blockquote className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-relaxed text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400 drop-shadow-[0_2px_16px_rgba(234,179,8,0.35)] ${font}`}>
                  {t(currentQuote.quote)}
                </blockquote>

                <p className={`mt-4 text-xs sm:text-sm font-bold tracking-wider text-amber-300/90 uppercase ${deva}`}>
                  — {t(currentQuote.author)}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Decorative Golden Mandala Hairline */}
          <div className="mx-auto my-8 flex items-center justify-center gap-3">
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-primary to-transparent" />
            <span className="text-primary text-xs">✦ ❖ ✦</span>
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-primary to-transparent" />
          </div>

          {/* Quote Carousel Controls & Indicators */}
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prevQuote}
              aria-label="Previous Quote"
              className="flex size-9 items-center justify-center rounded-full border border-primary/40 bg-card/60 text-primary hover:bg-primary hover:text-primary-foreground transition-all shadow-md active:scale-95"
            >
              <ChevronLeft className="size-4" />
            </button>

            <div className="flex items-center gap-2">
              {QUOTES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveQuoteIndex(i)}
                  aria-label={`Go to quote ${i + 1}`}
                  className={`size-2.5 rounded-full transition-all ${
                    i === activeQuoteIndex
                      ? 'scale-125 bg-primary shadow-[0_0_10px_rgba(234,179,8,0.8)]'
                      : 'bg-white/20 hover:bg-primary/50'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextQuote}
              aria-label="Next Quote"
              className="flex size-9 items-center justify-center rounded-full border border-primary/40 bg-card/60 text-primary hover:bg-primary hover:text-primary-foreground transition-all shadow-md active:scale-95"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Shloka Generator Studio Modal */}
      <ShlokaGeneratorModal
        isOpen={isGeneratorOpen}
        onClose={() => setIsGeneratorOpen(false)}
        initialShloka={{
          shloka: t(currentQuote.quote),
          source: t(currentQuote.author),
        }}
      />
    </>
  )
}
