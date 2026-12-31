import { useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft, ArrowRight, Maximize, Minimize, Pause, Play, RotateCcw, ZoomIn, ZoomOut, LocateFixed, Bookmark } from 'lucide-react'
import { FlatMap } from '../components/map/flat-map'
import { BoundaryCredits } from '../components/map/boundary-credits'
import { combineBoundaries } from '../lib/administrative-boundaries'
import { MapPlaceDetail } from '../components/map/map-place-detail'
import { StopIllustration } from '../components/map/stop-illustration'
import { initialPlayer, reducePlayer } from '../lib/sacred-map-player'
import { MAP_STOPS, MOVE_MS, READ_MS, mapCopy, mapStopIndex, locationLabel } from '../lib/sacred-map-data'
import { Language, useLang } from './browser'
import { places, photos } from './places'

const count = MAP_STOPS.length
const languages = { hi: 'हिन्दी', en: 'English', sa: 'संस्कृतम्' }
const text = {
  screen: { en: 'Fullscreen', hi: 'पूर्ण स्क्रीन', sa: 'पूर्णपटलम्' },
  exit: { en: 'Exit fullscreen', hi: 'पूर्ण स्क्रीन से बाहर', sa: 'पूर्णपटलात् निर्गमः' },
  zoomIn: { en: 'Zoom in', hi: 'बड़ा करें', sa: 'वर्धयतु' },
  zoomOut: { en: 'Zoom out', hi: 'छोटा करें', sa: 'ह्रासयतु' },
  center: { en: 'Center on stop', hi: 'पड़ाव पर लौटें', sa: 'स्थलं प्रति' },
  online: { en: 'External sources require internet', hi: 'बाहरी स्रोतों के लिए इंटरनेट आवश्यक है', sa: 'बाह्यस्रोतसां कृते अन्तर्जालम् आवश्यकम्' },
  code: { en: 'Resume code', hi: 'यात्रा संकेत', sa: 'यात्रासङ्केतः' },
  hint: { en: 'Enter this code on another computer to return to this stop and language.', hi: 'दूसरे कंप्यूटर पर इसी पड़ाव और भाषा के लिए यह संकेत दर्ज करें।', sa: 'अन्यस्मिन् सङ्गणके एतत् स्थलम् एतां भाषां च प्राप्तुम् इमं सङ्केतं लिखतु।' },
  invalid: { en: 'Use a code such as EN-03.', hi: 'EN-03 जैसा संकेत दर्ज करें।', sa: 'EN-03 इत्यादिकं सङ्केतं लिखतु।' },
  close: { en: 'Close', hi: 'बंद करें', sa: 'पिधत्ताम्' },
}
const storageKey = 'ramverse-offline-position'
function savedPosition() {
  try { return JSON.parse(localStorage.getItem(storageKey)) } catch { return null }
}
function readRoute() {
  const [view, slug] = location.hash.slice(1).split('/')
  const index = mapStopIndex(slug)
  return { guide: view === 'place' && index >= 0, index }
}
function IconButton({ label, icon: Icon, ...props }) {
  return <button type="button" className="sacred-map-control" title={label} aria-label={label} {...props}>
    <Icon size={19} aria-hidden />
  </button>
}

function Popup({ index, view }) {
  const { t } = useLang()
  const stop = MAP_STOPS[index]
  const ref = useRef(null)
  useLayoutEffect(() => {
    const card = ref.current
    const stage = card.parentElement
    const place = () => {
      const marker = stage.querySelector('.sacred-map-activeMarker')
      if (!marker) return
      const frame = stage.getBoundingClientRect()
      const target = marker.getBoundingClientRect()
      const x = target.left + target.width / 2 - frame.left
      const y = target.top + target.height / 2 - frame.top
      const width = card.offsetWidth
      const height = card.offsetHeight
      const top = Math.max(8, Math.min(y - height / 2, frame.height - height - 8))
      const previous = [...stage.querySelectorAll('.sacred-map-marker:not(.sacred-map-activeMarker)')]
        .map(button => button.getBoundingClientRect())
      const score = left => {
        const overflow = Math.max(0, 8 - left, left + width + 8 - frame.width)
        const covered = previous.filter(rect => rect.right > frame.left + left && rect.left < frame.left + left + width &&
          rect.bottom > frame.top + top && rect.top < frame.top + top + height)
        return overflow + covered.length * frame.width
      }
      const right = x + 25
      const left = x - 25 - width
      const side = score(right) <= score(left) ? right : left
      card.style.left = Math.max(8, Math.min(side, frame.width - width - 8)) + 'px'
      card.style.top = top + 'px'
      card.style.visibility = x < 0 || x > frame.width || y < 0 || y > frame.height ? 'hidden' : 'visible'
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(stage)
    observer.observe(card)
    return () => observer.disconnect()
  }, [index, view, t])
  return <a ref={ref} className="sacred-map-popupLink" href={'#place/' + stop.slug} aria-label={t(stop.name) + ' — ' + t(mapCopy.explore)}>
    <StopIllustration key={stop.slug} stop={stop} />
    <span className="sacred-map-popupNumber">{String(index + 1).padStart(2, '0')} / {count} · {t(stop.region)}</span>
    <span className="sacred-map-popupTitle">{t(stop.name)}</span>
    <span className="sacred-map-popupText">{t(stop.summary)}</span>
    <span className="sacred-map-qualifier">{t(locationLabel(stop))}</span>
    <span className="sacred-map-explore">{t(mapCopy.explore)} <ArrowRight size={15} /></span>
  </a>
}

const homeView = { zoom: 1, x: 0, y: 0 }
const boundaries = combineBoundaries(offlineAdministrativeBoundaries)
function Stage({ player, select, view, setView }) {
  const { t } = useLang()
  const drag = useRef(null)
  const zoom = delta => setView(v => ({ ...v, zoom: Math.max(1, Math.min(3, v.zoom + delta)) }))
  function begin(event) {
    if (event.button !== 0 || event.target.closest('a,button')) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { x: event.clientX - view.x, y: event.clientY - view.y }
  }
  function pan(event) {
    if (!drag.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return
    const { width, height } = event.currentTarget.getBoundingClientRect()
    const limit = (n, size) => Math.min(size * .45, Math.max(-size * .45, n))
    setView(v => ({ ...v, x: limit(event.clientX - drag.current.x, width), y: limit(event.clientY - drag.current.y, height) }))
  }
  return <div className="sacred-map-stage" onPointerDown={begin} onPointerMove={pan} onLostPointerCapture={() => { drag.current = null }}>
    <div className="world" style={{ transform: 'translate(' + view.x + 'px,' + view.y + 'px) scale(' + view.zoom + ')', '--zoom': view.zoom }}>
      <FlatMap player={player} select={select} boundaries={boundaries} zoom={view.zoom} />
    </div>
    <span className="sacred-map-credit">NASA EOSDIS GIBS / Blue Marble</span>
    <div className="zoom">
      <IconButton label={t(text.zoomIn)} icon={ZoomIn} disabled={view.zoom >= 3} onClick={() => zoom(.25)} />
      <IconButton label={t(text.zoomOut)} icon={ZoomOut} disabled={view.zoom <= 1} onClick={() => zoom(-.25)} />
      <IconButton label={t(text.center)} icon={LocateFixed} onClick={() => setView(homeView)} />
    </div>
    {player.phase === 'read' && <Popup index={player.index} view={view} />}
  </div>
}

function Presentation() {
  const [route, setRoute] = useState(readRoute)
  const [saved] = useState(savedPosition)
  const [lang, setLang] = useState(languages[saved?.lang] ? saved.lang : 'hi')
  const [player, dispatch] = useReducer((state, action) => reducePlayer(state, action, count),
    route.index >= 0 ? route.index : mapStopIndex(saved?.slug), initialPlayer)
  const [view, setView] = useState(homeView)
  const [fullscreen, setFullscreen] = useState(false)
  const [error, setError] = useState(false)
  const [source, setSource] = useState(null)
  const dialog = useRef(null)
  const reference = useRef(null)
  const stop = MAP_STOPS[player.index]
  const t = value => value[lang] || value.en
  const code = lang.toUpperCase() + '-' + String(player.index + 1).padStart(2, '0')
  const select = index => dispatch({ type: 'select', index })
  const toggle = () => dispatch({ type: player.auto ? 'pause' : 'resume' })
  const restart = () => dispatch({ type: 'restart' })
  const openGuide = index => { location.hash = '#place/' + MAP_STOPS[index].slug }
  const back = () => { location.hash = '#map/' + stop.slug }
  useEffect(() => {
    const change = () => {
      const next = readRoute()
      setRoute(next)
      dispatch({ type: 'pause' })
      const index = next.index >= 0 ? next.index : history.state?.stop
      if (Number.isInteger(index)) select(index)
      window.scrollTo(0, 0)
    }
    const hide = () => { if (document.hidden) dispatch({ type: 'pause' }) }
    const screen = () => setFullscreen(Boolean(document.fullscreenElement))
    window.addEventListener('hashchange', change)
    document.addEventListener('visibilitychange', hide)
    document.addEventListener('fullscreenchange', screen)
    return () => {
      window.removeEventListener('hashchange', change)
      document.removeEventListener('visibilitychange', hide)
      document.removeEventListener('fullscreenchange', screen)
    }
  }, [])
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem(storageKey, JSON.stringify({ lang, slug: stop.slug })) } catch {}
  }, [lang, stop.slug])
  useEffect(() => {
    if (route.guide) return
    // A return link may still name a stop that the tour has since passed.
    const hash = location.hash.startsWith('#map/') ? '#map/' + stop.slug : location.hash
    try { history.replaceState({ stop: player.index }, '', hash || location.href) } catch {}
  }, [route.guide, player.index, stop.slug])
  useEffect(() => { setView(homeView) }, [player.run])
  useEffect(() => {
    if (route.guide || (player.phase === 'read' && !player.auto)) return
    const travel = player.phase === 'travel'
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(() => dispatch({ type: travel ? 'arrived' : 'advance', run: player.run }),
      travel ? (reduced ? 0 : MOVE_MS + 80) : READ_MS)
    return () => clearTimeout(timer)
  }, [route.guide, player.run, player.phase, player.auto])
  async function screen() {
    if (document.fullscreenElement) return document.exitFullscreen()
    if (fullscreen) return setFullscreen(false)
    try { await document.documentElement.requestFullscreen() } catch { setFullscreen(true) }
  }
  function showCode() {
    dispatch({ type: 'pause' })
    setError(false)
    dialog.current.showModal()
    dialog.current.querySelector('input').select()
  }
  function showReference(event) {
    const link = event.target.closest('a[href^="https:"]')
    if (!link) return
    const guide = places[stop.slug]?.find(row => row[0] === stop.attractions.find(site => t(site.name) === link.innerText.trim())?.name.en)
    if (!guide && navigator.onLine) return
    event.preventDefault()
    setSource({ name: link.innerText, url: link.href, guide })
    reference.current.showModal()
  }
  function restore(event) {
    event.preventDefault()
    const match = new FormData(event.currentTarget).get('code').trim().toLowerCase().match(/^(en|hi|sa)-0?([1-9])$/)
    if (!match) return setError(true)
    const index = Number(match[2]) - 1
    setLang(match[1])
    dialog.current.close()
    if (route.guide) location.hash = '#map/' + MAP_STOPS[index].slug
    else select(index)
  }
  useEffect(() => {
    function key(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || dialog.current.open || reference.current.open || event.target.closest('select,input')) return
      const k = event.key.toLowerCase()
      const step = k === 'arrowleft' ? -1 : k === 'arrowright' ? 1 : 0
      if (step) {
        const index = player.index + step
        if (index >= 0 && index < count) route.guide ? openGuide(index) : select(index)
      } else if (k === 'f') screen()
      else if (k === 'escape' && route.guide) back()
      else if (k === 'escape' && fullscreen) screen()
      else if (k === 'home' && !route.guide) restart()
      else if (k === ' ' && !route.guide && !event.target.closest('button:focus-visible,summary:focus-visible')) toggle()
      else if (k === 'enter' && !route.guide && !event.target.closest('button:focus-visible,a:focus-visible,summary:focus-visible')) openGuide(player.index)
      else if (k === 'b') showCode()
      else return
      event.preventDefault()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  return <Language.Provider value={{ lang, t }}>
    <div className={fullscreen ? 'presentation fullscreen' : 'presentation'}>
      <header>
        <strong>RAMVERSE</strong>
        <select value={lang} onChange={event => { setLang(event.target.value); event.target.blur() }} aria-label="Language">
          {Object.entries(languages).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select>
        <IconButton label={t(text.code)} icon={Bookmark} onClick={showCode} />
        <IconButton label={t(fullscreen ? text.exit : text.screen)} icon={fullscreen ? Minimize : Maximize} onClick={screen} />
      </header>
      {route.guide ? <div className="guide" onClick={showReference}>
        <p className="online">{t(text.online)}</p>
        <MapPlaceDetail index={player.index} />
      </div> : <main className="sacred-map-experience">
        <h1>{t(mapCopy.title)}</h1>
        <Stage player={player} select={select} view={view} setView={setView} />
        <div className="sacred-map-controls">
          <div className="sacred-map-current" aria-live="polite">
            <span className="sacred-map-eyebrow">{player.index + 1} / {count}</span>
            <a href={'#place/' + stop.slug}><strong>{t(stop.name)}</strong></a>
          </div>
          <div className="sacred-map-buttons">
            <IconButton label={t(mapCopy.restart)} icon={RotateCcw} onClick={restart} />
            <IconButton label={t(mapCopy.previous)} icon={ArrowLeft} disabled={!player.index} onClick={() => select(player.index - 1)} />
            <button className="sacred-map-primary" onClick={toggle}>{player.auto ? <Pause size={18} /> : <Play size={18} />}{t(player.auto ? mapCopy.pause : mapCopy.play)}</button>
            <IconButton label={t(mapCopy.next)} icon={ArrowRight} disabled={player.index === count - 1} onClick={() => select(player.index + 1)} />
          </div>
        </div>
        <div className="sacred-map-progress" aria-hidden="true">{MAP_STOPS.map((s, i) => <span key={s.slug} className={i <= player.index ? 'sacred-map-filled' : ''} />)}</div>
        <p className="sacred-map-disclaimer">{t(mapCopy.disclaimer)}</p>
        <BoundaryCredits />
        <details className="sacred-map-destinations">
          <summary>{t(mapCopy.all)} ({count})</summary>
          <ol>{MAP_STOPS.map((s, i) => <li key={s.slug}>
            <button className="sacred-map-stopButton" aria-current={i === player.index ? 'step' : undefined} onClick={() => select(i)}>
              <span>{String(i + 1).padStart(2, '0')}</span><span>{t(s.name)}</span>
            </button>
            <a href={'#place/' + s.slug} className="sacred-map-detailsLink" aria-label={t(s.name) + ' — ' + t(mapCopy.explore)}><ArrowRight size={16} /></a>
          </li>)}</ol>
        </details>
      </main>}
      <dialog ref={reference}>
        <strong>{source?.name}</strong>
        {source?.guide && <p className="place-copy">{source.guide[{ en: 1, hi: 2, sa: 3 }[lang]]}</p>}
        {source?.guide?.[4] && <figure>
          <img src={offlineImages[source.guide[4]]} alt={source.name} />
          <figcaption>{photos[source.guide[4]][0]} · Wikimedia Commons · CC BY-SA 4.0</figcaption>
        </figure>}
        <p>{t(text.online)}</p>
        <a className="source-address" href={source?.url} target="_blank" rel="noopener noreferrer">{source?.url}</a>
        <button className="sacred-map-control" onClick={() => reference.current.close()}>{t(text.close)}</button>
      </dialog>
      <dialog ref={dialog} onClose={() => document.activeElement?.blur()}>
        <form onSubmit={restore}>
          <label htmlFor="code">{t(text.code)}</label>
          <p>{t(text.hint)}</p>
          <input name="code" id="code" key={code} defaultValue={code} autoComplete="off" />
          {error && <p role="alert">{t(text.invalid)}</p>}
          <div className="sacred-map-buttons">
            <button className="sacred-map-primary">{t(mapCopy.back)}</button>
            <button type="button" className="sacred-map-control" onClick={() => dialog.current.close()}>{t(text.close)}</button>
          </div>
        </form>
      </dialog>
    </div>
  </Language.Provider>
}
createRoot(document.getElementById('root')).render(<Presentation />)
