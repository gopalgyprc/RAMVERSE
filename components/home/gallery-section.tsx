'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useLang } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'
import { homeGallery } from '@/lib/journey-data'
import { ui } from '@/lib/i18n'

export function GallerySection() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'
  const scroller = useRef<HTMLDivElement>(null)

  const scroll = (dir: 1 | -1) => {
    scroller.current?.scrollBy({ left: dir * 360, behavior: 'smooth' })
  }

  return (
    <section id="gallery" className="border-t border-border/40 bg-background py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <Reveal>
            <p className={`mb-2 text-xs uppercase tracking-brand text-primary ${deva}`}>
              {t(ui.gallery.kicker)}
            </p>
            <h2 className={`max-w-xl text-balance text-2xl font-semibold text-foreground lg:text-3xl ${titleFont}`}>
              {t(ui.gallery.heading)}
            </h2>
          </Reveal>
          <div className="hidden shrink-0 gap-3 sm:flex">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => scroll(dir)}
                aria-label={dir === -1 ? 'Scroll left' : 'Scroll right'}
                className="flex size-10 items-center justify-center rounded-full border border-border/70 text-foreground/80 transition-colors hover:border-primary/60 hover:text-primary"
              >
                {dir === -1 ? (
                  <ArrowLeft className="size-4" />
                ) : (
                  <ArrowRight className="size-4" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={scroller}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 lg:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {homeGallery.map((item, i) => (
          <figure
            key={i}
            className="group relative h-64 w-72 shrink-0 snap-start overflow-hidden rounded-xl border border-border/50 sm:h-72 sm:w-80"
          >
            <Image
              src={item.image || '/placeholder.svg'}
              alt={t(item.caption)}
              fill
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <figcaption
              className={`absolute bottom-4 left-4 text-sm text-foreground/90 ${deva}`}
            >
              {t(item.caption)}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
