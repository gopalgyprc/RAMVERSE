'use client'

import { useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from 'lucide-react'
import type { Map as LibreMap, Marker, GeoJSONSource, StyleSpecification } from 'maplibre-gl'
import { useLang } from '@/components/language-provider'
import { MAP_STOPS, MAP_TILE_URL, MAP_ATTRIBUTION, OVERVIEW_BOUNDS, READ_MS, MOVE_MS, mapCopy, mapStopIndex, mapStopHref, locationLabel } from '@/lib/sacred-map-data'
import { initialPlayer, reducePlayer, type Player, type Action } from '@/lib/sacred-map-player'
import { loadAdministrativeBoundaries, type AdministrativeData } from '@/lib/administrative-boundaries'
import { popupImageSources } from '@/lib/sacred-map-image'
import { BoundaryCredits } from './boundary-credits'
import { addAdministrativeLayers, updateAdministrativeMarkerClearance } from './interactive-boundaries'
import { FlatMap } from './flat-map'
import { StopIllustration } from './stop-illustration'
import { revealLeg, windingLeg } from './winding-trail'

type LngLat = [number, number]
const COUNT = MAP_STOPS.length
const legs = MAP_STOPS.map((stop, i) => i === 0 ? [stop.center] : windingLeg(MAP_STOPS[i - 1].center, stop.center, i))
const reducer = (state: Player, action: Action) => reducePlayer(state, action, COUNT)
const lineData = (coordinates: LngLat[]) => ({
  type: 'FeatureCollection' as const,
  features: coordinates.length < 2 ? [] : [{
    type: 'Feature' as const, properties: {},
    geometry: { type: 'LineString' as const, coordinates },
  }],
})
const basemap: StyleSpecification = {
  version: 8,
  sources: {
    satellite: { type: 'raster', tiles: [MAP_TILE_URL], tileSize: 256, maxzoom: 8, attribution: MAP_ATTRIBUTION },
    trail: { type: 'geojson', data: lineData([]) },
  },
  layers: [
    { id: 'background', type: 'background', paint: { 'background-color': '#13262e' } },
    { id: 'satellite', type: 'raster', source: 'satellite', paint: { 'raster-brightness-max': 0.83, 'raster-saturation': -0.14 } },
    { id: 'trail-glow', type: 'line', source: 'trail', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#f59e0b', 'line-width': 12, 'line-blur': 5, 'line-opacity': 0.7 } },
    { id: 'trail-core', type: 'line', source: 'trail', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffd34d', 'line-width': 3.5 } },
  ],
}
export function SacredMap() {
  const { t, lang } = useLang()
  const searchParams = useSearchParams()
  const [player, dispatch] = useReducer(reducer, mapStopIndex(searchParams.get('stop') ?? undefined), initialPlayer)
  const [renderer, setRenderer] = useState<'loading' | 'interactive' | 'flat'>('loading')
  const [boundaryData, setBoundaryData] = useState<AdministrativeData>()
  const ready = renderer !== 'loading'
  const usable = renderer === 'interactive'
  const flat = renderer === 'flat'
  const canvas = useRef<HTMLDivElement>(null)
  const popup = useRef<HTMLAnchorElement>(null)
  const map = useRef<LibreMap | null>(null)
  const api = useRef<typeof import('maplibre-gl') | null>(null)
  const reducedMotion = useRef(false)
  const stop = MAP_STOPS[player.index]
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'
  const bodyFont = lang === 'en' ? 'font-sans' : 'font-deva'
  const lastMarker = player.phase === 'travel' ? player.index - 1 : player.index

  useLayoutEffect(() => {
    if (!ready) return
    const url = new URL(window.location.href)
    if (url.searchParams.get('stop') === stop.slug) return
    url.searchParams.set('stop', stop.slug)
    window.history.replaceState(null, '', url)
  }, [ready, stop.slug])

  useEffect(() => {
    if (!ready) return
    let active = true
    void loadAdministrativeBoundaries().then(data => {
      if (active) setBoundaryData(data)
    }).catch(error => console.warn('Administrative boundary overlay unavailable', error))
    return () => { active = false }
  }, [ready])

  useEffect(() => {
    if (usable && map.current && boundaryData) addAdministrativeLayers(map.current, boundaryData)
  }, [usable, boundaryData])

  useEffect(() => {
    if (usable && map.current && boundaryData) {
      updateAdministrativeMarkerClearance(map.current, lastMarker)
    }
  }, [usable, boundaryData, lastMarker])

  useEffect(() => {
    const nextStop = MAP_STOPS[(player.index + 1) % COUNT]
    for (const [destination, priority] of [[stop, 'high'], [nextStop, 'low']] as const) {
      const image = new Image()
      const { sizes, srcSet } = popupImageSources(destination.slug)
      image.fetchPriority = priority
      image.sizes = sizes
      image.srcset = srcSet
    }
  }, [player.index, stop])

  useEffect(() => {
    let disposed = false
    let instance: LibreMap | undefined
    let hasTiles = false
    let failed = false
    const useFlatMap = () => {
      if (disposed || failed) return
      failed = true
      clearTimeout(watchdog)
      setRenderer('flat')
    }
    const watchdog = setTimeout(useFlatMap, 9000)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotion = () => { reducedMotion.current = motion.matches }
    onMotion()
    motion.addEventListener('change', onMotion)
    const visibility = () => { if (document.hidden) dispatch({ type: 'pause' }) }
    document.addEventListener('visibilitychange', visibility)

    async function load() {
      try {
        const lib = await import('maplibre-gl')
        if (disposed || failed || !canvas.current) return
        api.current = lib
        instance = new lib.Map({
          container: canvas.current,
          style: basemap,
          center: [78, 18], zoom: 4, maxZoom: 8, minZoom: 2,
          attributionControl: { compact: true },
          renderWorldCopies: false,
          dragRotate: false, pitchWithRotate: false, cooperativeGestures: true,
        })
        map.current = instance
        instance.addControl(new lib.NavigationControl({ showCompass: false }), 'top-right')
        instance.addControl(new lib.FullscreenControl({
          container: canvas.current.closest('section') ?? canvas.current,
          pseudo: true,
        }), 'top-right')
        instance.touchZoomRotate.disableRotation()
        instance.on('sourcedata', event => {
          if (event.sourceId === 'satellite' && event.tile?.state === 'loaded') hasTiles = true
        })
        instance.on('error', () => {
          if (!hasTiles) useFlatMap()
        })
        instance.on('webglcontextlost', useFlatMap)
        instance.on('load', () => {
          if (disposed || failed || !instance) return
          if (!hasTiles) return useFlatMap()
          clearTimeout(watchdog)
          instance.fitBounds(OVERVIEW_BOUNDS, { padding: 35, duration: 0 })
          setRenderer('interactive')
        })
      } catch {
        useFlatMap()
      }
    }
    void load()
    return () => {
      disposed = true
      clearTimeout(watchdog)
      motion.removeEventListener('change', onMotion)
      document.removeEventListener('visibilitychange', visibility)
      map.current?.remove()
      map.current = null
      api.current = null
    }
  }, [])

  useEffect(() => {
    if (!flat) return
    map.current?.remove()
    map.current = null
  }, [flat])

  // One travel effect owns the camera movement and route drawing.
  useEffect(() => {
    if (!ready || player.phase !== 'travel') return
    const current = map.current
    const source = usable ? current?.getSource('trail') as GeoJSONSource | undefined : undefined
    const duration = reducedMotion.current ? 0 : MOVE_MS
    const run = player.run
    const target = MAP_STOPS[player.index]
    const base = legs.slice(0, player.index).flat()
    const leg = legs[player.index]
    let frame = 0
    let timer: ReturnType<typeof setTimeout> | undefined
    let disposed = false
    const animateSegment = player.from === player.index - 1 && player.index > 0
    const finish = () => {
      if (disposed) return
      source?.setData(lineData([...base, ...leg]))
      dispatch({ type: 'arrived', run })
    }
    if (!usable || !current || !source) {
      timer = setTimeout(finish, duration)
    } else {
      current.stop()
      const start = performance.now()
      const camera = {
        center: target.center,
        zoom: target.zoom,
        pitch: target.kind === 'region' ? 8 : 24,
        bearing: 0,
        duration,
      }
      if (reducedMotion.current) current.easeTo(camera)
      else current.flyTo(camera)
      const draw = (now: number) => {
        if (disposed) return
        // The first frame timestamp can precede the effect's start time.
        const p = duration === 0 ? 1 : Math.max(0, Math.min(1, (now - start) / duration))
        source.setData(lineData([...base, ...revealLeg(leg, animateSegment ? p : 1)]))
        if (p < 1) frame = requestAnimationFrame(draw)
      }
      frame = requestAnimationFrame(draw)
      timer = setTimeout(finish, duration + 80)
    }
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      if (usable) current?.stop()
    }
  }, [ready, usable, player.phase, player.index, player.from, player.run])

  // On pause, the reading window restarts when Play is pressed; no queued ticks.
  useEffect(() => {
    if (!ready || player.phase !== 'read' || !player.auto) return
    const timer = setTimeout(() => dispatch({ type: 'advance', run: player.run }), READ_MS)
    return () => clearTimeout(timer)
  }, [ready, player.phase, player.auto, player.run])

  // Only completed markers and the current stop are displayed.
  useEffect(() => {
    if (!usable || !map.current || !api.current) return
    const ml = api.current
    const current = map.current
    const markers: Marker[] = []
    for (let i = 0; i <= lastMarker; i++) {
      const destination = MAP_STOPS[i]
      const element = document.createElement('button')
      element.type = 'button'
      element.className = i === player.index ? 'sacred-map-marker sacred-map-activeMarker' : 'sacred-map-marker'
      element.textContent = String(i + 1).padStart(2, '0')
      element.setAttribute('aria-label', t(destination.name) + ' — ' + t(locationLabel(destination)))
      element.title = t(destination.name)
      element.setAttribute('aria-current', i === player.index ? 'step' : 'false')
      element.onclick = () => dispatch({ type: 'select', index: i })
      const marker = new ml.Marker({ element, anchor: 'center' }).setLngLat(destination.center).addTo(current)
      markers.push(marker)
    }
    return () => markers.forEach(marker => marker.remove())
  }, [usable, lastMarker, player.index, t])

  // Keep the card next to the active marker, on the side with fewer earlier stops.
  useEffect(() => {
    const card = popup.current
    const stage = card?.parentElement
    if (!card || !stage) return
    const current = map.current
    const place = () => {
      const active = stage.querySelector('.sacred-map-activeMarker')
      if (!active) return
      const bounds = stage.getBoundingClientRect()
      const marker = active.getBoundingClientRect()
      const x = marker.left + marker.width / 2 - bounds.left
      const y = marker.top + marker.height / 2 - bounds.top
      const gap = marker.width / 2 + 10
      const width = card.offsetWidth
      const height = card.offsetHeight
      const top = Math.max(8, Math.min(y - height / 2, bounds.height - height - 8))
      const previous = Array.from(stage.querySelectorAll('.sacred-map-marker:not(.sacred-map-activeMarker)'))
        .map(element => element.getBoundingClientRect())
      const score = (left: number) => {
        const overflow = Math.max(0, 8 - left, left + width + 8 - bounds.width)
        const covered = previous.filter(rect =>
          rect.right > bounds.left + left && rect.left < bounds.left + left + width &&
          rect.bottom > bounds.top + top && rect.top < bounds.top + top + height
        ).length
        return overflow * bounds.width + covered
      }
      const right = x + gap
      const left = x - gap - width
      const position = score(right) <= score(left) ? right : left
      card.style.left = `${Math.max(8, Math.min(position, bounds.width - width - 8))}px`
      card.style.top = `${top}px`
      card.style.visibility = x < 0 || x > bounds.width || y < 0 || y > bounds.height ? 'hidden' : 'visible'
    }
    place()
    current?.on('move', place)
    const observer = new ResizeObserver(place)
    observer.observe(stage)
    observer.observe(card)
    return () => {
      current?.off('move', place)
      observer.disconnect()
    }
  }, [ready, usable, player.phase, player.index, t])

  const details = (
    <Link
      ref={popup}
      href={mapStopHref(stop.slug)}
      aria-label={t(stop.name) + ' — ' + t(mapCopy.explore)}
      onClick={() => dispatch({ type: 'pause' })}
      className="sacred-map-popupLink"
    >
      <StopIllustration key={stop.slug} stop={stop} responsive />
      <span className={'sacred-map-popupTitle ' + titleFont}>{t(stop.name)}</span>
      <span className="sacred-map-popupNumber">{String(player.index + 1).padStart(2, '0')} / {COUNT} · {t(stop.region)}</span>
      <span className={'sacred-map-popupText ' + bodyFont}>{t(stop.summary)}</span>
      <span className="sacred-map-explore">{t(mapCopy.explore)} <ArrowRight size={15} aria-hidden /></span>
    </Link>
  )
  return (
    <section className={'sacred-map-experience ' + bodyFont}>
      <div className="sacred-map-stage">
        <div ref={canvas} className="sacred-map-mapCanvas" hidden={flat} aria-label={t(mapCopy.subtitle)} />
        {flat && <>
          <FlatMap player={player} select={index => dispatch({ type: 'select', index })} boundaries={boundaryData} />
          <span className="sacred-map-flatLabel" role="status">{t(mapCopy.fallback)}</span>
        </>}
        {!ready && <div className="sacred-map-stageMessage" role="status">{t(mapCopy.loading)}</div>}
        {ready && player.phase === 'read' && details}
      </div>
      <div className="sacred-map-controls">
        <div className="sacred-map-current" aria-live="polite">
          <span className="sacred-map-eyebrow">{player.index + 1} / {COUNT}</span>
          <strong>{t(stop.name)}</strong>
        </div>
        <div className="sacred-map-buttons">
          <button disabled={!ready} className="sacred-map-control" onClick={() => dispatch({ type: 'restart' })} aria-label={t(mapCopy.restart)} title={t(mapCopy.restart)}><RotateCcw size={19} aria-hidden /></button>
          <button disabled={!ready || player.index === 0} className="sacred-map-control" onClick={() => dispatch({ type: 'select', index: player.index - 1 })} aria-label={t(mapCopy.previous)} title={t(mapCopy.previous)}><ArrowLeft size={19} aria-hidden /></button>
          <button disabled={!ready} className="sacred-map-primary" onClick={() => dispatch({ type: player.auto ? 'pause' : 'resume' })}>
            {player.auto ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
            {t(player.auto ? mapCopy.pause : mapCopy.play)}
          </button>
          <button disabled={!ready || player.index === COUNT - 1} className="sacred-map-control" onClick={() => dispatch({ type: 'select', index: player.index + 1 })} aria-label={t(mapCopy.next)} title={t(mapCopy.next)}><ArrowRight size={19} aria-hidden /></button>
        </div>
      </div>
      <div className="sacred-map-progress" aria-hidden="true">{MAP_STOPS.map((s, i) => <span key={s.slug} className={i <= player.index ? 'sacred-map-filled' : ''}/>)}</div>
      <p className="sacred-map-disclaimer">{t(mapCopy.disclaimer)}</p>
      {boundaryData && <BoundaryCredits />}
      <details className="sacred-map-destinations">
        <summary>{t(mapCopy.all)} ({COUNT})</summary>
        <ol>{MAP_STOPS.map((destination, i) => <li key={destination.slug}>
          <button disabled={!ready} className="sacred-map-stopButton" aria-current={i === player.index ? 'step' : undefined} onClick={() => dispatch({ type: 'select', index: i })}>
            <span>{String(i + 1).padStart(2, '0')}</span><span>{t(destination.name)}</span>
          </button>
          <Link href={mapStopHref(destination.slug)} onClick={() => dispatch({ type: 'pause' })} className="sacred-map-detailsLink" aria-label={t(destination.name) + ' — ' + t(mapCopy.explore)}><ArrowRight size={16}/></Link>
        </li>)}</ol>
      </details>
    </section>
  )
}
