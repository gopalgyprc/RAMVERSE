'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Sparkles, ArrowRight, Layers } from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'
import { storySteps, type StoryStep } from '@/lib/story-data'

interface StoryGalleryViewProps {
  activeIndex: number
  onSelectStep: (index: number) => void
  onSwitchToStage: () => void
}

export function StoryGalleryView({
  activeIndex,
  onSelectStep,
  onSwitchToStage,
}: StoryGalleryViewProps) {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  const [activeFilter, setActiveFilter] = useState<'all' | 'ayodhya' | 'aranya' | 'yuddha'>('all')

  const filteredSteps = storySteps.filter((step, idx) => {
    if (activeFilter === 'ayodhya') return idx <= 12
    if (activeFilter === 'aranya') return idx === 13 || idx === 14
    if (activeFilter === 'yuddha') return idx === 15
    return true
  })

  return (
    <div className="space-y-6">
      {/* Filter Tabs Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/30 bg-card/60 p-3 sm:p-4 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <Layers className="size-4 text-primary" />
          <span className={`text-xs font-bold text-primary uppercase tracking-wider ${deva}`}>
            {lang === 'en' ? '16 Chapters Gallery' : 'सम्पूर्ण 16 प्रसंग दर्शन'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', hi: 'सभी 16 प्रसंग', en: 'All 16 Chapters', sa: 'सर्वे प्रसङ्गाः' },
            { id: 'ayodhya', hi: 'अयोध्या काण्ड (1-13)', en: 'Ayodhya (1-13)', sa: 'अयोध्याकाण्डम्' },
            { id: 'aranya', hi: 'अरण्य काण्ड (14-15)', en: 'Aranya (14-15)', sa: 'अरण्यकाण्डम्' },
            { id: 'yuddha', hi: 'युद्ध व विजय (16)', en: 'Yuddha & Victory (16)', sa: 'युद्धकाण्डम्' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id as typeof activeFilter)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                activeFilter === tab.id
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-foreground/75 hover:text-primary hover:bg-card/60'
              } ${deva}`}
            >
              {lang === 'en' ? tab.en : lang === 'sa' ? tab.sa : tab.hi}
            </button>
          ))}
        </div>
      </div>

      {/* 16 Chapters Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredSteps.map((step) => {
          const originalIndex = storySteps.findIndex((s) => s.id === step.id)
          const isSelected = originalIndex === activeIndex

          return (
            <motion.div
              key={step.id}
              whileHover={{ y: -6 }}
              onClick={() => {
                onSelectStep(originalIndex)
                onSwitchToStage()
              }}
              className={`group cursor-pointer overflow-hidden rounded-3xl border transition-all duration-300 ${
                isSelected
                  ? 'border-2 border-primary bg-card/90 shadow-[0_0_30px_rgba(234,179,8,0.3)] ring-2 ring-primary/40'
                  : 'border-border/60 bg-card/60 hover:border-primary/60 hover:bg-card/90 shadow-md'
              }`}
            >
              {/* Thumbnail Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <Image
                  src={step.image}
                  alt={t(step.title)}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 brightness-[0.85] group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

                {/* Step badge */}
                <div className="absolute left-3 top-3 flex size-7 items-center justify-center rounded-xl bg-black/80 font-mono text-xs font-bold text-primary border border-primary/40 backdrop-blur">
                  {step.stepNumber}
                </div>

                {isSelected && (
                  <div className="absolute right-3 top-3 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground shadow-md">
                    Active
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5">
                <div className="flex items-center gap-1.5 text-[11px] text-primary/90 font-semibold mb-1">
                  <MapPin className="size-3 text-primary" />
                  <span className={`truncate ${deva}`}>{t(step.location).split(',')[0]}</span>
                </div>

                <h3
                  className={`text-base font-bold text-foreground line-clamp-2 group-hover:text-primary transition-colors ${titleFont}`}
                >
                  {t(step.title)}
                </h3>

                <p className={`mt-1.5 text-xs text-muted-foreground line-clamp-2 ${deva}`}>
                  {t(step.subtitle)}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-3">
                  <span className={`text-[11px] font-semibold text-primary/80 ${deva}`}>
                    {step.keyThemes[0] ? `✦ ${t(step.keyThemes[0])}` : ''}
                  </span>

                  <div className="flex size-7 items-center justify-center rounded-full bg-primary/15 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <ArrowRight className="size-3.5" />
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
