'use client'

import { motion } from 'framer-motion'
import { useMemo } from 'react'

/**
 * A stylised, decorative route "constellation" — a winding line through glowing
 * waypoints. This is intentionally abstract and is NOT a geographic map.
 */
export function RouteDiagram({
  stops,
  className,
  seed = 1,
}: {
  stops: number
  className?: string
  seed?: number
}) {
  const width = 220
  const height = 300

  const points = useMemo(() => {
    const n = Math.max(2, stops)
    const marginY = 26
    const usable = height - marginY * 2
    return Array.from({ length: n }, (_, i) => {
      const y = marginY + (usable * i) / (n - 1)
      // deterministic pseudo-random horizontal meander
      const wave = Math.sin((i + seed) * 1.4) * 46 + Math.cos((i + seed) * 0.7) * 22
      const x = width / 2 + wave
      return { x, y }
    })
  }, [stops, seed])

  const path = useMemo(() => {
    if (points.length < 2) return ''
    return points.reduce((acc, p, i) => {
      if (i === 0) return `M ${p.x} ${p.y}`
      const prev = points[i - 1]
      const midY = (prev.y + p.y) / 2
      return `${acc} C ${prev.x} ${midY}, ${p.x} ${midY}, ${p.x} ${p.y}`
    }, '')
  }, [points])

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      role="img"
      aria-label="Stylised route diagram"
      fill="none"
    >
      <motion.path
        d={path}
        stroke="var(--gold)"
        strokeWidth={1.25}
        strokeDasharray="2 5"
        strokeLinecap="round"
        opacity={0.7}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, ease: 'easeInOut' }}
      />
      {points.map((p, i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 + i * (1.8 / points.length), duration: 0.5 }}
        >
          <circle cx={p.x} cy={p.y} r={7} fill="var(--gold)" opacity={0.14} />
          <circle cx={p.x} cy={p.y} r={2.6} fill="var(--gold)" />
        </motion.g>
      ))}
    </svg>
  )
}
