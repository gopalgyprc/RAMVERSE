'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Compass,
  Layers,
  Sparkles,
  Waves,
  Maximize2,
  RotateCcw,
  Volume2,
  MapPin,
  Info,
  Activity,
  ArrowRight,
  ShieldCheck,
  Eye,
} from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'
import { ForestParticles } from '@/components/journey/forest-particles'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

type MapLayer = 'satellite' | 'bathymetry' | 'geology'

interface Waypoint {
  id: string
  num: string
  name: LangText
  epithet: LangText
  depth: string
  distance: string
  xPercent: number // 0 to 100 from Dhanushkodi to Talaimannar
  yPercent: number
  description: LangText
  scientificFact: LangText
  tag: LangText
}

const RAM_SETU_WAYPOINTS: Waypoint[] = [
  {
    id: 'dhanushkodi',
    num: '01',
    name: T('धनुषकोटि एवं अरिचल मुनाई', 'Dhanushkodi & Arichal Munai', 'धनुष्कोटिः अरिचल्-मुनाई च'),
    epithet: T('भारत का अंतिम छोर एवं सेतु का आरंभ', 'Indian Shoreline & Setu Origin Point', 'सेतुप्रारम्भस्थलम्'),
    depth: '+1.5m to 0m (Coastal Land)',
    distance: '0.0 km',
    xPercent: 12,
    yPercent: 48,
    description: T(
      'पम्बन द्वीप के दक्षिण-पूर्वी सिरे पर स्थित अरिचल मुनाई, जहाँ श्री राम ने अपने धनुष की नोक से समुद्र-तट पर सेतु निर्माण का संकल्प किया था।',
      'The southeastern tip of Pamban Island where Shri Ram touched his sacred bow to the sea, initiating the 100-yojana floating stone bridge.',
      'यत्र श्रीरामेण धनुषः कोट्या सेतुसङ्कल्पः कृतः।',
    ),
    scientificFact: T(
      'इसरो उपग्रह चित्रों में स्पष्ट दिखाई देने वाली प्राकृतिक बालूका भित्ति जो समुद्र के भीतर सीधी श्रीलंका की ओर अग्रसर होती है।',
      'ISRO satellite imagery reveals continuous raised underwater sandspits extending directly toward Sri Lanka.',
      'उपग्रहचित्रेषु प्रत्यक्षं दृश्यमाना बालुकाभित्तिः।',
    ),
    tag: T('आरंभिक बिंदु', 'Origin Point', 'प्रारम्भः'),
  },
  {
    id: 'pamban-channel',
    num: '02',
    name: T('पम्बन कोरल रीफ एवं पश्चिमी सोपान', 'Pamban Coral Reef & Western Shoals', 'पम्बनप्रवालभित्तिः'),
    epithet: T('उथले प्रस्तर टीले एवं समुद्री धाराएं', 'Shallow Coral Formations & Tidal Current', 'उथलाप्रस्तरखण्डाः'),
    depth: '-1.8m (Submerged Depth)',
    distance: '11.5 km',
    xPercent: 32,
    yPercent: 52,
    description: T(
      'उथले समुद्री जल में स्थित विशाल प्रवाल शैलखंड और चूना-पत्थर की शृंखला जो मन्नार की खाड़ी और पाक जलडमरूमध्य को विभाजित करती है।',
      'Massive coral boulders and limestone terraces that naturally dampen open-ocean wave energy between Gulf of Mannar and Palk Bay.',
      'प्रवालशिलाभिः आवृता मन्नारखातस्य जलधारा।',
    ),
    scientificFact: T(
      'समुद्री सर्वेक्षण में 1.5 से 2.5 मीटर की गहराई पर कठोर कैल्केरेनाइट चट्टानों की सतत शृंखला दर्ज की गई है।',
      'Bathymetric sonar surveys record continuous calcarenite bedrock at depths of only 1.5 to 2.5 meters.',
      '२ मीटर गभीरे जले सुदृढाः शिलास्तराः।',
    ),
    tag: T('प्रवाल भित्ति', 'Coral Shoals', 'प्रवालभित्तिः'),
  },
  {
    id: 'central-ridge',
    num: '03',
    name: T('मध्यवर्ती प्रस्तर सेतु शृंखला', 'Central Limestone Boulder Ridge', 'मध्यवर्ती प्रस्तरसेतुशृङ्खला'),
    epithet: T('३०+ जलमग्न शिलाखंड एवं भूगर्भीय साक्ष्य', '30+ Submerged Boulder Formations', 'जलमग्नशिलास्तराः'),
    depth: '-1.2m to -3.0m',
    distance: '24.0 km',
    xPercent: 50,
    yPercent: 49,
    description: T(
      'सेतु का मध्यवर्ती हिस्सा जहाँ नल और नील के दिशा-निर्देश में वानर सेना द्वारा स्थापित 30 से अधिक विशाल शिला टीले जलमग्न स्थिति में हैं।',
      'The core span of the causeway engineered by architects Nala and Nila, featuring over 30 continuous submerged boulder shoals.',
      'नलनीलनिर्मितः मध्यभागः यत्र त्रिंशदधिकाः शिलाखण्डाः सन्ति।',
    ),
    scientificFact: T(
      'भूगर्भीय वेध (Borehole Core Sampling) में सिद्ध हुआ है कि ऊपरी चूना-पत्थर के ब्लॉक नीचे की समुद्री रेत से भिन्न और लगभग 7,000+ वर्ष प्राचीन हैं।',
      'Marine core-drilling proves upper limestone boulders rest atop loose marine sand, indicating anthropogenic placement ~7,000+ BCE.',
      'शिलाखण्डाः बालुकोपरि स्थापिताः इति भूगर्भपरीक्षणेन सिद्धम्।',
    ),
    tag: T('भूगर्भीय कोर नमूना', 'Geological Core Site', 'शिलापरीक्षणम्'),
  },
  {
    id: 'floating-stones',
    num: '04',
    name: T('प्लवनशील प्रस्तर क्षेत्र (फ्लोटिंग स्टोन)', 'Porous Calcarenite "Floating Stone" Zone', 'प्लवनशीलप्रस्तरक्षेत्रम्'),
    epithet: T('छिद्रयुक्त प्यूमिस एवं चूना-पत्थर संरचना', 'Vesicular Pumice & Low-Density Rocks', 'जलप्लवशिलाः'),
    depth: '-2.2m',
    distance: '36.5 km',
    xPercent: 68,
    yPercent: 46,
    description: T(
      'रामेश्वरम तट और सेतु मार्ग पर प्राप्त होने वाले वे अद्वितीय पत्थर जो घनत्व कम होने और आंतरिक वायु-कोटरों के कारण जल में तैरते हैं।',
      'Unique low-density calcarenite rocks with trapped air vesicles that float on ocean waters, worshipped as Shri Ram’s floating stones.',
      'वायुकोटरयुक्ताः शिलाः याः जले प्लवन्ते।',
    ),
    scientificFact: T(
      'खनिज परीक्षण में यह सिलिका व कैल्शियम कार्बोनेट युक्त पोरस स्टोन प्रमाणित है जिसका आपेक्षिक घनत्व जल (1.0 g/cm³) से कम होता है।',
      'X-ray diffraction confirms highly vesicular porous structure with specific gravity below 0.95 g/cm³ when dry.',
      'जलस्य घनत्वात् न्यूनाः एताः शिलाः।',
    ),
    tag: T('विशिष्ट घनत्व साक्ष्य', 'Porous Rock Physics', 'प्लवमानशिला'),
  },
  {
    id: 'talaimannar',
    num: '05',
    name: T('तलैमन्नार तट एवं मन्नार द्वीप (श्रीलंका)', 'Talaimannar Coastline & Mannar Island', 'तलैमन्नारतटः (श्रीलङ्का)'),
    epithet: T('श्रीलंका का पश्चिमी छोर एवं सेना अवतरण', 'Sri Lankan Beachhead & Bridgehead', 'सेतुसमाप्तिस्थलम्'),
    depth: '0m to +2.0m (Coastal Coast)',
    distance: '48.0 km',
    xPercent: 88,
    yPercent: 44,
    description: T(
      'श्रीलंका के मन्नार द्वीप का उत्तरी सिरा जहाँ श्री राम की वानर सेना ने रामसेतु पार कर लंका की भूमि पर विजय-अभियान हेतु प्रथम चरण रखा।',
      'The northern sandspit of Mannar Island in Sri Lanka where the allied army completed the crossing and established the campaign beachhead.',
      'श्रीलङ्कायाः मन्नारद्वीपे श्रीरामसेनया पदस्थापनं कृतम्।',
    ),
    scientificFact: T(
      'समुद्र तटीय जीआईएस मैपिंग में भारत के धनुषकोटि और श्रीलंका के मन्नार के मध्य बिल्कुल सीधी 48 किमी की रेखा प्रमाणित है।',
      'GIS bathymetry maps an unbroken 48-km straight geodesic line linking Dhanushkodi to Talaimannar.',
      'अष्टचत्वारिंशत्-किलोमीटर-दीर्घा रेखा सिद्धा।',
    ),
    tag: T('गंतव्य सिरा', 'Sri Lanka Terminus', 'गन्तव्यस्थलम्'),
  },
]

export function RamSetu3DMapSection() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  const [activeLayer, setActiveLayer] = useState<MapLayer>('satellite')
  const [selectedWaypoint, setSelectedWaypoint] = useState<Waypoint>(RAM_SETU_WAYPOINTS[2])
  const [rotationY, setRotationY] = useState(-18)
  const [tiltX, setTiltX] = useState(42)
  const [zoom, setZoom] = useState(1.05)
  const [isAutoRotate, setIsAutoRotate] = useState(false)
  const [isHoveringCrossSection, setIsHoveringCrossSection] = useState<number | null>(null)

  const isDraggingRef = useRef(false)
  const lastMousePos = useRef<{ x: number; y: number }>({ x: 0, y: 0 })

  // Synthetic Sonar Chime Audio for Waypoint Ping
  const playSonarPing = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new AudioCtx()
      if (ctx.state === 'suspended') ctx.resume()

      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(880, now) // High clear A5 sonar ping
      osc.frequency.exponentialRampToValueAtTime(1760, now + 0.15)
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.8)

      gain.gain.setValueAtTime(0.01, now)
      gain.gain.linearRampToValueAtTime(0.18, now + 0.04)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + 1.2)

      setTimeout(() => {
        try {
          ctx.close()
        } catch {}
      }, 1300)
    } catch {
      // Audio fallback
    }
  }, [])

  // Handle waypoint click
  const handleSelectWaypoint = (wp: Waypoint) => {
    setSelectedWaypoint(wp)
    playSonarPing()
  }

  // Mouse drag orbit controls
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true
    lastMousePos.current = { x: e.clientX, y: e.clientY }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return
    const dx = e.clientX - lastMousePos.current.x
    const dy = e.clientY - lastMousePos.current.y
    lastMousePos.current = { x: e.clientX, y: e.clientY }

    setRotationY((prev) => Math.max(-65, Math.min(65, prev + dx * 0.4)))
    setTiltX((prev) => Math.max(15, Math.min(68, prev - dy * 0.3)))
  }

  const handleMouseUp = () => {
    isDraggingRef.current = false
  }

  // Reset 3D Camera view
  const resetView = () => {
    setRotationY(-18)
    setTiltX(42)
    setZoom(1.05)
    setIsAutoRotate(false)
  }

  // Auto-rotation effect
  useEffect(() => {
    if (!isAutoRotate) return
    const interval = setInterval(() => {
      setRotationY((prev) => (prev >= 40 ? -40 : prev + 0.35))
    }, 40)
    return () => clearInterval(interval)
  }, [isAutoRotate])

  return (
    <section
      id="ram-setu-3d"
      className="relative overflow-hidden border-t border-primary/30 bg-gradient-to-b from-background via-card/50 to-background py-20 lg:py-28"
    >
      {/* Background Ambience & Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <ForestParticles atmosphere="night" intensity={22} />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 size-[650px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* SECTION HEADER */}
        <div className="text-center max-w-5xl mx-auto mb-10 sm:mb-12 lg:mb-16 flex flex-col items-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-1.5 text-xs text-primary backdrop-blur-md shadow-[0_0_20px_rgba(234,179,8,0.25)] mb-3">
              <Sparkles className="size-3.5 text-primary animate-pulse" />
              <span className={`font-semibold uppercase tracking-widest ${deva}`}>
                {lang === 'en'
                  ? '3D Satellite & Bathymetric Elevation'
                  : lang === 'sa'
                  ? 'त्रिमितीय-रामसेतु-मानचित्रम्'
                  : '3D उपग्रह एवं जलमग्न स्थलाकृति'}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="w-full flex justify-center">
            <h2 className={`w-full max-w-5xl whitespace-nowrap overflow-hidden text-ellipsis sm:overflow-visible text-[clamp(18px,3.2vw,48px)] font-black ${lang === 'en' ? 'tracking-tight' : 'tracking-normal'} text-foreground ${titleFont}`}>
              <span className="inline-block pt-3 pb-2 sm:pt-4 sm:pb-3 px-2 leading-[1.25] text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-amber-600 filter drop-shadow-[0_4px_24px_rgba(234,179,8,0.35)]">
                {lang === 'en'
                  ? 'Interactive 3D Ram Setu Elevation Corridor'
                  : lang === 'sa'
                  ? 'श्रीरामसेतोः त्रिआयामिकं भूगर्भीयदर्शनम्'
                  : 'रामसेतु का 3D उपग्रह व भूगर्भीय स्थलाकृति गलियारा'}
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.2} className="w-full flex justify-center">
            <p className={`mt-3 sm:mt-4 max-w-3xl px-2 text-xs sm:text-sm md:text-base text-foreground/85 leading-relaxed ${deva}`}>
              {lang === 'en'
                ? 'Explore the 48-kilometer submerged limestone causeway across the Palk Strait — with real-time 3D terrain tilt, bathymetric depths, and geological core samples.'
                : 'धनुषकोटि से लेकर श्रीलंका के तलैमन्नार तक 48 किमी विस्तृत जलमग्न रामसेतु का 3D त्रि-आयामी अवलोकन — भूगर्भीय वेध परीक्षण, जलमग्न गहराई एवं उपग्रह साक्ष्य।'}
            </p>
          </Reveal>
        </div>

        {/* 3D VISUALIZATION WORKBENCH (GRID 12 COLS) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT: 3D INTERACTIVE TERRAIN CANVAS STAGE (7 COLS) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* 3D Stage Container */}
            <div
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              className="group relative aspect-[16/11] sm:aspect-[16/10] w-full cursor-grab active:cursor-grabbing select-none overflow-hidden rounded-3xl border border-primary/40 bg-[#060b14] shadow-[0_0_50px_rgba(0,0,0,0.8)] backdrop-blur-xl"
              style={{ perspective: 1400 }}
            >
              {/* TOP TOOLBAR: LAYER SWITCHER & CONTROLS */}
              <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between gap-2 pointer-events-auto">
                {/* 3 Layer Switchers */}
                <div className="inline-flex items-center rounded-2xl border border-border/80 bg-background/85 p-1 backdrop-blur-md shadow-lg">
                  {[
                    { key: 'satellite' as MapLayer, label: 'Satellite DEM', icon: Layers },
                    { key: 'bathymetry' as MapLayer, label: 'Bathymetry (Depth)', icon: Waves },
                    { key: 'geology' as MapLayer, label: 'Core Sampling', icon: Activity },
                  ].map((layer) => {
                    const Icon = layer.icon
                    const isSelected = activeLayer === layer.key
                    return (
                      <button
                        key={layer.key}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setActiveLayer(layer.key)
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-1.5 text-[11px] font-semibold transition-all ${
                          isSelected
                            ? 'bg-primary text-primary-foreground shadow-[0_0_12px_rgba(234,179,8,0.4)] scale-[1.02]'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <Icon className="size-3.5" />
                        <span className="hidden sm:inline">{layer.label}</span>
                      </button>
                    )
                  })}
                </div>

                {/* Camera Action Buttons */}
                <div className="flex items-center gap-1.5 rounded-2xl border border-border/80 bg-background/85 p-1 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setIsAutoRotate(!isAutoRotate)
                    }}
                    title="Toggle Auto Orbit"
                    className={`flex size-8 items-center justify-center rounded-xl transition-all ${
                      isAutoRotate ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Compass className={`size-4 ${isAutoRotate ? 'animate-spin' : ''}`} />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      resetView()
                    }}
                    title="Reset 3D View"
                    className="flex size-8 items-center justify-center rounded-xl text-muted-foreground transition-all hover:bg-primary/20 hover:text-primary"
                  >
                    <RotateCcw className="size-3.5" />
                  </button>
                </div>
              </div>

              {/* 3D ROTATABLE TERRAIN MATRIX */}
              <motion.div
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `rotateX(${tiltX}deg) rotateY(${rotationY}deg) scale(${zoom})`,
                  transition: isDraggingRef.current ? 'none' : 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
                }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                {/* 3D BASE GEOGRAPHIC GRID PLATFORM */}
                <div
                  className={`relative w-[88%] h-[74%] rounded-3xl border transition-all duration-700 ${
                    activeLayer === 'satellite'
                      ? 'border-amber-500/30 bg-gradient-to-tr from-[#0b1a2e] via-[#091522] to-[#040810]'
                      : activeLayer === 'bathymetry'
                      ? 'border-cyan-500/40 bg-gradient-to-tr from-[#031d38] via-[#021429] to-[#010b17]'
                      : 'border-emerald-500/40 bg-gradient-to-tr from-[#162013] via-[#0d1610] to-[#050b07]'
                  }`}
                  style={{
                    boxShadow:
                      activeLayer === 'bathymetry'
                        ? '0 0 60px rgba(6, 182, 212, 0.15)'
                        : '0 0 60px rgba(234, 179, 8, 0.15)',
                  }}
                >
                  {/* Grid Lines Pattern */}
                  <div
                    className="absolute inset-0 opacity-20 rounded-3xl bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"
                  />

                  {/* LEFT COASTLINE: INDIA / DHANUSHKODI */}
                  <div className="absolute left-0 top-0 bottom-0 w-24 rounded-l-3xl bg-gradient-to-r from-amber-950/60 to-transparent flex flex-col justify-center pl-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300/80 font-bold rotate-[-90deg] origin-left translate-y-6">
                      INDIA (TAMIL NADU)
                    </span>
                  </div>

                  {/* RIGHT COASTLINE: SRI LANKA / MANNAR */}
                  <div className="absolute right-0 top-0 bottom-0 w-24 rounded-r-3xl bg-gradient-to-l from-amber-950/60 to-transparent flex flex-col justify-center items-end pr-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300/80 font-bold rotate-[90deg] origin-right translate-y-6">
                      SRI LANKA (MANNAR)
                    </span>
                  </div>

                  {/* SVG BATHYMETRIC CONTOURS & GOLDEN SETU LASER SHOAL CHAIN */}
                  <svg
                    viewBox="0 0 1000 500"
                    className="absolute inset-0 size-full overflow-visible pointer-events-none"
                  >
                    <defs>
                      <linearGradient id="setuGoldGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.9" />
                        <stop offset="50%" stopColor="#fef08a" stopOpacity="1" />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.9" />
                      </linearGradient>

                      <linearGradient id="oceanDepthGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#0284c7" stopOpacity="0.25" />
                        <stop offset="50%" stopColor="#0369a1" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#075985" stopOpacity="0.25" />
                      </linearGradient>

                      {/* Filter for glowing laser trail */}
                      <filter id="laserGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="6" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>

                    {/* Ocean Depth Bands (Bathymetric Elevation Contours) */}
                    <path
                      d="M 120,240 C 260,200 400,280 500,245 C 620,210 760,270 880,220 L 880,320 C 760,370 620,310 500,345 C 400,380 260,300 120,340 Z"
                      fill="url(#oceanDepthGrad)"
                      stroke={activeLayer === 'bathymetry' ? 'rgba(6,182,212,0.4)' : 'rgba(234,179,8,0.2)'}
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />

                    {/* 30+ Submerged Limestone Boulder Shoals (Glowing nodes) */}
                    {[
                      { cx: 160, cy: 248, r: 9 },
                      { cx: 210, cy: 255, r: 8 },
                      { cx: 260, cy: 260, r: 11 },
                      { cx: 310, cy: 262, r: 10 },
                      { cx: 370, cy: 256, r: 12 },
                      { cx: 430, cy: 250, r: 14 },
                      { cx: 490, cy: 247, r: 15 }, // Central ridge
                      { cx: 550, cy: 242, r: 14 },
                      { cx: 610, cy: 238, r: 12 },
                      { cx: 670, cy: 232, r: 11 },
                      { cx: 730, cy: 228, r: 10 },
                      { cx: 790, cy: 224, r: 9 },
                      { cx: 840, cy: 221, r: 8 },
                    ].map((shoal, i) => (
                      <g key={i}>
                        <circle
                          cx={shoal.cx}
                          cy={shoal.cy}
                          r={shoal.r}
                          fill={activeLayer === 'geology' ? '#10b981' : activeLayer === 'bathymetry' ? '#06b6d4' : '#f59e0b'}
                          opacity={0.35}
                        />
                        <circle
                          cx={shoal.cx}
                          cy={shoal.cy}
                          r={shoal.r * 0.55}
                          fill={activeLayer === 'geology' ? '#34d399' : activeLayer === 'bathymetry' ? '#22d3ee' : '#fef08a'}
                          opacity={0.9}
                          filter="url(#laserGlow)"
                        />
                      </g>
                    ))}

                    {/* Main Laser Highway Line Connecting Dhanushkodi to Talaimannar */}
                    <path
                      d="M 120,240 C 260,265 400,250 500,245 C 600,240 760,230 880,220"
                      fill="none"
                      stroke="url(#setuGoldGlow)"
                      strokeWidth="4"
                      filter="url(#laserGlow)"
                      strokeLinecap="round"
                    />

                    {/* Animated Travelling Sonar Light Pulse */}
                    <circle r="6" fill="#ffffff" filter="url(#laserGlow)">
                      <animateMotion
                        path="M 120,240 C 260,265 400,250 500,245 C 600,240 760,230 880,220"
                        dur="4.5s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </svg>

                  {/* CLICKABLE 3D WAYPOINT PINS */}
                  {RAM_SETU_WAYPOINTS.map((wp) => {
                    const isSelected = selectedWaypoint.id === wp.id
                    return (
                      <div
                        key={wp.id}
                        style={{
                          left: `${wp.xPercent}%`,
                          top: `${wp.yPercent}%`,
                          transform: 'translate(-50%, -50%) translateZ(40px)',
                        }}
                        className="absolute pointer-events-auto"
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleSelectWaypoint(wp)
                          }}
                          className="group/pin relative flex flex-col items-center"
                        >
                          {/* Pulsing Sonar Ring */}
                          <span
                            className={`absolute size-9 rounded-full transition-all animate-ping ${
                              isSelected
                                ? 'bg-primary/40'
                                : 'bg-primary/15 group-hover/pin:bg-primary/30'
                            }`}
                          />

                          {/* Pin Center Bead */}
                          <span
                            className={`relative flex size-6 sm:size-7 items-center justify-center rounded-full border shadow-xl transition-all ${
                              isSelected
                                ? 'border-amber-300 bg-primary text-primary-foreground scale-125 shadow-[0_0_20px_rgba(234,179,8,0.9)]'
                                : 'border-primary/60 bg-background/90 text-primary hover:scale-110 hover:border-primary'
                            }`}
                          >
                            <span className="text-[10px] font-bold font-mono">{wp.num}</span>
                          </span>

                          {/* Floating Waypoint Label Pill */}
                          <span
                            className={`mt-1.5 whitespace-nowrap rounded-md px-2 py-0.5 text-[9px] sm:text-[10px] font-bold shadow-md transition-all ${
                              isSelected
                                ? 'bg-primary text-primary-foreground shadow-[0_0_12px_rgba(234,179,8,0.6)]'
                                : 'bg-background/80 text-foreground/90 border border-border/60 group-hover/pin:bg-background'
                            } ${deva}`}
                          >
                            {t(wp.name).split(' ')[0]}
                          </span>
                        </button>
                      </div>
                    )
                  })}
                </div>
              </motion.div>

              {/* BOTTOM HINT PILL */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/75 px-3 py-1 text-[10px] text-muted-foreground backdrop-blur-md">
                  <Maximize2 className="size-3 text-primary animate-pulse" />
                  <span>{lang === 'en' ? 'Click & Drag to Orbit in 3D' : '3D घुमाने के लिए ड्रैग करें'}</span>
                </span>
              </div>
            </div>

            {/* DYNAMIC 2D ELEVATION / DEPTH CROSS-SECTION CHART */}
            <div className="rounded-3xl border border-border/50 bg-card/75 p-4 sm:p-5 backdrop-blur-md shadow-xl">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Activity className="size-4 text-primary" />
                  <span className={`text-xs font-bold text-foreground ${deva}`}>
                    {lang === 'en'
                      ? '48 km Cross-Sectional Depth Profile (Dhanushkodi ➔ Talaimannar)'
                      : '48 किमी गहराई परिच्छेद प्रोफ़ाइल (धनुषकोटि ➔ तलैमन्नार)'}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                  Ridge: ~ -1.5m Depth
                </span>
              </div>

              {/* SVG Interactive Profile Graph */}
              <div className="relative h-20 w-full overflow-hidden rounded-xl bg-black/40 p-1 border border-border/40">
                <svg viewBox="0 0 480 80" className="size-full">
                  {/* Sea Level Line (0m) */}
                  <line x1="0" y1="20" x2="480" y2="20" stroke="rgba(255,255,255,0.25)" strokeDasharray="3 3" />
                  <text x="8" y="15" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace">
                    0m (Sea Level)
                  </text>

                  {/* Deep Seabed Floor (-12m) */}
                  <line x1="0" y1="70" x2="480" y2="70" stroke="rgba(6,182,212,0.15)" />
                  <text x="8" y="66" fill="rgba(6,182,212,0.4)" fontSize="8" fontFamily="monospace">
                    -12m (Seabed Floor)
                  </text>

                  {/* Elevated Limestone Ridge Profile Line */}
                  <path
                    d="M 0,20 L 40,22 Q 120,42 160,34 T 240,30 T 320,32 T 400,26 L 440,22 L 480,20 L 480,80 L 0,80 Z"
                    fill="rgba(234,179,8,0.15)"
                  />
                  <path
                    d="M 0,20 L 40,22 Q 120,42 160,34 T 240,30 T 320,32 T 400,26 L 440,22 L 480,20"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  {/* Waypoint Markers on Graph */}
                  {RAM_SETU_WAYPOINTS.map((wp) => {
                    const gx = (wp.xPercent / 100) * 480
                    const isCurrent = selectedWaypoint.id === wp.id
                    return (
                      <g key={wp.id} className="cursor-pointer" onClick={() => handleSelectWaypoint(wp)}>
                        <line x1={gx} y1="18" x2={gx} y2="75" stroke={isCurrent ? '#fef08a' : 'rgba(255,255,255,0.15)'} strokeWidth={isCurrent ? '2' : '1'} />
                        <circle cx={gx} cy="28" r={isCurrent ? '5' : '3'} fill={isCurrent ? '#f59e0b' : 'rgba(234,179,8,0.7)'} />
                      </g>
                    )
                  })}
                </svg>
              </div>

              <div className="flex items-center justify-between text-[10px] text-muted-foreground mt-1.5 font-mono">
                <span>0 km (Dhanushkodi)</span>
                <span>24 km (Central Limestone Ridge)</span>
                <span>48 km (Talaimannar)</span>
              </div>
            </div>
          </div>

          {/* RIGHT: SELECTED WAYPOINT SCIENTIFIC SPOTLIGHT CARD (5 COLS) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedWaypoint.id}
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl border border-primary/40 bg-card/90 p-6 sm:p-7 shadow-2xl backdrop-blur-xl relative overflow-hidden"
              >
                {/* Glow corner */}
                <div className="absolute top-0 right-0 size-32 bg-primary/15 rounded-full blur-2xl pointer-events-none" />

                {/* Top Badge & Distance */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-[11px] font-bold text-primary border border-primary/30">
                    <MapPin className="size-3.5" />
                    <span>Point {selectedWaypoint.num} • {t(selectedWaypoint.tag)}</span>
                  </div>

                  <span className="font-mono text-xs font-bold text-muted-foreground">
                    Dist: {selectedWaypoint.distance}
                  </span>
                </div>

                {/* Waypoint Title */}
                <h3 className={`text-xl sm:text-2xl font-bold text-foreground ${titleFont}`}>
                  {t(selectedWaypoint.name)}
                </h3>
                <p className={`text-xs text-primary font-semibold mt-1 ${deva}`}>
                  {t(selectedWaypoint.epithet)}
                </p>

                {/* Metrics Pill Grid */}
                <div className="grid grid-cols-2 gap-2.5 my-4">
                  <div className="rounded-xl border border-border/60 bg-background/60 p-3">
                    <p className="text-[10px] uppercase font-mono text-muted-foreground">Submerged Depth</p>
                    <p className="text-xs sm:text-sm font-bold text-foreground mt-0.5 font-mono">
                      {selectedWaypoint.depth}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border/60 bg-background/60 p-3">
                    <p className="text-[10px] uppercase font-mono text-muted-foreground">Geological Age</p>
                    <p className="text-xs sm:text-sm font-bold text-primary mt-0.5 font-mono">
                      ~7,000+ BCE Carbon Date
                    </p>
                  </div>
                </div>

                {/* Sacred Ramayana Narrative */}
                <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 mb-3.5">
                  <p className={`text-xs font-bold text-primary uppercase tracking-wider mb-1 flex items-center gap-1.5 ${deva}`}>
                    <Sparkles className="size-3.5" />
                    <span>{lang === 'en' ? 'Scriptural & Historical Context' : 'रामायण कालीन पावन संदर्भ'}</span>
                  </p>
                  <p className={`text-xs sm:text-sm text-foreground/90 leading-relaxed ${deva}`}>
                    {t(selectedWaypoint.description)}
                  </p>
                </div>

                {/* Scientific & Archaeological Fact */}
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4">
                  <p className={`text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1.5 ${deva}`}>
                    <ShieldCheck className="size-3.5" />
                    <span>{lang === 'en' ? 'Scientific & Core-Sampling Evidence' : 'वैज्ञानिक एवं पुरातात्विक साक्ष्य'}</span>
                  </p>
                  <p className={`text-xs text-emerald-100/90 leading-relaxed ${deva}`}>
                    {t(selectedWaypoint.scientificFact)}
                  </p>
                </div>

                {/* Waypoint Fast Navigation Bar */}
                <div className="mt-5 pt-4 border-t border-border/50">
                  <p className={`text-[11px] font-semibold text-muted-foreground mb-2 ${deva}`}>
                    {lang === 'en' ? 'Explore All 5 Key Waypoints:' : 'सभी 5 प्रमुख पड़ाव देखें:'}
                  </p>
                  <div className="grid grid-cols-5 gap-1.5">
                    {RAM_SETU_WAYPOINTS.map((wp) => (
                      <button
                        key={wp.id}
                        type="button"
                        onClick={() => handleSelectWaypoint(wp)}
                        className={`rounded-xl py-2 text-center text-xs font-bold transition-all border ${
                          selectedWaypoint.id === wp.id
                            ? 'border-primary bg-primary text-primary-foreground shadow-md scale-105'
                            : 'border-border/60 bg-background/50 text-muted-foreground hover:border-primary/60 hover:text-foreground'
                        }`}
                      >
                        {wp.num}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Summary Statistics Strip */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: T('कुल लंबाई', 'Total Length', 'दीर्घता'), val: '48 km' },
                { label: T('औसत चौड़ाई', 'Avg Width', 'विस्तारः'), val: '3.5 km' },
                { label: T('जलमग्न गहराई', 'Depth Range', 'गभीरता'), val: '1 - 3.5 m' },
              ].map((stat, i) => (
                <div key={i} className="rounded-2xl border border-border/50 bg-card/60 p-3 text-center backdrop-blur-md">
                  <p className="text-base sm:text-lg font-black text-primary font-mono">{stat.val}</p>
                  <p className={`text-[10px] text-muted-foreground font-semibold mt-0.5 ${deva}`}>
                    {t(stat.label)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
