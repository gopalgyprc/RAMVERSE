'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLang } from '@/components/language-provider'
import { LanguageSwitcher } from '@/components/language-switcher'
import { ModeSwitcher } from '@/components/mode-switcher'
import { ui } from '@/lib/i18n'

const LINKS = [
  { key: 'home', href: '/', label: ui.nav.home },
  { key: 'story', href: '/story-experience', label: ui.nav.story },
  { key: 'journey', href: '/journey', label: ui.nav.journey },
  { key: 'places', href: '/places', label: ui.nav.places },
  { key: 'values', href: '/values', label: ui.nav.values },
  { key: 'research', href: '/research', label: ui.nav.research },
  { key: 'about', href: '/about', label: ui.nav.about },
  { key: 'map', href: '/map', label: ui.nav.map },
] as const

export function SiteNav() {
  const { t, lang } = useLang()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-border/60 bg-background/85 backdrop-blur-md shadow-lg'
          : 'border-b border-transparent bg-gradient-to-b from-background/80 to-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 max-[359px]:gap-2 max-[359px]:px-3 lg:px-8">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-serif text-xl font-semibold tracking-brand text-primary max-[359px]:text-base">
            RAMVERSE
          </span>
          <span className={`mt-0.5 text-[10px] text-muted-foreground ${deva}`}>
            {t(ui.brandTagline)}
          </span>
        </Link>

        {/* Center Nav Links */}
        <ul className="hidden items-center gap-5 xl:flex">
          {LINKS.map((l) => {
            const isCurrent =
              l.href === '/'
                ? pathname === '/'
                : pathname === l.href || pathname?.startsWith(`${l.href}/`)
            return (
              <li key={l.key}>
                <Link
                  href={l.href}
                  className={`text-[13px] transition-colors hover:text-primary ${
                    isCurrent ? 'text-primary font-semibold' : 'text-foreground/75'
                  } ${deva}`}
                >
                  {t(l.label)}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Right Switchers */}
        <div className="flex items-center gap-2.5 max-[359px]:gap-1">
          <div className="hidden sm:block">
            <ModeSwitcher />
          </div>
          <LanguageSwitcher />

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex size-9 items-center justify-center rounded-full border border-border/70 text-foreground/80 transition-colors hover:text-primary xl:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="border-t border-border/60 bg-background/95 px-5 py-4 backdrop-blur-md xl:hidden">
          <div className="mb-4 sm:hidden flex justify-center">
            <ModeSwitcher />
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
            {LINKS.map((l) => (
              <li key={l.key}>
                <Link
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-2 text-sm text-foreground/80 transition-colors hover:text-primary ${deva}`}
                >
                  {t(l.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
