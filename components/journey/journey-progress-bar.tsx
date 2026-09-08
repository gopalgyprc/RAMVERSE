'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Compass, MapPin } from 'lucide-react'
import { useLang } from '@/components/language-provider'
import { JOURNEY_SCENES } from './journey-data'

export function JourneyProgressBar() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'

  const [activeSceneId, setActiveSceneId] = useState<string>('scene-01')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = Math.min(100, Math.max(0, (scrollY / docHeight) * 100))
      setScrollProgress(progress)

      // Show after scrolling past top hero (250px)
      setIsVisible(scrollY > 250)

      // Find current scene in viewport
      for (const scene of JOURNEY_SCENES) {
        const el = document.getElementById(scene.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.2) {
            setActiveSceneId(scene.id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToScene = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  if (!isVisible) return null

  return (
    <motion.aside
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.5 }}
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end xl:flex select-none"
      aria-label="Journey Progress Navigation"
    >
      <div className="rounded-2xl border border-primary/30 bg-background/80 p-3.5 backdrop-blur-xl shadow-2xl shadow-black/70">
        <div className="flex items-center justify-between gap-2 border-b border-border/40 pb-2 mb-3">
          <div className="flex items-center gap-1.5 text-primary text-[11px] font-bold">
            <Compass className="size-3.5 animate-spin [animation-duration:15s]" />
            <span className={deva}>{lang === 'en' ? 'Path' : 'वन गमन पथ'}</span>
          </div>
          <span className="font-mono text-[10px] text-muted-foreground font-semibold">
            {Math.round(scrollProgress)}%
          </span>
        </div>

        {/* Vertical Nodes List */}
        <div className="relative flex flex-col gap-2.5">
          {/* Background Connecting Line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-border/60" />
          <motion.div
            className="absolute left-[7px] top-2 w-0.5 bg-primary shadow-[0_0_8px_var(--gold)]"
            style={{ height: `${scrollProgress}%` }}
          />

          {JOURNEY_SCENES.map((scene) => {
            const isActive = activeSceneId === scene.id
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => scrollToScene(scene.id)}
                className="group flex items-center gap-2.5 text-left text-xs transition-all"
              >
                <div className="relative z-10 flex size-4 items-center justify-center">
                  <span
                    className={`size-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'scale-150 bg-primary shadow-[0_0_10px_var(--gold)]'
                        : 'bg-muted-foreground/40 group-hover:bg-primary/70 group-hover:scale-125'
                    }`}
                  />
                </div>

                <div className="flex items-center gap-1.5">
                  <span
                    className={`font-mono text-[10px] transition-colors ${
                      isActive ? 'text-primary font-bold' : 'text-muted-foreground/60'
                    }`}
                  >
                    {scene.num}
                  </span>
                  <span
                    className={`max-w-[110px] truncate text-[11px] transition-colors ${
                      isActive
                        ? 'text-primary font-bold drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]'
                        : 'text-muted-foreground/70 group-hover:text-foreground'
                    } ${deva}`}
                  >
                    {t(scene.location).split(',')[0]}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </motion.aside>
  )
}
