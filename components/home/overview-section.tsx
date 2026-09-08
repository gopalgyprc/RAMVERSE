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

          {/* Right Empty Spacer / Illustration Framing (5 Cols) */}
          <div className="hidden lg:block lg:col-span-5" />
        </div>
      </div>
    </section>
  )
}
