'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  Compass,
  Film,
  BookOpen,
  Heart,
  ArrowRight,
  Shield,
  MapPin,
  Camera,
  Play,
  X,
  Volume2,
  VolumeX,
  Globe2,
  Landmark,
  Layers,
  Award,
  Calendar,
  Eye,
  CheckCircle2,
} from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { useLang, type LangText } from '@/components/language-provider'
import { ui } from '@/lib/i18n'
import { Reveal, Stagger, StaggerItem } from '@/components/reveal'
import { ForestParticles } from '@/components/journey/forest-particles'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

interface ExpeditionStat {
  value: string
  label: LangText
  subtext: LangText
  image: string
}

interface PillarData {
  id: string
  icon: typeof Film
  title: LangText
  subtitle: LangText
  description: LangText
  details: LangText
  image: string
  tag: LangText
}

interface ExpeditionHighlight {
  title: LangText
  location: LangText
  description: LangText
  image: string
  tag: LangText
  slug: string
}

const STATS: ExpeditionStat[] = [
  {
    value: '48',
    label: T('दिनों का ऑन-ग्राउंड अन्वेषण', 'Days On-Ground Expedition', 'अष्टचत्वारिंशद्दिनात्मकम् अन्वेषणम्'),
    subtext: T('अविराम पदयात्रा, रेल एवं सड़क मार्ग', 'Non-stop field expedition across terrain', 'अविच्छिन्ना यात्रा'),
    image: '/images/about/hero-dharmic-ayodhya.jpg',
  },
  {
    value: '10,000+',
    label: T('किलोमीटर पावन यात्रा मार्ग', 'Kilometres Sacred Route', 'किलोमीटरव्याप्तः मार्गः'),
    subtext: T('भारत और श्रीलंका के पार ऐतिहासिक पथ', 'Spanning India and Sri Lanka', 'भारतश्रीलङ्कयोः अन्तरा'),
    image: '/images/journey/scene-08-rameshwaram.jpg',
  },
  {
    value: '290+',
    label: T('प्रमाणित रामायण कालीन स्थल', 'Documented Sacred Heritage Sites', '२९०+ पावनस्थानानि'),
    subtext: T('भौतिक तीर्थ, आश्रम, नदियाँ एवं पर्वत', 'Living shrines, rivers, caves and hermitages', 'तीर्थानि आश्रमाः नद्यः च'),
    image: '/images/journey/scene-04-chitrakoot.jpg',
  },
  {
    value: '03',
    label: T('त्रिभाषी वैश्विक मंच', 'Languages Parity (HI, EN, SA)', 'त्रिभाषासु संरक्षणम्'),
    subtext: T('हिन्दी, English और देववाणी संस्कृत', 'Hindi, English and Sanskrit synchronization', 'हिन्दी-आङ्ग्ल-संस्कृतभाषासु'),
    image: '/images/about/valmiki-scripture.jpg',
  },
]

const PILLARS: PillarData[] = [
  {
    id: 'film',
    icon: Film,
    title: T('48-दिवसीय वृत्तचित्र अभियान', '48-Day Cinematic Documentary', 'अष्टचत्वारिंशद्दिनात्मकम् अभियानम्'),
    subtitle: T('अयोध्या से रामेश्वरम और श्रीलंका का प्रत्यक्ष छायांकन', 'Cinematic On-Ground Visual Odyssey', 'प्रत्यक्षछायाङ्कनम्'),
    description: T(
      'अयोध्या, शृंगवेरपुर, चित्रकूट, दंडकारण्य, किष्किन्धा, रामेश्वरम से लेकर श्रीलंका के घने जंगलों तक 10,000+ किमी की ऑन-ग्राउंड यात्रा कर ऐतिहासिक व पुरातात्विक स्थलों का 4K सिनेमैटिक छायांकन।',
      'An authentic on-ground expedition capturing 10,000+ km from Ayodhya to Rameshwaram and Sri Lanka with high-definition cinematography, drone topography, and ground-level documentation.',
      'अयोध्यायाः रामेश्वरं लङ्कां यावत् १०,०००+ कि.मी. यात्राम् आरभ्य प्रामाणिकछायाङ्कनम्।',
    ),
    details: T(
      'स्थानीय पुजारियों, पुरातत्वविदों, जनजातीय बुजुर्गों और शोधकर्ताओं से सीधे संवाद कर वास्तविक लोक-परम्पराओं और स्मृतियों को संजोया गया है।',
      'Direct dialogues with local temple custodians, archaeologists, tribal elders, and scholars capturing unbroken living memories.',
      'स्थानिकविद्वद्भिः सह सम्भाषणं कृत्वा परम्पराणां सङ्ग्रहः कृतः।',
    ),
    image: '/images/about/hero-dharmic-ayodhya.jpg',
    tag: T('सिनेमैटिक डॉक्यूमेंट्री', 'Documentary', 'चलचित्रम्'),
  },
  {
    id: 'scripture',
    icon: BookOpen,
    title: T('वाल्मीकि रामायण का जीवंत भूगोल', 'Living Geography of Valmiki Ramayana', 'वाल्मीकिरामायणस्य जीवद्भूगोलम्'),
    subtitle: T('मूल संस्कृत श्लोकों का आधुनिक उपग्रह डेटा से मिलान', 'Correlating Sanskrit Shlokas with Satellite GIS', 'उपग्रहदत्तांशैः मेलनम्'),
    description: T(
      'महर्षि वाल्मीकि द्वारा वर्णित 2500+ वर्ष प्राचीन नदियों, वन-क्षेत्रों, नक्षत्रों, दिशाओं और पर्वत दर्रों का इसरो/नासा के आधुनिक जीआईएस उपग्रह मानचित्रण से वैज्ञानिक परीक्षण।',
      'Scientific verification of ancient river courses, constellations, mountain passes, and dense forest canopy recorded in Sanskrit verses against modern satellite GIS data.',
      'संस्कृतश्लोकोक्तानां नदीनां वनानां च उपग्रहदत्तांशैः सह यथार्थमेलनम्।',
    ),
    details: T(
      'प्रत्येक श्लोक में वर्णित भौगोलिक संकेत आधुनिक मानचित्र पर सटीक दूरी और दिशा के साथ पूरी तरह खरे उतरते हैं।',
      'Directional vectors, river crossings, and distances specified in ancient meters match modern GPS coordinates with incredible precision.',
      'रामायणोक्तानि स्थानानि आधुनिकमानचित्रेण सह सर्वथा संवदन्ति।',
    ),
    image: '/images/about/valmiki-scripture.jpg',
    tag: T('वैज्ञानिक भूगोल', 'GIS Geography', 'भूगोलशास्त्रम्'),
  },
  {
    id: 'harmony',
    icon: Heart,
    title: T('सामाजिक समरसता एवं शाश्वत मूल्य', 'Social Harmony & Eternal Values', 'सामाजिकसमरसता शाश्वतमूल्यानि च'),
    subtitle: T('मर्यादा पुरुषोत्तम श्री राम का सर्वसमावेशी एकात्मता दर्शन', 'Universal Brotherhood & Ethical Ideals', 'एकात्मतादर्शनम्'),
    description: T(
      'निषादराज गुह, केवट, शबरी, जटायु, सुग्रीव और विभीषण के माध्यम से श्री राम द्वारा स्थापित बंधुत्व, करुणा और मर्यादा के शाश्वत आदर्शों को जन-जन तक पहुँचाना।',
      'Celebrating the timeless ideals of universal fraternity, social equality, self-restraint, and righteous governance embodied by Shri Ram across diverse subcontinental communities.',
      'निषादराज-केवट-शबरी-जटायु-सुग्रीवैः सह श्रीरामस्य बन्धुत्वस्य सर्वत्र प्रसारः।',
    ),
    details: T(
      'जाति, कुल और वर्ग के समस्त भेदों को मिटाकर विशुद्ध भक्ति और प्रेम को सर्वोच्च स्थान देने वाले आदर्शों का पुनर्जागरण।',
      'Revitalizing ethical ideals that dissolve all social divisions, elevating pure devotion, love, and character above all else.',
      'जातिभेदं विना विशुद्धभक्तेः सम्माननम्।',
    ),
    image: '/images/shringverpur-ganga-crossing.jpg',
    tag: T('जीवन मूल्य', 'Dharmic Values', 'मूल्यानि'),
  },
  {
    id: 'preservation',
    icon: Shield,
    title: T('डिजिटल विरासत संरक्षण', 'Digital Heritage Preservation', 'डिजिटलपरम्परासंरक्षणम्'),
    subtitle: T('आगामी पीढ़ियों के लिए त्रिभाषी इंटरएक्टिव डिजिटल संग्रहालय', 'Interactive Digital Heritage Platform', 'सांस्कृतिकसंरक्षणम्'),
    description: T(
      'भारत की महान सांस्कृतिक धरोहर को अत्याधुनिक वेब तकनीक, 3D दृश्य, इंटरएक्टिव कथा अनुभव और त्रिभाषी (हिन्दी, English, संस्कृत) मंच के रूप में सदा के लिए सुरक्षित करना।',
      'Preserving India’s sacred civilizational memory for future generations through cutting-edge interactive web technology, 3D environments, and trilingual parity.',
      'भाविपीढिभ्यः भारतस्य सांस्कृतिकधरोहरस्य त्रिभाषासु संरक्षणम्।',
    ),
    details: T(
      'युवा पीढ़ी और वैश्विक शोधकर्ताओं के लिए रामायण के ऐतिहासिक साक्ष्यों को आधुनिक, संवेदनशील और आकर्षक रूप में प्रस्तुत करना।',
      'Providing global audiences and students an engaging, authentic, and scientifically grounded visual medium.',
      'आधुनिकयुगाय रामायणस्य ऐतिहासिकसाक्ष्याणां भव्यप्रस्तुतिः।',
    ),
    image: '/images/stone-carving.png',
    tag: T('डिजिटल धरोहर', 'Digital Museum', 'डिजिटलधरोहरः'),
  },
]

const EXPEDITION_HIGHLIGHTS: ExpeditionHighlight[] = [
  {
    title: T('अयोध्या — जन्मभूमि एवं पावन सरयू', 'Ayodhya — Janmabhoomi & Sarayu River', 'अयोध्या — जन्मभूमिः सरयूतटम्'),
    location: T('उत्तर प्रदेश • प्रस्थान बिंदु', 'Uttar Pradesh • Starting Point', 'उत्तरप्रदेशः'),
    description: T(
      'श्री राम का पावन जन्मस्थान जहाँ से 14-वर्षीय वन गमन का पवित्र संकल्प आरम्भ हुआ।',
      'The sacred birthplace of Shri Ram where the 14-year Vanvas expedition began.',
      'यतः चतुर्दशवर्षीयस्य वनगमनस्य आरम्भः अभवत्।',
    ),
    image: '/images/journey/scene-01-ayodhya.jpg',
    tag: T('पवित्र उद्गम', 'Sacred Origin', 'उद्गमस्थानम्'),
    slug: 'ayodhya',
  },
  {
    title: T('शृंगवेरपुर — निषादराज मिलन व गंगा पार', 'Shringverpur — Nishadraj & Ganga Crossing', 'शृङ्गवेरपुरम् — गङ्गातटम्'),
    location: T('प्रयागराज • गंगा तट', 'Prayagraj • Ganga Banks', 'प्रयागराजसमीपे'),
    description: T(
      'निषादराज गुह से आत्मिक मिलन और केवट द्वारा प्रभु श्री राम, माता सीता और लक्ष्मण जी का गंगा पार गमन।',
      'The touching meeting with King Guha and the devotional ferry crossing across the Ganga by Kevat.',
      'निषादराजेन सह मिलनं केवटेन गङ्गातरणम् च।',
    ),
    image: '/images/shringverpur-ganga-crossing.jpg',
    tag: T('समरसता तीर्थ', 'Fraternity Tirtha', 'समरसता'),
    slug: 'shringverpur',
  },
  {
    title: T('चित्रकूट — मंदाकिनी व कामदगिरि', 'Chitrakoot — Mandakini & Kamadgiri', 'चित्रकूटम् — मन्दाकिनीतटम्'),
    location: T('मध्य प्रदेश / उत्तर प्रदेश सीमा', 'MP / UP Border • Sacred Foothills', 'चित्रकूटगिरिः'),
    description: T(
      'महर्षि वाल्मीकि के निर्देशानुसार 11 वर्ष से अधिक समय तक प्रभु श्री राम की पावन तपोस्थली और भरत मिलाप।',
      'The serene dwelling place where Shri Ram resided for over 11 years and the historic Bharat Milap took place.',
      'एकादशवर्षाणि यावत् भगवतः श्रीरामस्य तपोभूमिः।',
    ),
    image: '/images/journey/scene-04-chitrakoot.jpg',
    tag: T('11 वर्ष निवास', '11 Years Hermitage', 'तपोभूमिः'),
    slug: 'chitrakoot',
  },
  {
    title: T('दंडकारण्य — ऋषियों के पावन आश्रम', 'Dandakaranya — Ancient Hermitages', 'दण्डकारण्यम् — ऋष्याश्रमाः'),
    location: T('मध्य एवं दक्षिणी भारत का सघन वन', 'Central-Southern Forest Belt', 'सघनवनानि'),
    description: T(
      'महर्षि शरभंग, सुतीक्ष्ण एवं अगस्त्य मुनि के आश्रमों में ऋषियों की रक्षा और दिव्य अस्त्रों की प्राप्ति।',
      'The vast ancient forest where Shri Ram visited sacred hermitages and received celestial weapons from Sage Agastya.',
      'अगस्त्यादि-महर्षिभ्यः दिव्यास्त्राणां प्राप्तिः।',
    ),
    image: '/images/journey/scene-05-dandakaranya.jpg',
    tag: T('तपोवन क्षेत्र', 'Forest of Sages', 'तपोवनम्'),
    slug: 'panchavati',
  },
  {
    title: T('किष्किन्धा — पंपा सरोवर व सुग्रीव मैत्री', 'Kishkindha — Pampa Sarovar & Hanuman Meet', 'किष्किन्धा — पम्पासरोवरः'),
    location: T('कर्नाटक • हम्पी-तुंगभद्रा तट', 'Karnataka • Hampi-Tungabhadra', 'कर्णाटकप्रदेशः'),
    description: T(
      'ऋष्यमूक पर्वत पर श्री हनुमान जी से प्रथम भेंट, सुग्रीव से पावन मैत्री और वानर सेना का संगठन।',
      'The sacred meeting with Shri Hanuman at Rishyamukha and the divine alliance with Sugriva.',
      'हनूमता सह प्रथममेलनं सुग्रीवेण सह मैत्री च।',
    ),
    image: '/images/journey/scene-07-kishkindha.jpg',
    tag: T('भक्त-भगवान मिलन', 'Divine Alliance', 'सङ्गमः'),
    slug: 'kishkindha',
  },
  {
    title: T('रामेश्वरम — राम सेतु व शिव प्रतिष्ठा', 'Rameshwaram — Ram Setu & Shiva Lingam', 'रामेश्वरम् — रामसेतुः'),
    location: T('तमिलनाडु • दक्षिण समुद्र तट', 'Tamil Nadu • Southern Ocean Coast', 'दक्षिणसमुद्रतटः'),
    description: T(
      'सागर पर नलों और नीलों द्वारा राम सेतु का निर्माण और विजय पूर्व भगवान शिव की दिव्य प्रतिष्ठा।',
      'The engineering marvel of Ram Setu across the ocean and the consecration of Rameshwaram Jyotirlinga.',
      'रामसेतुनिर्माणं भगवान् शङ्करस्य प्रतिष्ठापनम् च।',
    ),
    image: '/images/journey/scene-08-rameshwaram.jpg',
    tag: T('सेतु निर्माण', 'Bridge of Dharma', 'रामसेतुः'),
    slug: 'rameshwaram',
  },
]

export default function AboutPage() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  const [activeTab, setActiveTab] = useState<'mission' | 'methodology' | 'pillars'>('mission')
  const [selectedPillar, setSelectedPillar] = useState<PillarData | null>(null)
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const audioCtxRef = useRef<AudioContext | null>(null)

  const toggleAudio = () => {
    if (!isPlayingAudio) {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx()
        }
        const ctx = audioCtxRef.current
        if (ctx.state === 'suspended') ctx.resume()

        const masterGain = ctx.createGain()
        masterGain.gain.setValueAtTime(0.01, ctx.currentTime)
        masterGain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 3)
        masterGain.connect(ctx.destination)

        const freqs = [136.1, 272.2, 408.3]
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator()
          const oscGain = ctx.createGain()
          osc.type = 'sine'
          osc.frequency.setValueAtTime(f, ctx.currentTime)
          oscGain.gain.setValueAtTime(0.3 / (idx + 1), ctx.currentTime)
          osc.connect(oscGain)
          oscGain.connect(masterGain)
          osc.start()
        })
        setIsPlayingAudio(true)
      } catch {
        setIsPlayingAudio(false)
      }
    } else {
      if (audioCtxRef.current) {
        audioCtxRef.current.close()
        audioCtxRef.current = null
      }
      setIsPlayingAudio(false)
    }
  }

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close()
        audioCtxRef.current = null
      }
    }
  }, [])

  return (
    <>
      <SiteNav />
      <main className="bg-background text-foreground min-h-screen relative overflow-hidden">
        <ForestParticles atmosphere="morning" intensity={28} />

        {/* HERO SECTION WITH AUTHENTIC SACRED AYODHYA ARTWORK BACKDROP */}
        <section className="relative min-h-[85vh] lg:min-h-[90vh] flex flex-col justify-center items-center overflow-hidden border-b border-border/40 pt-28 pb-16 lg:pb-24 text-center">
          {/* Background Image Layer with Atmospheric Scrim */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/about/hero-dharmic-ayodhya.jpg"
              alt="Sacred Ayodhya and the Ramayana Expedition Trail"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center brightness-[0.42] saturate-[1.25] scale-105 transition-transform duration-1000"
            />
            {/* Multi-layered Gradients for Deep Devotional Immersion */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/80" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(234,179,8,0.18)_0%,_transparent_75%)]" />
          </div>

          <div className="mx-auto max-w-5xl px-4 sm:px-6 relative z-10 flex flex-col items-center text-center">
            {/* Sacred Sanskrit Shloka Pill */}
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/50 bg-background/80 px-5 py-2 text-xs sm:text-sm text-primary backdrop-blur-md shadow-[0_0_30px_rgba(234,179,8,0.35)] mb-4 sm:mb-6">
                <Sparkles className="size-4 text-primary animate-pulse" />
                <span className="font-deva font-semibold tracking-wide text-amber-200">
                  रामो विग्रहवान् धर्मः साधुः सत्यपराक्रमः
                </span>
              </div>
            </Reveal>

            {/* Main Headline */}
            <Reveal delay={0.1} className="w-full flex justify-center text-center">
              <h1 className={`mx-auto max-w-4xl text-center text-3xl sm:text-5xl lg:text-6xl font-black ${lang === 'en' ? 'tracking-tight' : 'tracking-normal'} text-foreground ${titleFont} pt-2 pb-2 leading-[1.2] sm:leading-[1.25]`}>
                <span className="inline-block text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-amber-600 filter drop-shadow-[0_4px_25px_rgba(234,179,8,0.45)]">
                  {t(ui.aboutPage.heading)}
                </span>
              </h1>
            </Reveal>

            {/* Subtitle */}
            <Reveal delay={0.2} className="w-full flex justify-center text-center">
              <p className={`mx-auto mt-4 max-w-3xl px-2 text-center text-sm sm:text-base md:text-lg font-medium text-foreground/90 leading-relaxed drop-shadow-md ${deva}`}>
                {t(ui.aboutPage.subtitle)}
              </p>
            </Reveal>

            {/* Quick Filter Navigation Tabs */}
            <Reveal delay={0.3}>
              <div className="mt-8 sm:mt-10 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-border/80 bg-background/90 p-1.5 backdrop-blur-xl shadow-2xl">
                {[
                  { key: 'mission', label: T('हमारा उद्देश्य', 'Our Mission & Vision', 'अस्माकम् उद्देश्यम्'), icon: Compass },
                  { key: 'methodology', label: T('कार्यप्रणाली एवं अन्वेषण', 'Field Methodology', 'कार्यप्रणाली'), icon: Camera },
                  { key: 'pillars', label: T('४ मुख्य आधारस्तंभ', '4 Core Pillars', 'चत्वारः स्तम्भाः'), icon: Shield },
                ].map((tab) => {
                  const Icon = tab.icon
                  const isActive = activeTab === tab.key
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTab(tab.key as typeof activeTab)}
                      className={`flex items-center gap-2 rounded-full px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold transition-all ${isActive
                        ? 'bg-primary text-primary-foreground shadow-[0_0_20px_rgba(234,179,8,0.5)] scale-[1.03]'
                        : 'text-foreground/80 hover:text-primary hover:bg-primary/10'
                        } ${deva}`}
                    >
                      <Icon className="size-4" />
                      <span>{t(tab.label)}</span>
                    </button>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* EXPEDITION METRICS CARDS WITH ARTWORK BACKDROPS */}
        <section className="relative z-20 -mt-8 mx-auto max-w-7xl px-5 lg:px-8 mb-16">
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {STATS.map((stat, i) => (
              <StaggerItem key={i}>
                <div className="group relative overflow-hidden rounded-2xl border border-primary/30 bg-card/90 p-5 shadow-xl backdrop-blur-xl transition-all duration-500 hover:border-primary/80 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1.5">
                  {/* Subtle Background Artwork */}
                  <div className="absolute inset-0 z-0 opacity-20 transition-opacity duration-700 group-hover:opacity-35">
                    <Image
                      src={stat.image}
                      alt={t(stat.label)}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/85 to-card/50" />
                  </div>

                  <div className="relative z-10 flex flex-col items-center text-center">
                    <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 drop-shadow-[0_2px_15px_rgba(234,179,8,0.4)]">
                      {stat.value}
                    </span>
                    <span className={`mt-2 text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors ${deva}`}>
                      {t(stat.label)}
                    </span>
                    <span className={`mt-1 text-[11px] text-muted-foreground ${deva}`}>
                      {t(stat.subtext)}
                    </span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        {/* TAB 1: MISSION & VISION WITH CINEMATIC SHOWCASE */}
        {activeTab === 'mission' && (
          <section className="py-12 lg:py-20 border-b border-border/40">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <div className="grid gap-12 lg:grid-cols-12 items-center">
                {/* Left Narrative (6 Cols) */}
                <div className="lg:col-span-6">
                  <Reveal>
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary font-deva mb-2">
                      <Compass className="size-3.5" />
                      <span>{t(ui.aboutPage.missionTitle)}</span>
                    </div>
                    <h2 className={`text-3xl sm:text-4xl font-bold text-foreground ${titleFont} leading-tight`}>
                      {lang === 'en'
                        ? 'Bridging Ancient Heritage with State-of-the-Art Digital Craft'
                        : 'प्राचीन आस्था एवं आधुनिक तकनीक का दिव्य संगम'}
                    </h2>
                    <div className="my-5 h-1 w-24 rounded-full bg-gradient-to-r from-amber-400 to-amber-600" />

                    <p className={`text-base leading-relaxed text-foreground/90 font-medium ${deva}`}>
                      {t(ui.aboutPage.missionBody)}
                    </p>

                    <p className={`mt-4 text-sm leading-relaxed text-muted-foreground ${deva}`}>
                      {lang === 'en'
                        ? 'RAMVERSE brings together historians, field researchers, archaeologists, filmmakers, and digital storytellers to recreate the historic 14-year Vanvas path of Shri Ram in a deeply engaging, interactive, and academically sound visual format.'
                        : 'रामवर्स परियोजना इतिहासकारों, पुरातत्वविदों, सिनेमैटोग्राफर्स और डिजिटल शोधकर्ताओं का एक संयुक्त प्रयास है, जिसका उद्देश्य श्री राम के 14-वर्षीय पावन वन गमन मार्ग को प्रामाणिक, संवेदनशील और आधुनिक रूप में प्रस्तुत करना है।'}
                    </p>

                    {/* Dharmic Highlights Checklist */}
                    <div className="mt-6 space-y-2.5">
                      {[
                        { hi: 'वाल्मीकि रामायण के 2500+ वर्ष प्राचीन मूल श्लोकों का वैज्ञानिक परीक्षण', en: 'Scientific GIS correlation of 2500+ year old Valmiki Ramayana shlokas' },
                        { hi: 'अयोध्या से रामेश्वरम व श्रीलंका तक 290+ तीर्थों का ऑन-ग्राउंड छायांकन', en: 'On-ground 4K documentation of 290+ sacred tirthas across India and Sri Lanka' },
                        { hi: 'निषादराज, केवट, शबरी व जटायु के सामाजिक समरसता संदेश का प्रसार', en: 'Amplifying the timeless ideals of universal fraternity and social equality' },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/85">
                          <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                          <span className={deva}>{lang === 'en' ? item.en : item.hi}</span>
                        </div>
                      ))}
                    </div>

                    {/* Interactive Action Controls */}
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Link
                        href="/story-experience"
                        className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3 text-xs font-bold text-black shadow-[0_0_20px_rgba(234,179,8,0.4)] transition-all hover:scale-105 ${deva}`}
                      >
                        <BookOpen className="size-3.5" />
                        <span>{t(ui.hero.exploreStory)}</span>
                        <ArrowRight className="size-3.5" />
                      </Link>

                      <Link
                        href="/journey"
                        className={`inline-flex items-center gap-2 rounded-full border border-border/80 bg-card px-6 py-3 text-xs font-bold text-foreground transition-all hover:border-primary/60 hover:text-primary ${deva}`}
                      >
                        <Compass className="size-3.5 text-primary" />
                        <span>{t(ui.hero.exploreJourney)}</span>
                      </Link>

                      <button
                        type="button"
                        onClick={toggleAudio}
                        title={isPlayingAudio ? 'Mute sacred ambient tone' : 'Play sacred ambient tone (136.1 Hz)'}
                        className="flex items-center gap-2 rounded-full border border-border/70 bg-card px-3.5 py-3 text-xs text-foreground/80 transition-all hover:border-primary/60 hover:text-primary"
                      >
                        {isPlayingAudio ? (
                          <>
                            <Volume2 className="size-3.5 text-primary animate-pulse" />
                            <span className="text-[11px] font-mono text-primary">136.1Hz</span>
                          </>
                        ) : (
                          <>
                            <VolumeX className="size-3.5 text-muted-foreground" />
                            <span className="text-[11px] text-muted-foreground">Ambient Sound</span>
                          </>
                        )}
                      </button>
                    </div>
                  </Reveal>
                </div>

                {/* Right Visual Image & Video Trigger (6 Cols) */}
                <div className="lg:col-span-6">
                  <Reveal delay={0.2}>
                    <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-2 border-primary/40 shadow-2xl shadow-black/80">
                      <Image
                        src="/images/ram-sita-laxman-vanvas.jpg"
                        alt="Holy Trio Shri Ram, Mata Sita, Lakshman ji on the Sacred Expedition"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-[1.2s] group-hover:scale-105 brightness-[0.8] group-hover:brightness-[0.95]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-black/30 to-transparent" />

                      {/* Play Trailer Floating Overlay Button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <button
                          type="button"
                          onClick={() => setIsVideoModalOpen(true)}
                          className="group/btn flex items-center gap-3 rounded-full border border-primary/70 bg-background/90 p-2.5 pr-6 backdrop-blur-xl shadow-2xl transition-all hover:scale-110 hover:border-primary hover:bg-background"
                        >
                          <span className="flex size-12 items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-amber-600 text-black shadow-lg transition-transform group-hover/btn:scale-105">
                            <Play className="size-5 translate-x-0.5 fill-current" strokeWidth={0} />
                          </span>
                          <div className="text-left">
                            <p className={`text-xs font-bold text-foreground group-hover/btn:text-primary ${deva}`}>
                              {lang === 'en' ? 'Watch Documentary Teaser' : 'वृत्तचित्र का टीज़र देखें'}
                            </p>
                            <p className="text-[10px] text-amber-400 font-medium">4K Cinematic Odyssey</p>
                          </div>
                        </button>
                      </div>

                      {/* Bottom Banner */}
                      <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-primary/30 bg-background/90 p-4 backdrop-blur-md">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-primary font-serif">RAMVERSE • 48 Days Expedition</p>
                          <span className="text-[10px] rounded-full bg-primary/20 text-primary px-2.5 py-0.5 font-semibold">4K HDR</span>
                        </div>
                        <p className={`text-[11px] text-muted-foreground mt-1 ${deva}`}>
                          {t(ui.hero.subtitle)}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 2: METHODOLOGY & FIELD EXPLORATION */}
        {activeTab === 'methodology' && (
          <section className="py-12 lg:py-20 border-b border-border/40">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <Reveal>
                <div className="text-center max-w-3xl mx-auto mb-14">
                  <span className="text-xs uppercase tracking-brand text-primary font-deva font-bold">
                    कार्यप्रणाली एवं अन्वेषण • Field Methodology
                  </span>
                  <h2 className={`mt-2 text-3xl sm:text-4xl font-bold text-foreground ${titleFont}`}>
                    {lang === 'en'
                      ? 'Rigorous Field Research & Technical Precision'
                      : 'जमीनी शोध, वैज्ञानिक परीक्षण एवं प्रामाणिकता'}
                  </h2>
                  <p className={`mt-3 text-sm text-muted-foreground ${deva}`}>
                    {lang === 'en'
                      ? 'Combining astronomical calculations, ancient Sanskrit texts, and high-precision satellite GIS mapping.'
                      : 'खगोलीय गणनाओं, संस्कृत मूलग्रंथों एवं आधुनिक उपग्रह जीआईएस मानचित्रण का त्रि-आयामी समन्वय।'}
                  </p>
                </div>
              </Reveal>

              <Stagger className="grid gap-8 sm:grid-cols-3" stagger={0.1}>
                {[
                  {
                    icon: MapPin,
                    title: T('स्थान-दर-स्थान मैपिंग', 'Point-to-Point Ground Tracking', 'प्रत्यक्षस्थानदर्शनम्'),
                    desc: T(
                      'अयोध्या से लेकर श्रीलंका के गॉल तक प्रत्येक पावन स्थल पर स्वयं पहुंचकर जीपीएस निर्देशांक, भौगोलिक स्थिति और स्थानीय विवरणों का संकलन।',
                      'Visiting every sacred shrine, river bend, and hill in person to document coordinates and archaeological features.',
                      'प्रत्येकतीर्थस्य जीपीएस-निर्देशाङ्क-सङ्कलनम्।',
                    ),
                    img: '/images/journey/scene-04-chitrakoot.jpg',
                  },
                  {
                    icon: Landmark,
                    title: T('अभिलेखीय व पुरातात्विक साक्ष्य', 'Epigraphical & Scriptural Cross-Reference', 'शिलालेखसाक्ष्याणि'),
                    desc: T(
                      'वाल्मीकि रामायण, रघुवंशम्, कम्बन रामायण और अशोक-चोल शिलालेखों में वर्णित संदर्भों का तुलनात्मक अध्ययन।',
                      'Cross-corroborating Sanskrit verses with medieval stone epigraphs, temple copper plates, and regional texts.',
                      'ग्रन्थेषु शिलालेखेषु च उल्लेखानां तुलनात्मकम् अध्ययनम्।',
                    ),
                    img: '/images/about/valmiki-scripture.jpg',
                  },
                  {
                    icon: Globe2,
                    title: T('स्थानीय लोक-स्मृति व संवाद', 'Indigenous Oral Memory Dialogues', 'लोकस्मृतिसंवादः'),
                    desc: T(
                      'वनवासी जनजातियों (भील, गोंड, कोल) के लोकगीतों, बुजुर्गों की स्मृतियों और लोक-कथाओं का प्रामाणिक दस्तावेजीकरण।',
                      'Preserving generational folk memories and living ballads of tribal communities across the forest trail.',
                      'जनजातीनां लोकगीतानां प्रामाणिकीकरणम्।',
                    ),
                    img: '/images/shringverpur-ganga-crossing.jpg',
                  },
                ].map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <StaggerItem key={idx} className="h-full">
                      <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card p-6 shadow-xl transition-all duration-500 hover:border-primary/80 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1.5">
                        <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-black mb-5">
                          <Image
                            src={item.img}
                            alt={t(item.title)}
                            fill
                            className="object-cover transition-transform duration-[1.2s] group-hover:scale-110 brightness-[0.75] group-hover:brightness-[0.95]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                          <div className="flex size-10 items-center justify-center rounded-xl border border-primary/50 bg-background/85 text-primary absolute bottom-3 left-3 backdrop-blur shadow-md">
                            <Icon className="size-5" />
                          </div>
                        </div>

                        <h3 className={`text-xl font-bold text-foreground group-hover:text-primary transition-colors ${titleFont}`}>
                          {t(item.title)}
                        </h3>

                        <p className={`mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground flex-1 ${deva}`}>
                          {t(item.desc)}
                        </p>
                      </div>
                    </StaggerItem>
                  )
                })}
              </Stagger>
            </div>
          </section>
        )}

        {/* TAB 3: 4 CORE PILLARS WITH IMAGE CARDS */}
        {activeTab === 'pillars' && (
          <section className="py-12 lg:py-20 border-b border-border/40">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <Reveal>
                <div className="text-center max-w-3xl mx-auto mb-14">
                  <span className="text-xs uppercase tracking-brand text-primary font-deva font-bold">
                    चार मुख्य आधारस्तंभ • Core Pillars
                  </span>
                  <h2 className={`mt-2 text-3xl sm:text-4xl font-bold text-foreground ${titleFont}`}>
                    {lang === 'en'
                      ? 'How We Bring the Epic to Life for Generations'
                      : 'परियोजना की प्रामाणिकता एवं मुख्य आधार'}
                  </h2>
                </div>
              </Reveal>

              <Stagger className="grid gap-8 sm:grid-cols-2" stagger={0.1}>
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon
                  return (
                    <StaggerItem key={pillar.id} className="h-full">
                      <div
                        onClick={() => setSelectedPillar(pillar)}
                        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card/90 transition-all duration-500 hover:border-primary/80 hover:shadow-2xl hover:shadow-primary/15 hover:-translate-y-1.5 cursor-pointer backdrop-blur-md"
                      >
                        <div className="relative h-52 sm:h-60 w-full overflow-hidden bg-black">
                          <Image
                            src={pillar.image}
                            alt={t(pillar.title)}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover brightness-[0.7] transition-transform duration-[1.2s] ease-out group-hover:scale-110 group-hover:brightness-[0.9]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />

                          <div className="absolute left-4 top-4 flex items-center gap-2">
                            <span className={`rounded-full border border-primary/50 bg-background/85 px-3.5 py-1 text-[11px] font-bold text-primary backdrop-blur-md shadow-md ${deva}`}>
                              {t(pillar.tag)}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col p-6 sm:p-7">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="flex size-11 items-center justify-center rounded-xl border border-primary/40 bg-primary/15 text-primary shrink-0">
                              <Icon className="size-5" />
                            </div>
                            <div>
                              <h3 className={`text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors ${titleFont}`}>
                                {t(pillar.title)}
                              </h3>
                              <p className={`text-xs text-primary font-semibold ${deva}`}>
                                {t(pillar.subtitle)}
                              </p>
                            </div>
                          </div>

                          <p className={`mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground flex-1 ${deva}`}>
                            {t(pillar.description)}
                          </p>

                          <div className="mt-6 pt-4 border-t border-border/40 flex items-center justify-between">
                            <span className={`text-xs font-semibold text-primary group-hover:underline inline-flex items-center gap-1.5 ${deva}`}>
                              <span>{lang === 'en' ? 'View Details' : 'विस्तृत विवरण देखें'}</span>
                              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                            </span>
                            <Sparkles className="size-4 text-primary/60 group-hover:text-primary group-hover:rotate-45 transition-all" />
                          </div>
                        </div>
                      </div>
                    </StaggerItem>
                  )
                })}
              </Stagger>
            </div>
          </section>
        )}

        {/* SACRED EXPEDITION PHOTOGRAPHIC GALLERY (तीर्थ अन्वेषण दीर्घा) */}
        <section className="py-16 lg:py-24 border-b border-border/40 bg-card/30">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary font-deva mb-2">
                    <Camera className="size-3.5" />
                    <span>तीर्थ अन्वेषण दीर्घा • Sacred Expedition Gallery</span>
                  </div>
                  <h2 className={`text-3xl sm:text-4xl font-bold text-foreground ${titleFont}`}>
                    {lang === 'en' ? 'Living Footsteps of the Vanvas Trail' : 'वन गमन पथ के जीवंत साक्ष्य एवं पावन तीर्थ'}
                  </h2>
                </div>
                <Link
                  href="/places"
                  className={`inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline ${deva}`}
                >
                  <span>{lang === 'en' ? 'Explore all 290+ Tirthas' : 'सभी २९०+ तीर्थों का दर्शन करें'}</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </Reveal>

            <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
              {EXPEDITION_HIGHLIGHTS.map((item, idx) => (
                <StaggerItem key={idx}>
                  <Link
                    href={`/places/${item.slug}`}
                    className="group block relative h-80 overflow-hidden rounded-3xl border border-border/60 bg-black shadow-xl transition-all duration-500 hover:border-primary/80 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1"
                  >
                    <Image
                      src={item.image}
                      alt={t(item.title)}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[1.2s] group-hover:scale-110 brightness-[0.7] group-hover:brightness-[0.9]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                    {/* Top Tag */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className={`rounded-full border border-primary/40 bg-background/80 px-3 py-1 text-[11px] font-bold text-primary backdrop-blur-md ${deva}`}>
                        {t(item.tag)}
                      </span>
                      <span className="flex size-8 items-center justify-center rounded-full bg-black/60 text-white/80 backdrop-blur group-hover:bg-primary group-hover:text-black transition-colors">
                        <ArrowRight className="size-4 -rotate-45 group-hover:rotate-0 transition-transform" />
                      </span>
                    </div>

                    {/* Bottom Details */}
                    <div className="absolute bottom-0 inset-x-0 p-5">
                      <p className="text-[11px] text-amber-300 font-semibold">{t(item.location)}</p>
                      <h3 className={`text-lg font-bold text-white group-hover:text-primary transition-colors ${titleFont} mt-0.5`}>
                        {t(item.title)}
                      </h3>
                      <p className={`text-xs text-zinc-300 mt-1 line-clamp-2 ${deva}`}>
                        {t(item.description)}
                      </p>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* PARCHMENT SACRED QUOTE & COMMITMENT BANNER */}
        <section className="bg-parchment text-parchment-foreground py-16 lg:py-24 relative overflow-hidden">
          {/* Subtle Background Texture Layer */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <Image
              src="/images/about/valmiki-scripture.jpg"
              alt="Sacred Inscription Motif"
              fill
              className="object-cover"
            />
          </div>

          <div className="mx-auto max-w-4xl px-5 lg:px-8 text-center relative z-10">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-parchment-muted/50 bg-parchment-muted/10 px-4 py-1.5 text-xs text-parchment-muted font-bold font-deva mb-3">
                <Sparkles className="size-3.5" />
                <span>शाश्वत संकल्प • Civilizational Commitment</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className={`text-2xl sm:text-4xl font-bold leading-relaxed text-parchment-foreground ${titleFont}`}>
                “धर्मो रक्षति रक्षितः — जो धर्म की रक्षा करता है, धर्म उसकी रक्षा करता है।”
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mx-auto my-6 h-px w-24 bg-parchment-muted/50" />
              <p className={`text-sm sm:text-base leading-relaxed text-parchment-muted max-w-2xl mx-auto ${deva}`}>
                {t(ui.hero.mantra)} — {t(ui.hero.mantraSub)}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/story-experience"
                  className={`inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold text-primary-foreground shadow-md transition-all hover:scale-105 ${deva}`}
                >
                  <BookOpen className="size-3.5" />
                  <span>{t(ui.hero.exploreStory)}</span>
                </Link>
                <Link
                  href="/journey"
                  className={`inline-flex items-center gap-2 rounded-full border border-parchment-muted/50 bg-parchment px-6 py-3 text-xs font-bold text-parchment-foreground transition-all hover:bg-parchment-muted/20 ${deva}`}
                >
                  <Compass className="size-3.5" />
                  <span>{t(ui.hero.exploreJourney)}</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* PILLAR SPOTLIGHT MODAL */}
        <AnimatePresence>
          {selectedPillar && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPillar(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-primary/50 bg-card p-6 sm:p-8 shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPillar(null)}
                  className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <X className="size-5" />
                </button>

                <div className="relative h-52 w-full overflow-hidden rounded-2xl mb-6">
                  <Image
                    src={selectedPillar.image}
                    alt={t(selectedPillar.title)}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                </div>

                <h3 className={`text-2xl sm:text-3xl font-bold text-foreground ${titleFont}`}>
                  {t(selectedPillar.title)}
                </h3>
                <p className={`text-xs text-primary font-semibold mt-1 ${deva}`}>
                  {t(selectedPillar.subtitle)}
                </p>

                <div className="space-y-4 mt-6">
                  <div className="rounded-xl border border-border/60 bg-background/60 p-4">
                    <p className={`text-xs font-semibold uppercase tracking-wider text-primary ${deva}`}>
                      {lang === 'en' ? 'Core Focus' : 'प्रमुख कार्य एवं उद्देश्य'}
                    </p>
                    <p className={`text-sm text-foreground/90 mt-1 leading-relaxed ${deva}`}>
                      {t(selectedPillar.description)}
                    </p>
                  </div>

                  <div className="rounded-xl border border-primary/30 bg-primary/10 p-4">
                    <p className={`text-xs font-semibold uppercase tracking-wider text-primary ${deva}`}>
                      {lang === 'en' ? 'Detailed Methodology' : 'विस्तृत कार्यप्रणाली एवं प्रभाव'}
                    </p>
                    <p className={`text-sm text-foreground font-medium mt-1 leading-relaxed ${deva}`}>
                      ✦ {t(selectedPillar.details)}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CINEMATIC VIDEO MODAL */}
        <AnimatePresence>
          {isVideoModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsVideoModalOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-primary/40 bg-card p-3 shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setIsVideoModalOpen(false)}
                  className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <X className="size-5" />
                </button>

                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/3vytH1BSoIc?autoplay=1&rel=0"
                    title="RAMVERSE Documentary Teaser"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="size-full border-0"
                  />
                </div>

                <div className="p-4">
                  <h3 className={`text-xl font-semibold text-foreground ${titleFont}`}>
                    RAMVERSE — {t(ui.brandTagline)}
                  </h3>
                  <p className={`mt-1 text-sm text-muted-foreground ${deva}`}>
                    {t(ui.hero.subtitle)}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <SiteFooter />
    </>
  )
}
