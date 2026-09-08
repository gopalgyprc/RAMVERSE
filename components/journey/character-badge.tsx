'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, User } from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'

export interface CharacterInfo {
  name: LangText
  epithet: LangText
  description?: LangText
}

export function CharacterBadge({ character }: { character: CharacterInfo }) {
  const { t, lang } = useLang()
  const [isOpen, setIsOpen] = useState(false)
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onClick={() => setIsOpen((v) => !v)}
    >
      <button
        type="button"
        className="group flex items-center gap-1.5 rounded-full border border-primary/40 bg-card/60 px-3 py-1 text-xs text-foreground/90 backdrop-blur-md transition-all hover:border-primary hover:bg-primary/15 hover:shadow-[0_0_12px_rgba(234,179,8,0.35)]"
      >
        <Sparkles className="size-3 text-primary transition-transform group-hover:rotate-45" />
        <span className={`font-semibold ${deva}`}>{t(character.name)}</span>
        <span className="text-[10px] text-muted-foreground">•</span>
        <span className={`text-[11px] text-primary/90 font-medium ${deva}`}>
          {t(character.epithet)}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full left-1/2 z-50 mb-2 w-56 -translate-x-1/2 rounded-xl border border-primary/50 bg-background/95 p-3 shadow-2xl backdrop-blur-md pointer-events-none"
          >
            <div className="flex items-center gap-2 border-b border-border/60 pb-1.5 mb-1.5">
              <div className="flex size-5 items-center justify-center rounded-full bg-primary/20 text-primary">
                <User className="size-3" />
              </div>
              <div>
                <p className={`text-xs font-bold text-primary ${deva}`}>
                  {t(character.name)}
                </p>
                <p className={`text-[10px] text-muted-foreground ${deva}`}>
                  {t(character.epithet)}
                </p>
              </div>
            </div>
            {character.description && (
              <p className={`text-[11px] leading-relaxed text-foreground/80 ${deva}`}>
                {t(character.description)}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
