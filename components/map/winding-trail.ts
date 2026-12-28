import { MAP_STOPS } from '@/lib/sacred-map-data'

type Point = [number, number]

// Use the same bends at every zoom and in both renderers. The offsets taper
// at the ends so the illustrative path always meets the exact marker centers.
export function windingLeg(start: Point, end: Point, index: number): Point[] {
  const [lng, lat] = MAP_STOPS[index].center
  const [prevLng, prevLat] = MAP_STOPS[index - 1].center
  const distance = Math.hypot(lng - prevLng, lat - prevLat)
  const turns = Math.min(5, 1 + distance / 2)
  const samples = Math.ceil(turns * 32)
  const dx = end[0] - start[0]
  const dy = end[1] - start[1]
  const points: Point[] = [start]
  for (let i = 1; i < samples; i++) {
    const t = i / samples
    const phase = 2 * Math.PI * turns * t + index
    const wave = Math.sin(phase) + 0.28 * Math.sin(phase * 1.7)
    const bend = wave * Math.sin(Math.PI * t) * 0.09 / turns
    points.push([start[0] + dx * t - dy * bend, start[1] + dy * t + dx * bend])
  }
  points.push(end)
  return points
}

// Include a partial final interval for smooth motion between samples.
export function revealLeg(leg: Point[], progress: number): Point[] {
  if (leg.length < 2 || progress >= 1) return leg
  if (progress <= 0) return leg.slice(0, 1)

  const position = progress * (leg.length - 1)
  const index = Math.floor(position)
  const visible = leg.slice(0, index + 1)
  const fraction = position - index
  if (fraction > 0) {
    const [x, y] = leg[index]
    const [nextX, nextY] = leg[index + 1]
    visible.push([x + (nextX - x) * fraction, y + (nextY - y) * fraction])
  }
  return visible
}
