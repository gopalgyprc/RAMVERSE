'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Copy, Check, Volume2, Image as ImageIcon } from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'
import { ShlokaGeneratorModal } from '@/components/ui/shloka-generator-modal'
import type { StoryQuote } from '@/lib/story-data'

interface StoryShlokaCardProps {
  quote?: StoryQuote
  stepNumber: string
}

export function StoryShlokaCard({ quote, stepNumber }: StoryShlokaCardProps) {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'

  const [copied, setCopied] = useState(false)
  const [isChanting, setIsChanting] = useState(false)
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false)

  if (!quote) return null

  const handleCopy = async () => {
    const textToCopy = `${t(quote.text)}\n— ${t(quote.source)}`
    try {
      await navigator.clipboard.writeText(textToCopy)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      // Fallback
    }
  }

  // Synthesize a sacred temple bell / chime ring using Web Audio API
  const playSacredBell = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new AudioCtx()
      if (ctx.state === 'suspended') ctx.resume()

      setIsChanting(true)
      const now = ctx.currentTime

      // Harmonics for a rich Tibetan / Vedic singing bowl tone
      const fundamental = 216 // A3 resonant sacred tuning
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
      <div className="mt-5 rounded-3xl border border-primary/40 bg-gradient-to-br from-amber-500/10 via-card/90 to-amber-900/15 p-5 sm:p-6 shadow-[0_4px_30px_rgba(0,0,0,0.3)] backdrop-blur-xl relative overflow-hidden group">
        {/* Decorative subtle Sanskrit watermark */}
        <div className="absolute right-4 top-2 text-7xl font-deva text-primary/[0.04] select-none pointer-events-none">
          ॐ
        </div>

        {/* Glow pulse corner */}
        <div className="absolute -top-10 -right-10 size-28 bg-primary/20 rounded-full blur-2xl pointer-events-none" />

        {/* Header Bar */}
        <div className="flex items-center justify-between gap-3 mb-3 border-b border-primary/20 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-primary/20 text-primary text-xs">
              ✦
            </span>
            <span className={`text-[11px] uppercase tracking-widest text-primary font-bold ${deva}`}>
              {lang === 'en'
                ? 'Sacred Verse / Dialogue'
                : lang === 'sa'
                ? 'पावनश्लोकः / संवादः'
                : 'पावन श्लोक एवं संवाद'}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Generate Wallpaper Card Button */}
            <button
              type="button"
              onClick={() => setIsGeneratorOpen(true)}
              title={lang === 'en' ? 'Create HD Shloka Wallpaper' : 'श्लोक वॉलपेपर बनाएं'}
              className="flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground shadow-sm"
            >
              <ImageIcon className="size-3" />
              <span className="font-mono">{lang === 'en' ? 'Card' : 'कार्ड'}</span>
            </button>

            {/* Play Temple Chime Button */}
            <button
              type="button"
              onClick={playSacredBell}
              title={lang === 'en' ? 'Play Sacred Bell Sound' : 'पवित्र मन्दिर घंटी नाद'}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all border ${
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

            {/* Copy Shloka Button */}
            <button
              type="button"
              onClick={handleCopy}
              title={lang === 'en' ? 'Copy Shloka' : 'श्लोक कॉपी करें'}
              className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-background/50 px-2.5 py-1 text-[11px] font-semibold text-foreground/80 transition-all hover:border-primary hover:text-primary"
            >
              {copied ? (
                <>
                  <Check className="size-3 text-emerald-400 animate-scale" />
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

        {/* Sacred Verse Text */}
        <blockquote className="relative my-3 pl-4 border-l-2 border-primary/60">
          <p
            className={`text-base sm:text-lg font-bold leading-relaxed text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-yellow-200 to-amber-300 drop-shadow-[0_2px_10px_rgba(234,179,8,0.2)] ${
              lang === 'en' ? 'font-serif' : 'font-deva'
            }`}
          >
            {t(quote.text)}
          </p>
          <p className={`mt-2 text-right text-xs text-muted-foreground font-semibold ${deva}`}>
            — {t(quote.source)}
          </p>
        </blockquote>
      </div>

      {/* Shloka Generator Studio Modal */}
      <ShlokaGeneratorModal
        isOpen={isGeneratorOpen}
        onClose={() => setIsGeneratorOpen(false)}
        initialShloka={{
          shloka: t(quote.text),
          source: t(quote.source),
        }}
      />
    </>
  )
}
