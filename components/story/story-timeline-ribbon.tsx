'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'
import { storySteps } from '@/lib/story-data'

export const CHAPTER_SHORT_TITLES: { hi: string; en: string; sa: string }[] = [
  { hi: 'अयोध्या धाम', en: 'Ayodhya Dham', sa: 'अयोध्यावैभवम्' },
  { hi: 'कैकेयी वरदान', en: 'Kaikeyi Boons', sa: 'कैकेयीवरदानम्' },
  { hi: 'वनवास स्वीकार', en: 'Accepting Exile', sa: 'वनवासस्वीकारः' },
  { hi: 'कौशल्या संवाद', en: 'Mata Kaushalya', sa: 'कौशल्यासंवादः' },
  { hi: 'सीता संकल्प', en: 'Sita’s Resolve', sa: 'सीतासङ्कल्पः' },
  { hi: 'लक्ष्मण निष्ठा', en: 'Lakshman Vow', sa: 'लक्ष्मणनिष्ठा' },
  { hi: 'महाप्रस्थान', en: 'The Departure', sa: 'महाप्रस्थानम्' },
  { hi: 'तमसा व सुमन्त्र', en: 'Tamasa & Sumantra', sa: 'तमसातटः' },
  { hi: 'निषादराज गुह', en: 'Nishadraj Guha', sa: 'निषादराजमिलनम्' },
  { hi: 'केवट गंगा पार', en: 'Kewat Crossing', sa: 'केवटभक्तिः' },
  { hi: 'प्रयागराज संगम', en: 'Prayagraj Sangam', sa: 'प्रयागराजः' },
  { hi: 'चित्रकूट पर्णकुटी', en: 'Chitrakoot Cottage', sa: 'चित्रकूटपर्णकुटी' },
  { hi: 'भरत-मिलाप', en: 'Bharat Reunion', sa: 'भरतमिलापः' },
  { hi: 'दण्डकारण्य ऋषि', en: 'Dandakaranya Sages', sa: 'दण्डकारण्यम्' },
  { hi: 'पंचवटी व जटायु', en: 'Panchavati & Jatayu', sa: 'पञ्चवटी-जटायुः' },
  { hi: 'लंका विजय व वापसी', en: 'Victory & Return', sa: 'रामराज्यम्' },
]

interface StoryTimelineRibbonProps {
  activeIndex: number
  onSelectStep: (index: number) => void
  isAutoPlaying: boolean
  autoProgress: number
}

export function StoryTimelineRibbon({
  activeIndex,
  onSelectStep,
  isAutoPlaying,
  autoProgress,
}: StoryTimelineRibbonProps) {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'

  const ribbonRef = useRef<HTMLDivElement | null>(null)
  const activeBtnRef = useRef<HTMLButtonElement | null>(null)

  // Smoothly scroll the active chapter pill into the center of the ribbon
  useEffect(() => {
    if (activeBtnRef.current && ribbonRef.current) {
      const container = ribbonRef.current
      const button = activeBtnRef.current
      const scrollLeft =
        button.offsetLeft - container.offsetWidth / 2 + button.offsetWidth / 2
      container.scrollTo({ left: scrollLeft, behavior: 'smooth' })
    }
  }, [activeIndex])

  const scrollRibbon = (offset: number) => {
    if (ribbonRef.current) {
      ribbonRef.current.scrollBy({ left: offset, behavior: 'smooth' })
    }
  }

  const currentStep = storySteps[activeIndex] || storySteps[0]

  return (
    <div className="mb-8">
      {/* Chapter Step Counter & Title Heading */}
      <div className="flex items-center justify-between mb-2 text-xs font-semibold">
        <span className={`text-primary flex items-center gap-1.5 ${deva}`}>
          <span className="flex size-2 rounded-full bg-primary animate-ping" />
          {lang === 'en' ? `Step ${currentStep.stepNumber} of 16` : lang === 'sa' ? `चरणम् ${currentStep.stepNumber} / १६` : `चरण ${currentStep.stepNumber} का 16`}
        </span>
        <span className={`text-muted-foreground font-medium text-right max-w-md truncate ${deva}`}>
          {t(currentStep.title)}
        </span>
      </div>

      {/* Laser Progress Track with Autoplay Runner */}
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-secondary/60">
        <motion.div
          className="absolute left-0 top-0 h-full bg-gradient-to-r from-amber-500 via-primary to-yellow-300 shadow-[0_0_12px_var(--gold)]"
          style={{ width: `${((activeIndex + 1) / storySteps.length) * 100}%` }}
        />
        {isAutoPlaying && (
          <motion.div
            className="absolute left-0 top-0 h-full bg-white/40"
            style={{ width: `${autoProgress}%` }}
          />
        )}
      </div>

      {/* Horizontal Scroll Chapter Navigator */}
      <div className="relative mt-3 flex items-center">
        <button
          type="button"
          onClick={() => scrollRibbon(-200)}
          aria-label="Scroll Left"
          className="hidden sm:flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-card/80 text-primary hover:bg-primary hover:text-primary-foreground transition-all mr-1 shadow-md"
        >
          <ChevronLeft className="size-3.5" />
        </button>

        <div
          ref={ribbonRef}
          className="flex flex-1 gap-2 overflow-x-auto py-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {storySteps.map((step, idx) => {
            const isActive = idx === activeIndex
            const shortTitle = CHAPTER_SHORT_TITLES[idx] || {
              hi: step.stepNumber,
              en: step.stepNumber,
              sa: step.stepNumber,
            }
            return (
              <button
                key={step.id}
                ref={isActive ? activeBtnRef : null}
                type="button"
                onClick={() => onSelectStep(idx)}
                className={`group relative flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all duration-300 ${
                  isActive
                    ? 'border border-primary bg-primary text-primary-foreground font-bold shadow-[0_0_14px_rgba(234,179,8,0.5)] scale-105'
                    : 'border border-border/50 bg-card/60 text-foreground/75 hover:border-primary/50 hover:text-primary hover:bg-card'
                }`}
              >
                <span className="font-mono text-[10px] opacity-80">{step.stepNumber}</span>
                <span className={`text-[11px] whitespace-nowrap ${deva}`}>
                  {lang === 'en' ? shortTitle.en : lang === 'sa' ? shortTitle.sa : shortTitle.hi}
                </span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollRibbon(200)}
          aria-label="Scroll Right"
          className="hidden sm:flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-card/80 text-primary hover:bg-primary hover:text-primary-foreground transition-all ml-1 shadow-md"
        >
          <ChevronRight className="size-3.5" />
        </button>
      </div>
    </div>
  )
}
