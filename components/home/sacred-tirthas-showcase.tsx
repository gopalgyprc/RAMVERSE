'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, Sparkles, ArrowRight, Compass, ShieldCheck } from 'lucide-react'
import { useLang } from '@/components/language-provider'
import { Reveal, Stagger, StaggerItem } from '@/components/reveal'
import { SACRED_PLACES } from '@/lib/places-data'

const FEATURED_SLUGS = ['ayodhya', 'shringverpur', 'prayagraj', 'chitrakoot', 'panchavati', 'kishkindha', 'rameshwaram']

const TIRTHA_ARTWORKS: Record<string, string> = {
  ayodhya: '/images/journey/scene-01-ayodhya.jpg',
  shringverpur: '/images/journey/scene-02-shringverpur.jpg',
  prayagraj: '/images/journey/scene-03-prayagraj.jpg',
  chitrakoot: '/images/journey/scene-04-chitrakoot.jpg',
  panchavati: '/images/journey/scene-06-panchavati.jpg',
  kishkindha: '/images/journey/scene-07-kishkindha.jpg',
  rameshwaram: '/images/journey/scene-08-rameshwaram.jpg',
}

export function SacredTirthasShowcase() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  const featuredPlaces = SACRED_PLACES.filter((p) => FEATURED_SLUGS.includes(p.slug)).slice(0, 6)

  return (
    <section id="sacred-tirthas" className="relative bg-[#070b09] py-20 lg:py-28 overflow-hidden border-b border-primary/30">
      {/* Ambient background glow & radial light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_40%,rgba(234,179,8,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        {/* Section Header */}
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-black/60 px-4 py-1.5 text-xs text-primary backdrop-blur-md mb-3 shadow-[0_0_20px_rgba(234,179,8,0.25)]">
            <Sparkles className="size-3.5 animate-pulse text-primary" />
            <span className={deva}>
              {lang === 'en' ? 'Living Pilgrimage Trail • 290+ Shrines' : 'जीवंत तीर्थ परम्परा • २९०+ पावन स्थल'}
            </span>
          </div>

          <h2 className={`text-3xl font-extrabold sm:text-4xl lg:text-5xl text-foreground ${titleFont}`}>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500 drop-shadow-[0_2px_14px_rgba(234,179,8,0.4)]">
              {lang === 'en'
                ? 'Sacred Pilgrimage Destinations Along the Trail'
                : 'श्रीराम वन गमन पथ के प्रमुख पावन तीर्थ'}
            </span>
          </h2>

          <p className={`mt-3 max-w-2xl mx-auto text-xs sm:text-sm text-slate-300 ${deva}`}>
            {lang === 'en'
              ? 'Explore geo-authenticated sacred temples, ashrams, and ghats with living spiritual traditions across India'
              : 'अयोध्या से रामेश्वरम तक फैले ऐतिहासिक एवं आध्यात्मिक तीर्थों का सचित्र व प्रामाणिक विवरण'}
          </p>
        </Reveal>

        {/* 6-Card Sacred Tirthas Grid */}
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
          {featuredPlaces.map((place) => {
            const artwork = TIRTHA_ARTWORKS[place.slug] || place.image
            return (
              <StaggerItem key={place.slug} className="h-full">
                <Link
                  href={`/places/${place.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-primary/30 bg-card/85 shadow-xl transition-all duration-500 hover:border-primary/80 hover:shadow-[0_20px_50px_rgba(234,179,8,0.25)] hover:-translate-y-1.5 cursor-pointer"
                >
                  {/* Image Container with Hover Scale */}
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image
                      src={artwork}
                      alt={t(place.name)}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center brightness-[0.92] contrast-[1.05] saturate-[1.1] transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35" />

                    {/* Top Region / Phase Badge */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className={`inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-black/65 px-3 py-1 text-[11px] font-semibold text-amber-200 backdrop-blur-md shadow-md ${deva}`}>
                        <MapPin className="size-3 text-primary" />
                        {place.region === 'north'
                          ? (lang === 'en' ? 'Northern Path' : 'उत्तर भारत')
                          : place.region === 'south'
                          ? (lang === 'en' ? 'Southern Path' : 'दक्षिण भारत')
                          : (lang === 'en' ? 'Sri Lanka' : 'श्री लंका')}
                      </span>
                    </div>

                    {/* Top Right Distance / Phase Tag */}
                    <div className="absolute top-3 right-3 z-10">
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-mono text-cyan-300 backdrop-blur-md border border-white/10">
                        {lang === 'en' ? `Phase ${place.phaseNumber}` : `चरण ${place.phaseNumber}`}
                      </span>
                    </div>

                    {/* Bottom Title on Image */}
                    <div className="absolute bottom-3 inset-x-3 z-10">
                      <h3 className={`text-xl sm:text-2xl font-bold text-amber-100 ${titleFont} drop-shadow-md`}>
                        {t(place.name)}
                      </h3>
                      <p className={`text-xs text-amber-300/90 font-medium ${deva}`}>
                        {t(place.epithet)}
                      </p>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 bg-gradient-to-b from-card/90 to-[#120d08]">
                    <p className={`text-xs sm:text-sm text-foreground/85 leading-relaxed line-clamp-3 ${deva}`}>
                      {t(place.summary)}
                    </p>

                    {/* Key Shrines Count & Action */}
                    <div className="mt-5 flex items-center justify-between border-t border-primary/20 pt-4">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                        <ShieldCheck className="size-3.5 text-primary" />
                        <span>{place.keyShrines.length} {lang === 'en' ? 'Shrines' : 'प्रमुख मंदिर'}</span>
                      </div>

                      <span className={`inline-flex items-center gap-1 text-xs font-bold text-primary transition-all group-hover:gap-2 group-hover:text-amber-300 ${deva}`}>
                        <span>{lang === 'en' ? 'View Details' : 'विस्तार देखें'}</span>
                        <ArrowRight className="size-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            )
          })}
        </Stagger>

        {/* View All Places Button */}
        <Reveal delay={0.4} className="mt-12 text-center">
          <Link
            href="/places"
            className={`inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-8 py-3.5 text-sm font-bold text-black shadow-[0_0_30px_rgba(234,179,8,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(234,179,8,0.6)] ${deva}`}
          >
            <Compass className="size-4 animate-spin [animation-duration:10s]" />
            <span>{lang === 'en' ? 'Explore All 11 Sacred Tirthas' : 'सभी ११ पावन तीर्थों का दर्शन करें'}</span>
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
