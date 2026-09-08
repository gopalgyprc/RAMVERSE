'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Download,
  Copy,
  Check,
  Sparkles,
  Smartphone,
  Square,
  Monitor,
  Palette,
  Type,
} from 'lucide-react'
import { useLang, type LangText } from '@/components/language-provider'

export interface ShlokaData {
  shloka: string
  translation?: string
  source?: string
  tag?: string
}

const PRESET_SHLOKAS: ShlokaData[] = [
  {
    shloka: 'रामो विग्रहवान् धर्मः साधुः सत्यपराक्रमः।\nराजा सर्वस्य लोकस्य देवानां मघवानिव॥',
    translation: 'Shri Ram is the living embodiment of Dharma, of truth, and unyielding virtue — cherished by all realms.',
    source: 'वाल्मीकि रामायण, अरण्यकाण्डम् ३७.१३',
    tag: 'धर्मस्वरूपम्',
  },
  {
    shloka: 'अपि स्वर्णमयी लङ्का न मे लक्ष्मण रोचते।\nजननी जन्मभूमिश्च स्वर्गादपि गरीयसी॥',
    translation: 'Even a golden Lanka holds no allure for me, Lakshman. Mother and Motherland are far greater than heaven itself.',
    source: 'वाल्मीकि रामायण, युद्धकाण्डम्',
    tag: 'मातृभूमिप्रेम',
  },
  {
    shloka: 'धर्मो रक्षति रक्षितः।\nतस्माद्धर्मो न हन्तव्यो मा नो धर्मो हतोऽवधीत्॥',
    translation: 'Dharma protects those who protect it. Therefore, Dharma must never be violated.',
    source: 'महाभारतम् / रामायण आलोक',
    tag: 'धर्मरक्षा',
  },
  {
    shloka: 'धृतिः क्षमा दमोऽस्तेयं शौचमिन्द्रियनिग्रहः।\nधीर्विद्या सत्यमक्रोधो दशकं धर्मलक्षणम्॥',
    translation: 'Fortitude, forgiveness, self-restraint, non-covetousness, purity, mastery of senses, discernment, wisdom, truth, and freedom from anger — these are the ten pillars of Dharma.',
    source: 'मनुस्मृति / रामायण नीति',
    tag: 'दशधर्मलक्षणानि',
  },
  {
    shloka: 'सकृदेव प्रपन्नाय तवास्मीति च याचते।\nअभयं सर्वभूतेभ्यो ददाम्येतद् व्रतं मम॥',
    translation: 'To anyone who surrenders to me even once saying "I am yours", I grant fearless refuge to all beings — this is my eternal vow.',
    source: 'वाल्मीकि रामायण, युद्धकाण्डम् १८.३३',
    tag: 'अभयदानम्',
  },
  {
    shloka: 'परहित बस जिन्ह के मन माहीं।\nतिन्ह कहुँ जग दुर्लभ कछु नाहीं॥',
    translation: 'For those whose hearts reside in the service and welfare of others, there is nothing unattainable in this entire universe.',
    source: 'श्रीरामचरितमानस, किष्किन्धाकाण्ड',
    tag: 'परोपकार',
  },
]

type AspectRatio = '9:16' | '1:1' | '16:9'
type ThemePreset = 'midnight-gold' | 'sacred-saffron' | 'palm-leaf' | 'celestial-navy'

interface ShlokaGeneratorModalProps {
  isOpen: boolean
  onClose: () => void
  initialShloka?: ShlokaData
}

export function ShlokaGeneratorModal({
  isOpen,
  onClose,
  initialShloka,
}: ShlokaGeneratorModalProps) {
  const { lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'

  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('9:16')
  const [theme, setTheme] = useState<ThemePreset>('midnight-gold')
  const [shlokaText, setShlokaText] = useState(initialShloka?.shloka || PRESET_SHLOKAS[0].shloka)
  const [translationText, setTranslationText] = useState(initialShloka?.translation || PRESET_SHLOKAS[0].translation || '')
  const [sourceText, setSourceText] = useState(initialShloka?.source || PRESET_SHLOKAS[0].source || '')
  const [showTranslation, setShowTranslation] = useState(true)
  const [showWatermark, setShowWatermark] = useState(true)
  const [fontSizeRatio, setFontSizeRatio] = useState(1)
  const [isCopied, setIsCopied] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // Update text when initialShloka changes
  useEffect(() => {
    if (initialShloka) {
      setShlokaText(initialShloka.shloka)
      setTranslationText(initialShloka.translation || '')
      setSourceText(initialShloka.source || '')
    }
  }, [initialShloka])

  // Canvas dimensions based on aspect ratio
  const getCanvasDimensions = useCallback((): { width: number; height: number } => {
    switch (aspectRatio) {
      case '9:16':
        return { width: 1080, height: 1920 }
      case '1:1':
        return { width: 1080, height: 1080 }
      case '16:9':
        return { width: 1920, height: 1080 }
    }
  }, [aspectRatio])

  // Draw Card onto HTML5 Canvas
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { width, height } = getCanvasDimensions()
    canvas.width = width
    canvas.height = height

    // 1. BACKGROUND GRADIENTS & TEXTURE BASED ON THEME
    if (theme === 'midnight-gold') {
      const grad = ctx.createRadialGradient(width / 2, height / 2, 50, width / 2, height / 2, width * 0.8)
      grad.addColorStop(0, '#1c150c')
      grad.addColorStop(0.5, '#100c07')
      grad.addColorStop(1, '#080604')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      // Sacred Golden Mandala in center
      ctx.save()
      ctx.translate(width / 2, height / 2)
      ctx.strokeStyle = 'rgba(234, 179, 8, 0.07)'
      ctx.lineWidth = 1.5
      for (let r = 80; r <= width * 0.5; r += 60) {
        ctx.beginPath()
        ctx.arc(0, 0, r, 0, Math.PI * 2)
        ctx.stroke()
      }
      ctx.restore()

      // Starry dust particles
      ctx.fillStyle = 'rgba(255, 230, 150, 0.25)'
      for (let i = 0; i < 60; i++) {
        const x = (Math.sin(i * 99) * 0.5 + 0.5) * width
        const y = (Math.cos(i * 33) * 0.5 + 0.5) * height
        const radius = (i % 3 === 0 ? 2 : 1)
        ctx.beginPath()
        ctx.arc(x, y, radius, 0, Math.PI * 2)
        ctx.fill()
      }
    } else if (theme === 'sacred-saffron') {
      const grad = ctx.createRadialGradient(width / 2, height * 0.35, 40, width / 2, height / 2, width * 0.9)
      grad.addColorStop(0, '#4a1e05')
      grad.addColorStop(0.4, '#260e02')
      grad.addColorStop(1, '#0f0501')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      // Surya Sunburst Rays
      ctx.save()
      ctx.translate(width / 2, height * 0.35)
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.08)'
      ctx.lineWidth = 2
      for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 16) {
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(Math.cos(angle) * width, Math.sin(angle) * width)
        ctx.stroke()
      }
      ctx.restore()
    } else if (theme === 'palm-leaf') {
      const grad = ctx.createLinearGradient(0, 0, width, height)
      grad.addColorStop(0, '#2b2115')
      grad.addColorStop(0.5, '#1e160e')
      grad.addColorStop(1, '#150f09')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      // Palm-leaf fibers texture simulation
      ctx.strokeStyle = 'rgba(217, 180, 130, 0.03)'
      ctx.lineWidth = 1
      for (let y = 0; y < height; y += 8) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }
    } else if (theme === 'celestial-navy') {
      const grad = ctx.createRadialGradient(width / 2, height / 2, 40, width / 2, height / 2, width * 0.85)
      grad.addColorStop(0, '#0a1931')
      grad.addColorStop(0.6, '#060d1a')
      grad.addColorStop(1, '#02050a')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      // Constellation grid
      ctx.strokeStyle = 'rgba(120, 180, 255, 0.05)'
      ctx.lineWidth = 1
      for (let x = 60; x < width; x += 120) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      for (let y = 60; y < height; y += 120) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }
    }

    // 2. ORNATE DOUBLE GOLD FRAME & CORNER MOTIFS
    const margin = width * 0.06
    const innerMargin = margin + 12

    // Outer Border
    ctx.strokeStyle = theme === 'celestial-navy' ? 'rgba(140, 195, 255, 0.4)' : 'rgba(234, 179, 8, 0.5)'
    ctx.lineWidth = 2
    ctx.strokeRect(margin, margin, width - margin * 2, height - margin * 2)

    // Inner Border
    ctx.strokeStyle = theme === 'celestial-navy' ? 'rgba(140, 195, 255, 0.2)' : 'rgba(234, 179, 8, 0.25)'
    ctx.lineWidth = 1
    ctx.strokeRect(innerMargin, innerMargin, width - innerMargin * 2, height - innerMargin * 2)

    // Corner Ornaments (✦)
    const drawCorner = (x: number, y: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.fillStyle = theme === 'celestial-navy' ? '#93c5fd' : '#f59e0b'
      ctx.font = 'bold 24px serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('✦', 0, 0)
      ctx.restore()
    }
    drawCorner(margin, margin)
    drawCorner(width - margin, margin)
    drawCorner(margin, height - margin)
    drawCorner(width - margin, height - margin)

    // 3. SACRED OM WATERMARK IN BACKGROUND
    ctx.save()
    ctx.font = `bold ${Math.round(width * 0.28)}px 'Poppins', 'Rozha One', serif`
    ctx.fillStyle = theme === 'celestial-navy' ? 'rgba(147, 197, 253, 0.03)' : 'rgba(234, 179, 8, 0.035)'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('ॐ', width / 2, height / 2 - (aspectRatio === '9:16' ? 60 : 20))
    ctx.restore()

    // 4. TOP BADGE / BANNER
    const topY = height * (aspectRatio === '9:16' ? 0.16 : 0.14)
    ctx.save()
    ctx.font = `bold ${Math.round(width * 0.024)}px 'Poppins', sans-serif`
    ctx.fillStyle = theme === 'celestial-navy' ? '#60a5fa' : '#f59e0b'
    ctx.textAlign = 'center'
    ctx.fillText('॥ श्रीसीतारामचन्द्राभ्यां नमः ॥', width / 2, topY)

    // Divider Line
    ctx.strokeStyle = theme === 'celestial-navy' ? 'rgba(96, 165, 250, 0.3)' : 'rgba(245, 158, 11, 0.3)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(width / 2 - 140, topY + 22)
    ctx.lineTo(width / 2 + 140, topY + 22)
    ctx.stroke()
    ctx.restore()

    // 5. MAIN SHLOKA TEXT
    ctx.save()
    const baseFontSize = (aspectRatio === '9:16' ? width * 0.046 : width * 0.036) * fontSizeRatio
    ctx.font = `bold ${Math.round(baseFontSize)}px 'Poppins', 'Tiro Devanagari Hindi', serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    // Text Gradient
    const textGrad = ctx.createLinearGradient(0, height * 0.3, 0, height * 0.6)
    if (theme === 'celestial-navy') {
      textGrad.addColorStop(0, '#ffffff')
      textGrad.addColorStop(0.5, '#e0f2fe')
      textGrad.addColorStop(1, '#93c5fd')
    } else {
      textGrad.addColorStop(0, '#fffbeb')
      textGrad.addColorStop(0.4, '#fef08a')
      textGrad.addColorStop(1, '#f59e0b')
    }
    ctx.fillStyle = textGrad
    ctx.shadowColor = theme === 'celestial-navy' ? 'rgba(59, 130, 246, 0.6)' : 'rgba(234, 179, 8, 0.6)'
    ctx.shadowBlur = 18

    // Wrap and Draw Shloka lines
    const lines = shlokaText.split('\n')
    const lineHeight = baseFontSize * 1.6
    const startY = height / 2 - (lines.length * lineHeight) / 2 - (showTranslation && translationText ? height * 0.08 : 0)

    lines.forEach((line, idx) => {
      ctx.fillText(line.trim(), width / 2, startY + idx * lineHeight)
    })
    ctx.restore()

    // 6. SOURCE ATTRIBUTION
    let currentY = startY + lines.length * lineHeight + 20
    if (sourceText) {
      ctx.save()
      ctx.font = `italic 600 ${Math.round(width * 0.022)}px 'Poppins', sans-serif`
      ctx.fillStyle = theme === 'celestial-navy' ? 'rgba(147, 197, 253, 0.75)' : 'rgba(253, 230, 138, 0.8)'
      ctx.textAlign = 'center'
      ctx.fillText(`— ${sourceText}`, width / 2, currentY + 15)
      ctx.restore()
      currentY += 45
    }

    // 7. ENGLISH / HINDI TRANSLATION (IF ENABLED)
    if (showTranslation && translationText) {
      ctx.save()
      const transFontSize = Math.round(width * 0.024)
      ctx.font = `500 ${transFontSize}px 'Poppins', sans-serif`
      ctx.fillStyle = 'rgba(243, 244, 246, 0.85)'
      ctx.textAlign = 'center'

      // Wrap translation text
      const maxTransWidth = width * 0.76
      const words = translationText.split(' ')
      let currentLine = ''
      const transLines: string[] = []

      for (let i = 0; i < words.length; i++) {
        const testLine = currentLine + words[i] + ' '
        const metrics = ctx.measureText(testLine)
        if (metrics.width > maxTransWidth && i > 0) {
          transLines.push(currentLine)
          currentLine = words[i] + ' '
        } else {
          currentLine = testLine
        }
      }
      transLines.push(currentLine)

      const transStartY = currentY + 30
      transLines.forEach((tLine, tIdx) => {
        ctx.fillText(tLine.trim(), width / 2, transStartY + tIdx * (transFontSize * 1.5))
      })
      ctx.restore()
    }

    // 8. BOTTOM BRAND WATERMARK & FOOTER
    if (showWatermark) {
      const bottomY = height - margin - (aspectRatio === '9:16' ? 55 : 35)
      ctx.save()
      ctx.font = `bold ${Math.round(width * 0.022)}px 'Poppins', sans-serif`
      ctx.fillStyle = theme === 'celestial-navy' ? '#60a5fa' : '#f59e0b'
      ctx.textAlign = 'center'
      ctx.fillText('RAMVERSE • In the Footsteps of Shri Ram', width / 2, bottomY)

      ctx.font = `normal ${Math.round(width * 0.016)}px 'Poppins', sans-serif`
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)'
      ctx.fillText('ramverse.in • 48 Days Sacred Odyssey', width / 2, bottomY + 22)
      ctx.restore()
    }
  }, [
    aspectRatio,
    theme,
    shlokaText,
    translationText,
    sourceText,
    showTranslation,
    showWatermark,
    fontSizeRatio,
    getCanvasDimensions,
  ])

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        renderCanvas()
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [isOpen, renderCanvas])

  // Download High-Res Image
  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    setIsDownloading(true)
    try {
      const imageUri = canvas.toDataURL('image/png', 1.0)
      const link = document.createElement('a')
      link.download = `ramverse-shloka-${Date.now()}.png`
      link.href = imageUri
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } finally {
      setIsDownloading(false)
    }
  }

  // Copy Image to Clipboard
  const handleCopyImage = async () => {
    const canvas = canvasRef.current
    if (!canvas) return
    try {
      canvas.toBlob(async (blob) => {
        if (!blob) return
        if (navigator.clipboard && navigator.clipboard.write) {
          const item = new ClipboardItem({ 'image/png': blob })
          await navigator.clipboard.write([item])
          setIsCopied(true)
          setTimeout(() => setIsCopied(false), 2500)
        }
      })
    } catch {
      // Fallback
    }
  }

  const selectPreset = (preset: ShlokaData) => {
    setShlokaText(preset.shloka)
    setTranslationText(preset.translation || '')
    setSourceText(preset.source || '')
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="relative my-auto flex max-h-[92vh] w-full max-w-5xl flex-col lg:flex-row overflow-hidden rounded-3xl border border-primary/40 bg-card shadow-2xl"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 z-20 flex size-9 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground transition-all hover:border-primary hover:text-primary"
          >
            <X className="size-4" />
          </button>

          {/* LEFT: LIVE CANVAS PREVIEW */}
          <div className="flex flex-1 items-center justify-center bg-black/70 p-5 sm:p-8 border-b lg:border-b-0 lg:border-r border-border/40 min-h-[380px] lg:min-h-[560px]">
            <div className="relative flex items-center justify-center w-full max-w-[360px] max-h-[500px]">
              <canvas
                ref={canvasRef}
                className="max-h-[460px] max-w-full rounded-2xl border border-primary/40 shadow-[0_0_35px_rgba(0,0,0,0.8)] object-contain transition-all"
              />
            </div>
          </div>

          {/* RIGHT: CUSTOMIZATION TOOLBAR & ACTIONS */}
          <div className="flex flex-1 flex-col justify-between p-5 sm:p-7 overflow-y-auto max-h-[560px]">
            <div>
              {/* Header Title */}
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="size-4 text-primary animate-pulse" />
                <h3 className={`text-lg font-bold text-foreground ${deva}`}>
                  {lang === 'en'
                    ? 'Shloka Wallpaper & Card Studio'
                    : lang === 'sa'
                    ? 'श्लोक-चित्र-निर्माता'
                    : 'श्लोक वॉलपेपर एवं सोशल कार्ड स्टूडियो'}
                </h3>
              </div>
              <p className={`text-xs text-muted-foreground ${deva}`}>
                {lang === 'en'
                  ? 'Generate high-resolution 4K wallpapers and shareable story cards'
                  : 'मोबाइल वॉलपेपर और सोशल मीडिया के लिए उच्च-गुणवत्ता कार्ड बनाएं'}
              </p>

              {/* 1. ASPECT RATIO SELECTOR */}
              <div className="mt-5">
                <label className={`text-xs font-semibold text-primary/90 flex items-center gap-1.5 mb-2 ${deva}`}>
                  <Smartphone className="size-3.5" />
                  <span>{lang === 'en' ? 'Card Size & Orientation' : 'आकार एवं अनुपात'}</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: '9:16' as AspectRatio, label: 'Story / Phone', sub: '9:16', icon: Smartphone },
                    { key: '1:1' as AspectRatio, label: 'Square Post', sub: '1:1', icon: Square },
                    { key: '16:9' as AspectRatio, label: 'Desktop Banner', sub: '16:9', icon: Monitor },
                  ].map((item) => {
                    const Icon = item.icon
                    const isSelected = aspectRatio === item.key
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setAspectRatio(item.key)}
                        className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-xs font-medium transition-all ${
                          isSelected
                            ? 'border-primary bg-primary/20 text-primary shadow-[0_0_12px_rgba(234,179,8,0.3)]'
                            : 'border-border/60 bg-background/50 text-muted-foreground hover:border-primary/50 hover:text-foreground'
                        }`}
                      >
                        <Icon className="size-4 mb-1" />
                        <span className="font-semibold text-[11px]">{item.label}</span>
                        <span className="text-[9px] opacity-70 font-mono">{item.sub}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* 2. THEME PRESETS */}
              <div className="mt-4">
                <label className={`text-xs font-semibold text-primary/90 flex items-center gap-1.5 mb-2 ${deva}`}>
                  <Palette className="size-3.5" />
                  <span>{lang === 'en' ? 'Sacred Aesthetic Theme' : 'दिव्य थीम शैली'}</span>
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    { key: 'midnight-gold' as ThemePreset, label: 'Midnight Gold', bg: 'bg-[#1c150c] border-amber-500' },
                    { key: 'sacred-saffron' as ThemePreset, label: 'Sacred Saffron', bg: 'bg-[#4a1e05] border-orange-500' },
                    { key: 'palm-leaf' as ThemePreset, label: 'Palm-Leaf तालपत्र', bg: 'bg-[#2b2115] border-yellow-600' },
                    { key: 'celestial-navy' as ThemePreset, label: 'Celestial Navy', bg: 'bg-[#0a1931] border-blue-400' },
                  ].map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setTheme(item.key)}
                      className={`flex flex-col items-center justify-center p-2 rounded-xl border text-[11px] font-semibold transition-all ${item.bg} ${
                        theme === item.key
                          ? 'ring-2 ring-primary ring-offset-2 ring-offset-background scale-102 text-white'
                          : 'opacity-70 hover:opacity-100 text-foreground/80'
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. PRESET SHLOKA PICKER */}
              <div className="mt-4">
                <label className={`text-xs font-semibold text-primary/90 flex items-center gap-1.5 mb-2 ${deva}`}>
                  <Type className="size-3.5" />
                  <span>{lang === 'en' ? 'Select Ramayana Shloka' : 'प्रसिद्ध रामायण श्लोक चुनें'}</span>
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_SHLOKAS.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => selectPreset(item)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition-all border ${
                        shlokaText === item.shloka
                          ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                          : 'border-border/60 bg-background/50 text-muted-foreground hover:border-primary/60 hover:text-foreground'
                      } ${deva}`}
                    >
                      {item.tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. TOGGLES & SLIDERS */}
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-muted-foreground hover:text-foreground">
                  <input
                    type="checkbox"
                    checked={showTranslation}
                    onChange={(e) => setShowTranslation(e.target.checked)}
                    className="rounded border-border/80 accent-primary"
                  />
                  <span>{lang === 'en' ? 'Show Translation' : 'अर्थ / अनुवाद दिखाएं'}</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-muted-foreground hover:text-foreground">
                  <input
                    type="checkbox"
                    checked={showWatermark}
                    onChange={(e) => setShowWatermark(e.target.checked)}
                    className="rounded border-border/80 accent-primary"
                  />
                  <span>{lang === 'en' ? 'RAMVERSE Watermark' : 'रामवर्स वॉटरमार्क'}</span>
                </label>

                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground text-[11px]">{lang === 'en' ? 'Font Size:' : 'आकार:'}</span>
                  <input
                    type="range"
                    min="0.8"
                    max="1.3"
                    step="0.05"
                    value={fontSizeRatio}
                    onChange={(e) => setFontSizeRatio(parseFloat(e.target.value))}
                    className="w-20 accent-primary"
                  />
                </div>
              </div>
            </div>

            {/* 5. DOWNLOAD & SHARE ACTION BUTTONS */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3 pt-4 border-t border-border/40">
              <button
                type="button"
                onClick={handleDownload}
                disabled={isDownloading}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-xs sm:text-sm font-bold text-primary-foreground shadow-[0_0_20px_rgba(234,179,8,0.4)] transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(234,179,8,0.6)] active:scale-98 ${deva}`}
              >
                <Download className="size-4" />
                <span>
                  {isDownloading
                    ? lang === 'en'
                      ? 'Generating...'
                      : 'डाउनलोड हो रहा है...'
                    : lang === 'en'
                    ? 'Download HD Wallpaper (PNG)'
                    : 'एचडी वॉलपेपर डाउनलोड करें (PNG)'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleCopyImage}
                className="flex items-center justify-center gap-2 rounded-xl border border-primary/50 bg-background/80 px-4 py-3 text-xs font-semibold text-foreground transition-all hover:border-primary hover:bg-primary/10 active:scale-98"
              >
                {isCopied ? (
                  <>
                    <Check className="size-4 text-emerald-400" />
                    <span className="text-emerald-400">{lang === 'en' ? 'Copied!' : 'कॉपी हुआ!'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-4 text-primary" />
                    <span>{lang === 'en' ? 'Copy Image' : 'इमेज कॉपी करें'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
