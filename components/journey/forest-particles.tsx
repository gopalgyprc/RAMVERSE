'use client'

import { useEffect, useRef } from 'react'

export type EnvironmentAtmosphere = 'dawn' | 'morning' | 'deep-forest' | 'sunset' | 'night' | 'divine-dawn'

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
  opacityDelta: number
  color: string
  rotation: number
  rotationSpeed: number
  isLeaf?: boolean
}

export function ForestParticles({
  atmosphere = 'morning',
  intensity = 35,
}: {
  atmosphere?: EnvironmentAtmosphere
  intensity?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = canvas.offsetWidth)
    let height = (canvas.height = canvas.offsetHeight)

    const onResize = () => {
      if (!canvas) return
      width = canvas.width = canvas.offsetWidth
      height = canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', onResize)

    // Palette per atmosphere
    const getColors = (atm: EnvironmentAtmosphere): string[] => {
      switch (atm) {
        case 'dawn':
        case 'divine-dawn':
          return ['rgba(245, 200, 110, ', 'rgba(255, 175, 75, ', 'rgba(255, 235, 180, ']
        case 'morning':
        case 'deep-forest':
          return ['rgba(234, 179, 8, ', 'rgba(160, 215, 130, ', 'rgba(255, 240, 190, ']
        case 'sunset':
          return ['rgba(249, 115, 22, ', 'rgba(239, 68, 68, ', 'rgba(251, 191, 36, ']
        case 'night':
          return ['rgba(125, 211, 252, ', 'rgba(168, 85, 247, ', 'rgba(253, 224, 71, ']
        default:
          return ['rgba(234, 179, 8, ', 'rgba(255, 240, 190, ']
      }
    }

    const colors = getColors(atmosphere)
    const count = Math.min(intensity, Math.floor(width / 30))

    const particles: Particle[] = Array.from({ length: count }, () => {
      const colorBase = colors[Math.floor(Math.random() * colors.length)]
      const isLeaf = atmosphere === 'deep-forest' && Math.random() > 0.5
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: isLeaf ? Math.random() * 4 + 3 : Math.random() * 2.5 + 1,
        speedX: (Math.random() - 0.5) * (isLeaf ? 0.6 : 0.35),
        speedY: isLeaf ? Math.random() * 0.5 + 0.3 : -(Math.random() * 0.4 + 0.15),
        opacity: Math.random() * 0.7 + 0.2,
        opacityDelta: (Math.random() * 0.01 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
        color: colorBase,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        isLeaf,
      }
    })

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      particles.forEach((p) => {
        p.x += p.speedX
        p.y += p.speedY
        p.rotation += p.rotationSpeed

        p.opacity += p.opacityDelta
        if (p.opacity > 0.85 || p.opacity < 0.15) {
          p.opacityDelta *= -1
        }

        // Wrap boundaries
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10
        if (p.y < -10) p.y = height + 10
        if (p.y > height + 10) p.y = -10

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)

        if (p.isLeaf) {
          // Draw subtle leaf shape
          ctx.beginPath()
          ctx.ellipse(0, 0, p.size * 1.6, p.size * 0.8, 0, 0, Math.PI * 2)
          ctx.fillStyle = `${p.color}${p.opacity.toFixed(2)})`
          ctx.fill()
        } else {
          // Glowing stardust / firefly / ember circle
          const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2)
          gradient.addColorStop(0, `${p.color}${p.opacity.toFixed(2)})`)
          gradient.addColorStop(1, `${p.color}0)`)

          ctx.beginPath()
          ctx.arc(0, 0, p.size * 2, 0, Math.PI * 2)
          ctx.fillStyle = gradient
          ctx.fill()
        }

        ctx.restore()
      })

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', onResize)
    }
  }, [atmosphere, intensity])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 size-full mix-blend-screen"
      aria-hidden
    />
  )
}
