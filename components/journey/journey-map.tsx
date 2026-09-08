'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Sparkles, Compass, ArrowRight, Layers, Navigation, Play, Pause } from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

interface MapWaypoint {
  id: string
  x: number // % on map
  y: number // % on map
  name: LangText
  region: LangText
  sceneId: string
  details: LangText
  river?: LangText
}

const WAYPOINTS: MapWaypoint[] = [
  {
    id: 'ayodhya',
    x: 48,
    y: 12,
    name: T('अयोध्या धाम', 'Ayodhya Dham', 'अयोध्याधाम'),
    region: T('कोसल राज्य (उत्तर)', 'Kosala Kingdom (North)', 'कोसलराज्यम्'),
    sceneId: 'scene-01',
    river: T('सरयू नदी', 'Sarayu River', 'सरयूनदी'),
    details: T('सरयू नदी के तट पर इक्ष्वाकु वंश की राजधानी जहाँ से 14 वर्ष के वनवास का आरम्भ हुआ।', 'The royal capital on the banks of Sarayu where the 14-year exile commenced.', 'इक्ष्वाकुराजधानी यतः वनवासप्रारम्भः अभवत्।'),
  },
  {
    id: 'shringverpur',
    x: 46,
    y: 22,
    name: T('शृंगवेरपुर (रामचौरा)', 'Shringverpur (Ramchaura)', 'शृङ्गवेरपुरम्'),
    region: T('गंगा तट (उत्तर)', 'Ganga Banks (North)', 'गङ्गातटः'),
    sceneId: 'scene-02',
    river: T('गंगा नदी', 'Ganga River', 'गङ्गानदी'),
    details: T('निषादराज गुह से मिलन एवं केवट द्वारा चरण धोकर गंगा पार कराने का पावन स्थल।', 'Meeting Nishadraj Guha and the sacred Kewat river crossing.', 'निषादराजमिलनं केवटपादप्रक्षालनं च।'),
  },
  {
    id: 'prayagraj',
    x: 47,
    y: 30,
    name: T('प्रयागराज (त्रिवेणी संगम)', 'Prayagraj (Triveni Sangam)', 'प्रयागराजः'),
    region: T('तीर्थराज संगम', 'King of Pilgrimages', 'तीर्थराजसङ्गमः'),
    sceneId: 'scene-03',
    river: T('त्रिवेणी संगम', 'Triveni Sangam', 'त्रिवेणीसङ्गमः'),
    details: T('गंगा-यमुना-सरस्वती संगम एवं महर्षि भारद्वाज का विशाल तपोवन गुरुकुल।', 'Sacred confluence and the hermitage of Sage Bharadwaj.', 'त्रिवेणीसङ्गमः भारद्वाजाश्रमः च।'),
  },
  {
    id: 'chitrakoot',
    x: 44,
    y: 39,
    name: T('चित्रकूट धाम', 'Chitrakoot Dham', 'चित्रकूटधाम'),
    region: T('मंदाकिनी व कामदगिरि', 'Mandakini & Kamadgiri', 'मन्दाकिनीतटः'),
    sceneId: 'scene-04',
    river: T('मंदाकिनी नदी', 'Mandakini River', 'मन्दाकिनीनदी'),
    details: T('पर्णकुटी निवास, महर्षि वाल्मीकि संवाद एवं भरत-मिलाप व पादुका समर्पण।', 'Parnakuti cottage, Valmiki meeting, and Bharat receiving the holy sandals.', 'पर्णकुटीनिवासः भरताय पादुकासमर्पणं च।'),
  },
  {
    id: 'dandakaranya',
    x: 42,
    y: 52,
    name: T('दण्डकारण्य महावन', 'Dandakaranya Primeval Forest', 'दण्डकारण्यम्'),
    region: T('मध्य भारत वनखंड', 'Central Forest Belt', 'महावनम्'),
    sceneId: 'scene-05',
    details: T('10 वर्षों का सघन वन-निवास, मुनियों को अभयदान एवं महर्षि अगस्त्य से दिव्य अस्त्र प्राप्ति।', 'Ten years in the wild, protecting sages and receiving the Vishnu bow.', 'ऋषिअभयदानं दिव्यास्त्रप्राप्तिः च।'),
  },
  {
    id: 'panchavati',
    x: 36,
    y: 62,
    name: T('पंचवटी (नासिक)', 'Panchavati (Nasik)', 'पञ्चवटी (नासिक)'),
    region: T('गोदावरी तट', 'Godavari Banks', 'गोदावरीतटः'),
    sceneId: 'scene-06',
    river: T('गोदावरी नदी', 'Godavari River', 'गोदावरीनदी'),
    details: T('स्वर्णमृग प्रसंग, रावण द्वारा सीता हरण एवं जटायु का शौर्यपूर्ण आत्मोत्सर्ग।', 'Golden deer deception, Sita abduction, and Jatayu’s sacrifice.', 'स्वर्णमृगः सीताहरणं जटायुमोक्षः च।'),
  },
  {
    id: 'kishkindha',
    x: 41,
    y: 74,
    name: T('किष्किन्धा (हम्पी)', 'Kishkindha (Hampi)', 'किष्किन्धा'),
    region: T('तुंगभद्रा एवं पंपा सरोवर', 'Tungabhadra & Pampa Lake', 'तुङ्गभद्रातटः'),
    sceneId: 'scene-07',
    river: T('तुंगभद्रा नदी', 'Tungabhadra River', 'तुङ्गभद्रानदी'),
    details: T('शबरी के मीठे बेर, हनुमान जी से प्रथम मिलन एवं सुग्रीव से अग्नि-साक्षी मित्रता।', 'Tasting Shabari’s berries, meeting Hanuman, and the Sugriva alliance.', 'शबरीभक्तिः हनुमन्मिलनं वानरमैत्री च।'),
  },
  {
    id: 'rameshwaram',
    x: 45,
    y: 88,
    name: T('रामेश्वरम एवं रामसेतु', 'Rameshwaram & Ram Setu', 'रामेश्वरम् सेतुबन्धः च'),
    region: T('दक्षिणी महासागर तट', 'Southern Ocean Shore', 'दक्षिणसमुद्रतटः'),
    sceneId: 'scene-08',
    details: T('पार्थिव शिव ज्योतिर्लिंग प्रतिष्ठा एवं नल-नील द्वारा समुद्र पर 100 योजन सेतु निर्माण।', 'Consecrating Shiva Jyotirlinga and constructing the 100-yojana floating bridge.', 'शिवलिङ्गप्रतिष्ठा रामसेतुनिर्माणं च।'),
  },
  {
    id: 'lanka',
    x: 49,
    y: 97,
    name: T('लंका एवं अशोक वाटिका', 'Lanka & Ashoka Vatika', 'लङ्का अशोकवाटिका च'),
    region: T('त्रिकूट पर्वत (श्रीलंका)', 'Trikuta Mountain', 'त्रिकूटपर्वतः'),
    sceneId: 'scene-09',
    details: T('धर्म-युद्ध में रावण का वध, विभीषण का राज्याभिषेक एवं पुष्पक विमान से अयोध्या वापसी।', 'Fall of Ravana, victory of righteousness, and return on Pushpaka Vimana.', 'रावणवधः पुष्पकविमानेन प्रत्यावर्तनं च।'),
  },
]

const TRAIL_PATH = 'M 48 12 Q 47 17 46 22 T 47 30 T 44 39 T 42 52 T 36 62 T 41 74 T 45 88 T 49 97'

export function JourneyMap() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  const [selectedWaypoint, setSelectedWaypoint] = useState<MapWaypoint>(WAYPOINTS[0])
  const [isAutoTracing, setIsAutoTracing] = useState(true)

  // Auto-trace animation cycle through waypoints
  useEffect(() => {
    if (!isAutoTracing) return
    const interval = setInterval(() => {
      setSelectedWaypoint((prev) => {
        const currentIndex = WAYPOINTS.findIndex((w) => w.id === prev.id)
        const nextIndex = (currentIndex + 1) % WAYPOINTS.length
        return WAYPOINTS[nextIndex]
      })
    }, 4500)
    return () => clearInterval(interval)
  }, [isAutoTracing])

  const jumpToScene = (sceneId: string) => {
    const el = document.getElementById(sceneId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const selectedIndex = WAYPOINTS.findIndex((w) => w.id === selectedWaypoint.id)

  return (
    <section className="relative overflow-hidden border-b border-border/30 bg-background py-20 lg:py-28">
      {/* Background glow & subtle sacred grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,rgba(234,179,8,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs text-primary backdrop-blur mb-3 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
              <Navigation className="size-3.5 text-primary animate-pulse" />
              <span className={deva}>
                {lang === 'en'
                  ? 'Animated Sacred Route Map'
                  : 'श्रीराम वन गमन सचित्र सजीव मानचित्र'}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className={`text-3xl font-extrabold sm:text-5xl text-foreground ${titleFont} pt-1 pb-2 leading-[1.25] sm:leading-[1.2]`}>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-500 drop-shadow-[0_2px_12px_rgba(234,179,8,0.3)] inline-block">
                {lang === 'en'
                  ? 'The Sacred Path from Ayodhya to Lanka'
                  : 'अयोध्या से लंका तक — पावन वन गमन पथ'}
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className={`mt-2 text-base text-muted-foreground leading-relaxed ${deva}`}>
              {lang === 'en'
                ? 'Watch the living laser trail trace Shri Ram’s 14-year subcontinental journey or click any waypoint.'
                : 'अयोध्या से लंका तक गतिमान दिव्य ऊर्जा-रेखा एवं तीर्थों के पावन प्रसंग देखें।'}
            </p>
          </Reveal>
        </div>

        {/* MAP & DETAIL CONTAINER */}
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          {/* LEFT: ANCIENT ILLUSTRATED ANIMATED SVG MAP (6.5 Cols) */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto overflow-hidden rounded-3xl border-2 border-primary/40 bg-gradient-to-b from-card/90 via-card/75 to-black p-6 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl">
              {/* Radar Grid Texture */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_50%,rgba(234,179,8,0.08)_0%,transparent_80%)] pointer-events-none" />
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(234,179,8,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(234,179,8,0.05)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

              {/* Top Map Header HUD */}
              <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between border-b border-primary/20 pb-2">
                <div className="flex items-center gap-2">
                  <span className="relative flex size-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex rounded-full size-2 bg-primary" />
                  </span>
                  <span className="text-[11px] font-mono text-primary uppercase font-bold tracking-wider">
                    GPS TRACKER • KOSALA → LANKA
                  </span>
                </div>

                {/* Auto Trace Toggle */}
                <button
                  type="button"
                  onClick={() => setIsAutoTracing((v) => !v)}
                  className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold border transition-all ${
                    isAutoTracing
                      ? 'border-primary bg-primary text-primary-foreground shadow-[0_0_10px_rgba(234,179,8,0.5)]'
                      : 'border-border/60 bg-black/60 text-muted-foreground hover:text-white'
                  }`}
                >
                  {isAutoTracing ? <Pause className="size-2.5 fill-current" /> : <Play className="size-2.5 fill-current" />}
                  <span>{isAutoTracing ? 'Tracing' : 'Paused'}</span>
                </button>
              </div>

              {/* ANIMATED SVG TRAILS & FLOWING ENERGY LASER */}
              <svg
                className="absolute inset-0 size-full pointer-events-none z-10"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <defs>
                  {/* Neon Glow Filter */}
                  <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="1.5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>

                  {/* Gradient for traveling trail */}
                  <linearGradient id="laserGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#eab308" stopOpacity="1" />
                    <stop offset="100%" stopColor="#fef08a" stopOpacity="0.9" />
                  </linearGradient>

                  {/* River Gradient */}
                  <linearGradient id="riverBlue" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0284c7" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#0284c7" stopOpacity="0.2" />
                  </linearGradient>
                </defs>

                {/* Background Sacred River Flows */}
                {/* 1. Sarayu River at Ayodhya */}
                <path
                  d="M 25 10 Q 48 13 75 11"
                  fill="none"
                  stroke="url(#riverBlue)"
                  strokeWidth="0.8"
                  strokeDasharray="2, 1"
                  className="animate-[pulse_3s_ease-in-out_infinite]"
                />
                {/* 2. Ganga River at Shringverpur & Prayag */}
                <path
                  d="M 18 20 Q 46 25 82 28"
                  fill="none"
                  stroke="url(#riverBlue)"
                  strokeWidth="1.2"
                  strokeDasharray="3, 1"
                />
                {/* 3. Godavari River at Panchavati */}
                <path
                  d="M 12 59 Q 36 63 68 66"
                  fill="none"
                  stroke="url(#riverBlue)"
                  strokeWidth="1"
                  strokeDasharray="2.5, 1"
                />

                {/* 1. Base Trail Shadow / Outer Glow */}
                <path
                  d={TRAIL_PATH}
                  fill="none"
                  stroke="rgba(234, 179, 8, 0.25)"
                  strokeWidth="2.5"
                  filter="url(#goldGlow)"
                />

                {/* 2. Dotted Geological Road Path */}
                <path
                  d={TRAIL_PATH}
                  fill="none"
                  stroke="rgba(234, 179, 8, 0.45)"
                  strokeWidth="0.8"
                  strokeDasharray="1.5, 1.5"
                />

                {/* 3. CONTINUOUSLY FLOWING LASER ENERGY LINE (Animated Dash Flow) */}
                <path
                  d={TRAIL_PATH}
                  fill="none"
                  stroke="url(#laserGradient)"
                  strokeWidth="1"
                  strokeDasharray="4, 3"
                  className="animate-[dash_6s_linear_infinite]"
                  style={{
                    strokeDashoffset: 100,
                    animation: 'dashFlow 4s linear infinite',
                  }}
                />

                {/* 4. Solid Inner Core Line */}
                <path
                  d={TRAIL_PATH}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="0.4"
                />

                {/* 5. TRAVELING SACRED LIGHT ORB (Particle moving along path) */}
                <circle r="1.8" fill="#fef08a" filter="url(#goldGlow)">
                  <animateMotion
                    path={TRAIL_PATH}
                    dur="7s"
                    repeatCount="indefinite"
                    rotate="auto"
                  />
                </circle>
                <circle r="3.2" fill="none" stroke="#f59e0b" strokeWidth="0.6" opacity="0.8">
                  <animateMotion
                    path={TRAIL_PATH}
                    dur="7s"
                    repeatCount="indefinite"
                    rotate="auto"
                  />
                </circle>
              </svg>

              <style jsx>{`
                @keyframes dashFlow {
                  from {
                    stroke-dashoffset: 28;
                  }
                  to {
                    stroke-dashoffset: 0;
                  }
                }
              `}</style>

              {/* SACRED INTERACTIVE WAYPOINT NODES */}
              {WAYPOINTS.map((wp, idx) => {
                const isSelected = selectedWaypoint.id === wp.id
                return (
                  <button
                    key={wp.id}
                    type="button"
                    onClick={() => {
                      setSelectedWaypoint(wp)
                      setIsAutoTracing(false)
                    }}
                    style={{ left: `${wp.x}%`, top: `${wp.y}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 z-30 flex items-center justify-center p-1 cursor-pointer focus:outline-none"
                    title={t(wp.name)}
                  >
                    {/* Pulsing Sonar Ring on Selection */}
                    {isSelected && (
                      <>
                        <span className="absolute size-9 rounded-full bg-primary/40 animate-ping" />
                        <span className="absolute size-12 rounded-full border border-primary/50 animate-[spin_8s_linear_infinite]" />
                      </>
                    )}

                    {/* Node Core Badge */}
                    <div
                      className={`flex size-6 sm:size-7 items-center justify-center rounded-full border transition-all duration-300 ${
                        isSelected
                          ? 'border-2 border-primary bg-primary text-primary-foreground scale-135 shadow-[0_0_20px_rgba(234,179,8,0.9)] z-10'
                          : 'border-primary/60 bg-black/90 text-primary hover:scale-115 hover:border-primary hover:bg-primary/20'
                      }`}
                    >
                      <span className="font-mono text-[9px] sm:text-[10px] font-bold">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Floating Illuminated Tooltip Label */}
                    <div
                      className={`absolute left-full ml-2.5 whitespace-nowrap rounded-lg px-2 py-0.5 text-[10px] font-bold transition-all pointer-events-none ${
                        isSelected
                          ? 'border border-primary bg-black/90 text-amber-300 shadow-[0_0_12px_rgba(234,179,8,0.4)] opacity-100 scale-105'
                          : 'border border-border/60 bg-black/70 text-muted-foreground opacity-0 group-hover:opacity-100'
                      } ${deva}`}
                    >
                      <span>{t(wp.name).split(' ')[0]}</span>
                    </div>
                  </button>
                )
              })}

              {/* Bottom Map Legend */}
              <div className="absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between text-[10px] text-muted-foreground border-t border-primary/20 pt-2 font-mono">
                <span className="flex items-center gap-1 text-primary">
                  <Sparkles className="size-3 animate-spin" style={{ animationDuration: '8s' }} />
                  <span>AYODHYA (01)</span>
                </span>
                <span className="text-muted-foreground/60">━━━━━ 3,000+ KM ━━━━━</span>
                <span className="flex items-center gap-1 text-amber-300">
                  <span>LANKA (09)</span>
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: SELECTED WAYPOINT SPOTLIGHT & QUICK SELECTOR (5.5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Selected Waypoint Spotlight Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedWaypoint.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="rounded-3xl border-2 border-primary/50 bg-gradient-to-br from-card via-card/90 to-primary/10 p-6 sm:p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden"
              >
                {/* Decorative glow corner */}
                <div className="absolute -top-10 -right-10 size-28 bg-primary/20 rounded-full blur-2xl pointer-events-none" />

                {/* Region & River Badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                    <MapPin className="size-3.5 text-primary animate-bounce" />
                    <span className={deva}>{t(selectedWaypoint.region)}</span>
                  </div>

                  {selectedWaypoint.river && (
                    <span className={`rounded-full border border-sky-500/40 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-bold text-sky-400 ${deva}`}>
                      🌊 {t(selectedWaypoint.river)}
                    </span>
                  )}
                </div>

                <h3 className={`text-2xl sm:text-3xl font-extrabold text-foreground mb-3 ${titleFont}`}>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
                    {t(selectedWaypoint.name)}
                  </span>
                </h3>

                <p className={`text-sm leading-relaxed text-foreground/90 mb-6 ${deva}`}>
                  {t(selectedWaypoint.details)}
                </p>

                <div className="pt-5 border-t border-border/40 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => jumpToScene(selectedWaypoint.sceneId)}
                    className={`inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-[0_0_16px_rgba(234,179,8,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_24px_rgba(234,179,8,0.6)] ${deva}`}
                  >
                    <span>{lang === 'en' ? 'Jump to Forest Scene' : 'प्रसंग पर जाएं'}</span>
                    <ArrowRight className="size-3.5" />
                  </button>

                  <span className="font-mono text-xs font-bold text-primary">
                    Node {selectedIndex + 1} of {WAYPOINTS.length}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick Waypoints List Grid */}
            <div className="rounded-2xl border border-border/60 bg-card/60 p-3 sm:p-4 backdrop-blur-md">
              <div className="flex items-center justify-between gap-2 mb-2.5 px-1">
                <span className="text-[11px] font-mono uppercase font-bold text-muted-foreground flex items-center gap-1.5">
                  <Layers className="size-3 text-primary" />
                  <span>ALL 9 WAYPOINTS</span>
                </span>
                <span className="text-[10px] text-primary font-mono">Select to trace</span>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {WAYPOINTS.map((wp, idx) => {
                  const isCurrent = wp.id === selectedWaypoint.id
                  return (
                    <button
                      key={wp.id}
                      type="button"
                      onClick={() => {
                        setSelectedWaypoint(wp)
                        setIsAutoTracing(false)
                      }}
                      className={`flex items-center gap-1.5 rounded-xl px-2 py-1.5 text-left transition-all ${
                        isCurrent
                          ? 'border border-primary bg-primary/20 text-primary font-bold shadow-xs'
                          : 'border border-border/40 bg-background/50 text-foreground/75 hover:border-primary/50 hover:text-primary hover:bg-card'
                      }`}
                    >
                      <span className={`font-mono text-[9px] ${isCurrent ? 'text-primary' : 'text-muted-foreground'}`}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className={`text-[10.5px] truncate ${deva}`}>
                        {t(wp.name).split(' ')[0]}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
