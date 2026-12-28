'use client'
import { useLang } from '@/components/language-provider'
import { mapCopy } from '@/lib/sacred-map-data'
import { SacredMap } from './sacred-map'

export function MapPageContent({ initialSlug }: { initialSlug?: string }) {
  const { t, lang } = useLang()
  return <main className="min-h-screen bg-background px-4 pb-16 pt-24 text-foreground sm:px-6 sm:pt-28">
    <header className="mx-auto mb-5 max-w-5xl text-center sm:mb-7">
      <h1 className={`text-balance text-3xl font-bold text-primary sm:text-5xl ${lang === 'en' ? 'font-serif' : 'font-deva'}`}>{t(mapCopy.title)}</h1>
      <p className="mt-3 text-sm text-muted-foreground sm:text-base">{t(mapCopy.subtitle)}</p>
    </header>
    <SacredMap initialSlug={initialSlug}/>
  </main>
}
