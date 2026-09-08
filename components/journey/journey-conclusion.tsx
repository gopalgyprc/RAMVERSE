'use client'

import Link from 'next/link'
import { Sparkles, ArrowRight, BookOpen, MapPin, Heart, Search } from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'
import { Reveal, Stagger, StaggerItem } from '@/components/reveal'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

const CONCLUSION_DATA = {
  kicker: T('पावन समापन • शाश्वत संदेश', 'Sacred Conclusion • The Eternal Legacy', 'पावनसमापनम् • शाश्वतसन्देशः'),
  heading: T(
    '“स्थान केवल मानचित्र पर नहीं, वास्तविक यात्रा अंतर्मन में घटती है”',
    '“Places may rest upon a map, but the true journey unfolds within the soul.”',
    '“स्थानानि मानचित्रे स्युः, परन्तु सत्या यात्रा अन्तर्मनसि भवति।”',
  ),
  body: T(
    'श्री राम का 14-वर्षीय वन गमन केवल एक भौगोलिक यात्रा नहीं था, अपितु भारतीय उपमहाद्वीप को एकात्मता, बंधुत्व, सत्य और मर्यादा के शाश्वत सूत्र में पिरोने का एक दिव्य महायज्ञ था।',
    'The 14-year exile of Shri Ram was not merely a physical passage through forests and mountains, but a divine synthesis uniting the subcontinent in truth, fraternity, and supreme nobility.',
    'श्रीरामस्य चतुर्दशवर्षीयं वनगमनं न केवलं भौगोलिकी यात्रा, अपितु सम्पूर्णभारतस्य एकात्मतायाः धर्मस्य च दिव्यमहायज्ञः आसीत्।',
  ),
}

const NEXT_EXPEDITIONS = [
  {
    href: '/story-experience',
    icon: BookOpen,
    title: T('क्रमिक कथा अनुभव', 'Sequential Story Experience', 'क्रमिककथानुभवः'),
    description: T('परिचय ग्रन्थ से 16 प्रमुख प्रसंगों, संवादों और चित्रों का विस्तृत अध्ययन।', '16 full chronological chapters with detailed dialogues and artwork.', 'परिचयग्रन्थात् षोडश प्रसङ्गाः।'),
  },
  {
    href: '/places',
    icon: MapPin,
    title: T('पावन तीर्थ एवं स्थल', 'Sacred Heritage Destinations', 'पावनतीर्थस्थानानि'),
    description: T('उत्तर भारत से दक्षिण व लंका तक 290+ तीर्थों का क्षेत्रीय अन्वेषण।', 'Explore sacred places across North India, South India, and Sri Lanka.', '२९०+ तीर्थानां क्षेत्रीयदर्शनम्।'),
  },
  {
    href: '/values',
    icon: Heart,
    title: T('धर्म-लक्षण एवं जीवन मूल्य', 'Ten Dharmic Virtues & Values', 'दशधर्मलक्षणानि'),
    description: T('धृति, क्षमा, दम, अस्तेय एवं सामाजिक समरसता के शाश्वत आदर्श।', 'Fortitude, forgiveness, self-restraint, and social equality ideals.', 'धृतिः क्षमा दमः अस्तेयम् च।'),
  },
  {
    href: '/research',
    icon: Search,
    title: T('ऐतिहासिक एवं जीआईएस शोध', 'Historical & GIS Evidence', 'ऐतिहासिकानुसन्धानम्'),
    description: T('वाल्मीकि रामायण, उपग्रह मैपिंग और पुरातात्विक साक्ष्यों का विश्लेषण।', 'Satellite route tracking, river flows, and archaeological corroboration.', 'उपग्रहमानचित्रणम् पुरातात्विकसाक्ष्याणि च।'),
  },
]

export function JourneyConclusion() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  return (
    <section className="relative overflow-hidden bg-background py-24 lg:py-32 border-t border-border/30">
      <div className="mx-auto max-w-6xl px-5 lg:px-8 text-center">
        {/* Sacred Kicker */}
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs text-primary backdrop-blur mb-4">
            <Sparkles className="size-3.5 animate-pulse" />
            <span className={deva}>{t(CONCLUSION_DATA.kicker)}</span>
          </div>
        </Reveal>

        {/* Heading */}
        <Reveal delay={0.1}>
          <h2 className={`mx-auto max-w-4xl text-3xl font-extrabold sm:text-5xl leading-tight text-foreground ${titleFont}`}>
            {t(CONCLUSION_DATA.heading)}
          </h2>
        </Reveal>

        {/* Body */}
        <Reveal delay={0.2}>
          <p className={`mx-auto mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-muted-foreground ${deva}`}>
            {t(CONCLUSION_DATA.body)}
          </p>
        </Reveal>

        {/* Parchment Shloka Banner */}
        <Reveal delay={0.3}>
          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-primary/40 bg-primary/10 p-6 backdrop-blur-md shadow-xl">
            <p className="font-deva text-lg sm:text-xl font-bold text-primary">
              “रामो विग्रहवान् धर्मः साधुः सत्यपराक्रमः।”
            </p>
            <p className={`mt-2 text-xs text-muted-foreground ${deva}`}>
              {lang === 'en'
                ? '“Shri Ram is the living embodiment of righteousness, goodness, and truth.”'
                : '“श्री राम साक्षात् धर्म के मूर्त स्वरूप, सत्य-पराक्रमी एवं सज्जन-शिरोमणि हैं।”'}
            </p>
          </div>
        </Reveal>

        {/* NEXT EXPEDITION CARDS */}
        <div className="mt-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-8 font-deva">
              {lang === 'en' ? 'Continue Your Exploration' : 'अपनी खोज यात्रा आगे बढ़ाएं'}
            </p>
          </Reveal>

          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {NEXT_EXPEDITIONS.map((item, i) => {
              const Icon = item.icon
              return (
                <StaggerItem key={i} className="h-full">
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-border/50 bg-card p-6 text-left transition-all hover:border-primary/60 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
                  >
                    <div>
                      <div className="flex size-10 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 text-primary mb-4 shadow-sm group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="size-5" />
                      </div>
                      <h3 className={`text-base font-bold text-foreground group-hover:text-primary transition-colors ${titleFont}`}>
                        {t(item.title)}
                      </h3>
                      <p className={`mt-2 text-xs leading-relaxed text-muted-foreground ${deva}`}>
                        {t(item.description)}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-primary">
                      <span>{lang === 'en' ? 'Explore' : 'देखें'}</span>
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
