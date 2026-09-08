'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { BookOpen, Sparkles, MapPin, ArrowRight, Compass, ShieldCheck } from 'lucide-react'
import { useLang } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'
import { ui } from '@/lib/i18n'

export function OverviewSection() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  const HIGHLIGHTS = [
    {
      icon: MapPin,
      title: { hi: '290+ ऐतिहासिक व पावन तीर्थ', en: '290+ Geo-Tagged Sacred Shrines', sa: '२९०+ पावनतीर्थानि' },
      desc: {
        hi: 'अयोध्या से लंका तक रामायण कालीन प्रत्येक नदी, आश्रम व पर्वत का भौतिक अन्वेषण।',
        en: 'Physical expedition covering every river, hermitage, and mountain from Ayodhya to Sri Lanka.',
        sa: 'अयोध्यायाः लङ्कां यावत् सर्वासां नदीनाम् आश्रमाणां च भौतिकान्वेषणम्।',
      },
    },
    {
      icon: Compass,
      title: { hi: 'उपग्रह जीआईएस एवं पुरातात्विक साक्ष्य', en: 'Satellite GIS & Epigraphical Records', sa: 'उपग्रहमानचित्रं शिलालेखाः च' },
      desc: {
        hi: 'वाल्मीकि रामायण के भौगोलिक वर्णनों का आधुनिक नासा एवं इसरो डेटा से सटीक मेल।',
        en: 'Matching Maharshi Valmiki’s geographical accounts with modern NASA and ISRO GIS mapping.',
        sa: 'वाल्मीकिरामायणस्य वर्णनानाम् आधुनिकमानचित्रेण सह यथार्थमेलम्।',
      },
    },
    {
      icon: ShieldCheck,
      title: { hi: 'जीवंत सांस्कृतिक व लोक परम्पराएँ', en: 'Living Folk Traditions & Heritage', sa: 'जीवन्तलोकपरम्पराः' },
      desc: {
        hi: 'स्थानीय जनजातियों, संतों और पीढ़ियों से चली आ रही लोकगाथाओं का प्रामाणिक दस्तावेजीकरण।',
        en: 'Authentic documentary of tribal lore, ancient rituals, and folklore passed through millennia.',
        sa: 'स्थानिकजनजातीनां लोकगाथानां च प्रामाणिकं दस्तावेजीकरणम्।',
      },
    },
  ]

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-primary/30 bg-gradient-to-br from-card via-[#18140f] to-background text-foreground py-20 lg:py-32"
    >
      {/* Background sepia illustration with ambient golden glow */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-1/2 opacity-35 mix-blend-screen overflow-hidden">
        <Image
          src="/images/overview-ram.png"
          alt="Sepia illustration of Shri Ram with a bow beside an ancient map and temple silhouettes"
          fill
          priority
          className="object-cover object-center lg:object-left brightness-90 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-card via-card/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-card" />
      </div>

      {/* Sanskrit Watermark Background */}
      <div className="absolute top-1/2 -left-10 -translate-y-1/2 text-9xl font-deva text-primary/[0.03] select-none pointer-events-none whitespace-nowrap">
        रघुकुल रीति सदा चलि आई
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Left Main Content (7 Cols) */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-1.5 text-xs text-primary backdrop-blur mb-4 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                <Sparkles className="size-3.5 animate-pulse text-primary" />
                <span className={deva}>{t(ui.overview.kicker)}</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className={`text-3xl font-extrabold sm:text-5xl lg:text-6xl text-foreground leading-[1.12] ${titleFont}`}>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500 drop-shadow-[0_2px_14px_rgba(234,179,8,0.35)]">
                  {t(ui.overview.heading)}
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="my-6 flex items-center gap-3">
                <div className="h-0.5 w-16 bg-gradient-to-r from-primary to-transparent" />
                <span className="text-primary text-xs">✦ ❖ ✦</span>
                <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-primary to-transparent" />
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <p className={`text-base sm:text-lg leading-relaxed text-foreground/90 font-normal ${deva}`}>
                {t(ui.overview.body)}
              </p>
            </Reveal>

            {/* Feature Highlights Grid */}
            <div className="mt-8 space-y-4">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon
                return (
                  <Reveal key={idx} delay={0.25 + idx * 0.1}>
                    <div className="flex items-start gap-4 rounded-2xl border border-primary/25 bg-card/60 p-4 backdrop-blur-md transition-all hover:border-primary/50 hover:bg-card/90">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/50 bg-primary/15 text-primary shadow-xs">
                        <Icon className="size-5" />
                      </div>
                      <div>
                        <h4 className={`text-sm sm:text-base font-bold text-amber-200 ${titleFont}`}>
                          {t(item.title)}
                        </h4>
                        <p className={`mt-0.5 text-xs text-muted-foreground leading-relaxed ${deva}`}>
                          {t(item.desc)}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>

            {/* Action Buttons */}
            <Reveal delay={0.5}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/story-experience"
                  className={`inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-[0_0_24px_rgba(234,179,8,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_32px_rgba(234,179,8,0.6)] ${deva}`}
                >
                  <BookOpen className="size-4" />
                  <span>{lang === 'en' ? 'Start 16-Chapter Story' : '16 प्रसंग कथा अनुभव आरम्भ करें'}</span>
                  <ArrowRight className="size-4" />
                </Link>

                <Link
                  href="/journey"
                  className={`inline-flex items-center gap-2 rounded-full border border-primary/50 bg-card/70 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-all hover:border-primary hover:text-primary ${deva}`}
                >
                  <Compass className="size-4 text-primary" />
                  <span>{lang === 'en' ? 'Explore 3D Forest Trail' : '3D वन गमन मार्ग देखें'}</span>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Column: 3D Devotional Artwork Card Showcase (5 Cols) */}
          <div className="lg:col-span-5">
            <Reveal delay={0.25}>
              <div className="group relative overflow-hidden rounded-3xl border-2 border-primary/40 bg-gradient-to-br from-card via-[#15100a] to-card/90 p-4 sm:p-5 shadow-2xl shadow-black/80 backdrop-blur-2xl transition-all duration-500 hover:border-primary/80 hover:shadow-[0_20px_60px_rgba(234,179,8,0.25)]">
                {/* Main Devotional Painting */}
                <div className="relative h-72 sm:h-96 w-full overflow-hidden rounded-2xl border border-primary/30">
                  <Image
                    src="/images/ram-sita-laxman-vanvas.jpg"
                    alt="Lord Shri Ram, Mata Sita, and Lakshman walking through the sacred forest"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-[center_25%] brightness-[0.92] contrast-[1.05] saturate-[1.1] transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

                  {/* Top Sacred Shloka Pill */}
                  <div className="absolute top-3 inset-x-3 z-10 flex justify-center">
                    <div className="rounded-full bg-black/65 px-4 py-1 border border-amber-400/40 backdrop-blur-md shadow-lg text-center">
                      <p className="font-deva text-[11px] sm:text-xs font-bold text-amber-200">
                        रघुकुल रीति सदा चलि आई • प्रान जाहुं बरु बचनु न जाई
                      </p>
                    </div>
                  </div>

                  {/* Bottom Sacred Title Badge */}
                  <div className="absolute bottom-3 inset-x-3 z-10 flex items-center justify-between gap-2 rounded-xl bg-black/70 p-2.5 backdrop-blur-md border border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="flex size-7 items-center justify-center rounded-lg bg-amber-500/20 text-amber-300">
                        <Sparkles className="size-3.5 animate-pulse" />
                      </div>
                      <div>
                        <p className={`text-xs font-bold text-amber-100 ${deva}`}>
                          {lang === 'en' ? 'Sacred Vanvas Trail' : 'पावन वन गमन महापथ'}
                        </p>
                        <p className="text-[10px] text-muted-foreground font-mono">
                          10,000+ km • 290+ Tirthas
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/journey"
                      className="rounded-full bg-primary/20 px-3 py-1 text-[11px] font-semibold text-primary hover:bg-primary hover:text-black transition-colors"
                    >
                      {lang === 'en' ? 'View 3D' : 'दर्शन करें'}
                    </Link>
                  </div>
                </div>

                {/* 3 Quick Sacred Feature Highlights */}
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl border border-primary/20 bg-black/40 p-2">
                    <p className="font-serif text-base font-black text-amber-300">14</p>
                    <p className={`text-[10px] text-muted-foreground ${deva}`}>
                      {lang === 'en' ? 'Years Exile' : 'वर्ष वनवास'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-primary/20 bg-black/40 p-2">
                    <p className="font-serif text-base font-black text-amber-300">48</p>
                    <p className={`text-[10px] text-muted-foreground ${deva}`}>
                      {lang === 'en' ? 'Days Research' : 'दिवसीय शोध'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-primary/20 bg-black/40 p-2">
                    <p className="font-serif text-base font-black text-amber-300">290+</p>
                    <p className={`text-[10px] text-muted-foreground ${deva}`}>
                      {lang === 'en' ? 'Tirthas' : 'पावन तीर्थ'}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
