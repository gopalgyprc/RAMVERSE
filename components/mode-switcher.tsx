'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, Compass } from 'lucide-react'
import { useLang } from '@/components/language-provider'
import { ui } from '@/lib/i18n'

export function ModeSwitcher({ className }: { className?: string }) {
  const { t, lang } = useLang()
  const pathname = usePathname()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'

  const isStoryPage = pathname?.includes('/story')
  const isJourneyPage = pathname === '/journey' || pathname === '/'

  return (
    <div
      className={`inline-flex items-center rounded-full border border-border/80 bg-background/70 p-1 backdrop-blur-md shadow-inner ${
        className ?? ''
      }`}
      role="group"
      aria-label="Experience Mode Switcher"
    >
      <Link
        href="/story-experience"
        className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
          isStoryPage
            ? 'bg-primary text-primary-foreground shadow-[0_0_12px_rgba(234,179,8,0.4)]'
            : 'text-foreground/75 hover:text-primary hover:bg-primary/10'
        } ${deva}`}
      >
        <BookOpen className="size-3.5" strokeWidth={1.75} />
        <span>{t(ui.modes.story)}</span>
      </Link>

      <Link
        href="/journey"
        className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
          isJourneyPage
            ? 'bg-primary text-primary-foreground shadow-[0_0_12px_rgba(234,179,8,0.4)]'
            : 'text-foreground/75 hover:text-primary hover:bg-primary/10'
        } ${deva}`}
      >
        <Compass className="size-3.5" strokeWidth={1.75} />
        <span>{t(ui.modes.journey)}</span>
      </Link>
    </div>
  )
}
