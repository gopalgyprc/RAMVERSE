import Image from 'next/image'
import { useEffect, useMemo, useRef } from 'react'
import { useLang } from '@/components/language-provider'
import type { AdministrativeData } from '@/lib/administrative-boundaries'
import { MAP_STOPS, MAP_CREDIT, MOVE_MS, locationLabel } from '@/lib/sacred-map-data'
import type { Player } from '@/lib/sacred-map-player'
import { revealLeg, windingLeg } from './winding-trail'

// NASA Blue Marble, Web Mercator zoom 5, columns 21–24 and rows 12–15.
const tiles = Array.from({ length: 16 }, (_, i) => `${12 + Math.floor(i / 4)}-${21 + i % 4}`)
function project([longitude, latitude]: number[]) {
  const x = 32 * (longitude + 180) / 360
  const y = 16 * (1 - Math.asinh(Math.tan(latitude * Math.PI / 180)) / Math.PI)
  return { x: (x - 21) * 25, y: (y - 12) * 25 }
}
const points = MAP_STOPS.map(stop => project(stop.center))
// Separate nearby stops at regional scale and use the same centers for the trail.
const offsets = [[0, -22], [-12, -15], [19, 0], [-10, 18]]
const position = (value: number, offset: number) => `calc(${value}% + ${offset}px)`

function FlatBoundaries({ data, zoom, lastMarker }: { data: AdministrativeData; zoom: number; lastMarker: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const path = useMemo(() => {
    const path = new Path2D()
    for (const feature of data.lines.features) {
      for (const line of feature.geometry.coordinates) {
        line.forEach((coordinate, index) => {
          const { x, y } = project(coordinate)
          if (index === 0) path.moveTo(x, y)
          else path.lineTo(x, y)
        })
      }
    }
    return path
  }, [data])
  const labels = useMemo(() => data.labels.features.map(feature => ({
    ...feature.properties,
    ...project(feature.geometry.coordinates),
  })).sort((a, b) => a.minZoom - b.minZoom), [data])

  useEffect(() => {
    const layer = canvas.current
    const context = layer?.getContext('2d')
    if (!layer || !context) return

    const draw = () => {
      const size = layer.clientWidth
      if (size === 0) return
      // Keep strokes and type at screen size when the presentation zooms the world.
      const scale = Math.min(window.devicePixelRatio * zoom, 3072 / size)
      layer.width = layer.height = Math.round(size * scale)
      context.setTransform(scale * size / 100, 0, 0, scale * size / 100, 0, 0)
      context.lineWidth = (0.75 + (zoom - 1) * 0.2) * 100 / (size * zoom)
      context.lineJoin = context.lineCap = 'round'
      context.strokeStyle = 'rgba(234,216,175,.58)'
      context.stroke(path)

      context.setTransform(scale, 0, 0, scale, 0, 0)
      context.font = `${(11 + zoom - 1) / zoom}px sans-serif`
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.lineWidth = 2.5 / zoom
      context.strokeStyle = '#151711'
      context.fillStyle = '#f1e3c5'
      const occupied = points.slice(0, lastMarker + 1).map(({ x, y }, i) => {
        const [dx, dy] = offsets[i] ?? [0, 0]
        return { x: x * size / 100 + dx, y: y * size / 100 + dy, w: 19 / zoom, h: 19 / zoom }
      })
      const labelZoom = Math.max(4, Math.log2(size / 64)) + (zoom - 1) * 1.5
      for (const label of labels) {
        if (label.minZoom > labelZoom) continue
        const x = label.x * size / 100
        const y = label.y * size / 100
        if (x < 0 || x > size || y < 0 || y > size) continue
        const w = context.measureText(label.name).width / 2 + 4 / zoom
        const h = 9 / zoom
        if (occupied.some(box => Math.abs(x - box.x) < w + box.w && Math.abs(y - box.y) < h + box.h)) continue
        occupied.push({ x, y, w, h })
        context.strokeText(label.name, x, y)
        context.fillText(label.name, x, y)
      }
    }
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(layer)
    return () => observer.disconnect()
  }, [path, labels, zoom, lastMarker])
  return <canvas ref={canvas} className="sacred-map-flatTrail" aria-hidden />
}

function FlatTrail({ player }: { player: Player }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const layer = canvas.current
    const context = layer?.getContext('2d')
    if (!layer || !context) return
    const animate = player.phase === 'travel' && player.from === player.index - 1 &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    let frame = 0
    const draw = () => {
      cancelAnimationFrame(frame)
      const size = layer.clientWidth
      layer.width = layer.height = size
      const centers = points.slice(0, player.index + 1).map(({ x, y }, i): [number, number] => {
        const [dx, dy] = offsets[i] ?? [0, 0]
        return [size * x / 100 + dx, size * y / 100 + dy]
      })
      const legs = centers.slice(1).map((end, i) => windingLeg(centers[i], end, i + 1))
      context.lineWidth = 4
      context.lineJoin = context.lineCap = 'round'
      context.strokeStyle = '#ffd34d'
      context.shadowColor = '#f59e0b'
      context.shadowBlur = 8
      const paint = (now: number) => {
        const progress = animate ? Math.min(1, Math.max(0, (now - start) / MOVE_MS)) : 1
        context.clearRect(0, 0, size, size)
        context.beginPath()
        context.moveTo(...centers[0])
        legs.forEach((leg, i) => {
          const visible = i === legs.length - 1 ? revealLeg(leg, progress) : leg
          visible.forEach(point => context.lineTo(...point))
        })
        context.stroke()
        if (progress < 1) frame = requestAnimationFrame(paint)
      }
      paint(performance.now())
    }
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(layer)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [player.index, player.from, player.phase, player.run])
  return <canvas className="sacred-map-flatTrail" ref={canvas} aria-hidden />
}

export function FlatMap({ player, select, boundaries, zoom = 1 }: {
  player: Player
  select: (index: number) => void
  boundaries?: AdministrativeData
  zoom?: number
}) {
  const { t } = useLang()
  const center = points[player.index]
  const [centerX, centerY] = offsets[player.index] ?? [0, 0]
  const count = player.index + 1
  return (
    <>
      <div className="sacred-map-flatMap" style={{
        top: '50%',
        transform: `translate(${position(-center.x, -centerX)}, ${position(-center.y, -centerY)})`,
        transitionDuration: `${MOVE_MS}ms`,
      }}>
        {tiles.map(tile => (
          <Image key={tile} src={`/images/map/blue-marble/${tile}.jpeg`} alt="" width={256} height={256} unoptimized loading="eager" />
        ))}
        {boundaries && <FlatBoundaries data={boundaries} zoom={zoom}
          lastMarker={player.phase === 'travel' ? player.index - 1 : player.index} />}
        <FlatTrail player={player} />
        {points.slice(0, count).map((point, i) => {
          const stop = MAP_STOPS[i]
          const moving = player.phase === 'travel' && i === player.index
          const [dx, dy] = offsets[i] ?? [0, 0]
          return (
            <div key={stop.slug} className="sacred-map-flatPoint" style={{ left: position(point.x, dx), top: position(point.y, dy) }}>
              {!moving && <button type="button" className={i === player.index ? 'sacred-map-marker sacred-map-activeMarker' : 'sacred-map-marker'}
                aria-label={t(stop.name) + ' — ' + t(locationLabel(stop))}
                aria-current={i === player.index ? 'step' : undefined} onClick={() => select(i)}>{String(i + 1).padStart(2, '0')}</button>}
            </div>
          )
        })}
      </div>
      <a className="sacred-map-credit" href={MAP_CREDIT} target="_blank" rel="noopener noreferrer">NASA EOSDIS GIBS / Blue Marble</a>
    </>
  )
}
