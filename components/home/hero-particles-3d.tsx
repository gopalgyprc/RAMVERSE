'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  z: number
  vx: number
  vy: number
  vz: number
  size: number
  baseAlpha: number
  alpha: number
  pulse: number
  pulseSpeed: number
  hue: number
}

export function HeroParticles3D({
  mouseX = 0,
  mouseY = 0,
}: {
  mouseX?: number
  mouseY?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.scale(dpr, dpr)

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)
    }

    window.addEventListener('resize', handleResize)

    const PARTICLE_COUNT = Math.min(Math.floor((width * height) / 16000), 90)
    const focalLength = 400

    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => {
      const z = Math.random() * 600 - 150
      return {
        x: (Math.random() - 0.5) * width * 1.5,
        y: Math.random() * height - height * 0.2,
        z,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.4 - Math.random() * 0.7, // gently rising like sacred embers
        vz: (Math.random() - 0.5) * 0.2,
        size: 1.2 + Math.random() * 2.8,
        baseAlpha: 0.25 + Math.random() * 0.65,
        alpha: 0,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.015 + Math.random() * 0.025,
        hue: 36 + Math.random() * 14, // rich golden amber range (36-50)
      }
    })

    let targetMouseX = 0
    let targetMouseY = 0
    let currentMouseX = 0
    let currentMouseY = 0

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      // Smooth mouse interpolation
      targetMouseX = mouseX * 40
      targetMouseY = mouseY * 30
      currentMouseX += (targetMouseX - currentMouseX) * 0.06
      currentMouseY += (targetMouseY - currentMouseY) * 0.06

      const cx = width / 2 + currentMouseX
      const cy = height / 2 + currentMouseY

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        // Update physics
        p.pulse += p.pulseSpeed
        p.x += p.vx + Math.sin(p.pulse * 0.7) * 0.35
        p.y += p.vy
        p.z += p.vz

        // Wrap around bounds in 3D
        if (p.y < -height * 0.3) {
          p.y = height * 0.8
          p.x = (Math.random() - 0.5) * width * 1.4
          p.z = Math.random() * 600 - 150
        }
        if (p.x < -width) p.x = width
        if (p.x > width) p.x = -width
        if (p.z < -250) p.z = 450
        if (p.z > 450) p.z = -250

        // 3D Perspective Projection
        const scale = focalLength / (focalLength + p.z)
        const projX = cx + p.x * scale
        const projY = cy + p.y * scale
        const projSize = Math.max(0.6, p.size * scale)

        if (
          projX < -50 ||
          projX > width + 50 ||
          projY < -50 ||
          projY > height + 50 ||
          scale <= 0
        ) {
          continue
        }

        // Breathing Alpha + Depth Fade
        const depthAlpha = Math.max(0.1, Math.min(1, (focalLength + p.z) / focalLength))
        const pulseAlpha = Math.sin(p.pulse) * 0.25 + 0.75
        const finalAlpha = p.baseAlpha * depthAlpha * pulseAlpha

        // Radiant 3D Golden Glow
        const grad = ctx.createRadialGradient(
          projX,
          projY,
          0,
          projX,
          projY,
          projSize * 3.5,
        )
        grad.addColorStop(0, `hsla(${p.hue}, 95%, 72%, ${finalAlpha})`)
        grad.addColorStop(0.35, `hsla(${p.hue}, 88%, 56%, ${finalAlpha * 0.6})`)
        grad.addColorStop(1, `hsla(${p.hue - 8}, 85%, 45%, 0)`)

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(projX, projY, projSize * 3.5, 0, Math.PI * 2)
        ctx.fill()

        // Core bright spark
        ctx.fillStyle = `hsla(${p.hue + 10}, 100%, 94%, ${Math.min(1, finalAlpha * 1.3)})`
        ctx.beginPath()
        ctx.arc(projX, projY, Math.max(0.5, projSize * 0.75), 0, Math.PI * 2)
        ctx.fill()
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [mouseX, mouseY])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10 size-full mix-blend-screen"
      aria-hidden
    />
  )
}
