'use client'

import { BookOpen, Sparkles } from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'
import type { DharmicLesson } from '@/lib/story-dharmic-lessons'

interface DharmicLessonCardProps {
  lesson?: DharmicLesson
}

export function DharmicLessonCard({ lesson }: DharmicLessonCardProps) {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'

  if (!lesson) return null

  return (
    <div className="rounded-2xl border border-primary/30 bg-primary/10 p-4 sm:p-5 shadow-lg backdrop-blur-md relative overflow-hidden">
      <div className="flex items-center gap-2 mb-2 text-xs font-bold text-amber-300 uppercase tracking-wider">
        <BookOpen className="size-3.5 text-primary" />
        <span>{lang === 'en' ? 'Dharmic Lesson & Life Wisdom' : 'धर्म संदेश एवं जीवन दर्शन'}</span>
        <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] text-primary font-semibold">
          {t(lesson.title)}
        </span>
      </div>
      <p className={`text-xs sm:text-sm text-foreground/90 leading-relaxed font-normal ${deva}`}>
        {t(lesson.body)}
      </p>
    </div>
  )
}
