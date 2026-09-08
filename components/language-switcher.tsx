'use client'

import { useState, useRef, useEffect } from 'react'
import { Check, ChevronDown, Globe } from 'lucide-react'
import { useLang, type Lang } from '@/components/language-provider'

const OPTIONS: { value: Lang; label: string; short: string; sub: string }[] = [
  { value: 'hi', label: 'हिन्दी', short: 'हिं', sub: 'Hindi' },
  { value: 'en', label: 'English', short: 'EN', sub: 'English' },
  { value: 'sa', label: 'संस्कृतम्', short: 'संस्', sub: 'Sanskrit' },
]

export function LanguageSwitcher() {
  const { lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const active = OPTIONS.find((o) => o.value === lang) ?? OPTIONS[0]

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative z-50">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur transition-all ${
          open
            ? 'border-primary bg-primary/20 text-primary shadow-[0_0_12px_rgba(234,179,8,0.3)]'
            : 'border-border/80 bg-background/60 text-foreground/85 hover:border-primary/60 hover:text-primary'
        }`}
      >
        <Globe className="size-3.5 text-primary" strokeWidth={1.5} />
        <span className={lang === 'en' ? 'font-sans font-semibold' : 'font-deva font-semibold'}>
          {active.label}
        </span>
        <ChevronDown
          className={`size-3 transition-transform duration-200 ${open ? 'rotate-180 text-primary' : 'text-muted-foreground'}`}
          strokeWidth={1.75}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full pt-1.5 z-50">
          <ul
            role="listbox"
            aria-label="Select Language"
            className="w-44 overflow-hidden rounded-2xl border border-primary/40 bg-popover/95 p-1.5 shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150"
          >
            {OPTIONS.map((o) => {
              const isSelected = o.value === lang
              return (
                <li key={o.value}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setLang(o.value)
                      setOpen(false)
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-all ${
                      isSelected
                        ? 'bg-primary/20 text-primary font-medium shadow-sm'
                        : 'text-foreground/80 hover:bg-primary/10 hover:text-primary'
                    }`}
                  >
                    <div className="flex flex-col items-start leading-tight">
                      <span className={o.value === 'en' ? 'font-sans text-sm font-semibold' : 'font-deva text-sm font-semibold'}>
                        {o.label}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {o.sub}
                      </span>
                    </div>
                    {isSelected && (
                      <Check className="size-4 text-primary" strokeWidth={2.5} />
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}
