import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import { useMediaQuery } from '../../../hooks/useMediaQuery'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../store'
import { sweepBackToFolders } from '../workTransition'
import { FONT_HREF, THEMES, domCrop, type Cell, type Theme } from './prints'
import { GalleryWorld, type Handlers, type Phase } from './world'
import './zestwell.css'

const SMALL_QUERY =
  '(max-width: 819px), (orientation: portrait) and (max-width: 1100px), (orientation: landscape) and (max-height: 500px)'

const PAPERS = ['Art Paper', 'Fine Art Paper', 'Recycled Paper']
const SIZES = ['11.7 × 16.5" (A3)', '16.5 × 23.4" (A2)', '23.4 × 33.1" (A1)', '33.1 × 46.8" (A0)']
const SIGNS = ['Unsigned', 'Signed and Numbered']
const FRAMES = [
  { id: 'plain', label: 'Unframed' },
  { id: 'classic', label: 'Classic Frame' },
  { id: 'canvas', label: 'Framed Canvas' },
] as const

type BagLine = { id: number; index: number; size: string; qty: number; fresh?: boolean }

function Crop({ cell, className, label }: { cell: Cell; className?: string; label?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const apply = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      const style = domCrop(cell, w, h)
      el.style.backgroundImage = style.backgroundImage
      el.style.backgroundRepeat = style.backgroundRepeat
      el.style.backgroundSize = style.backgroundSize
      el.style.backgroundPosition = style.backgroundPosition
    }
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    return () => ro.disconnect()
  }, [cell])
  return <div ref={ref} className={className} role={label ? 'img' : undefined} aria-label={label} />
}

function collectionOf(index: number) {
  const n = THEMES.length
  const out = [index]
  for (let k = 1; out.length < Math.min(4, n); k++) out.push((index + k) % n)
  return out
}

export default function ZestwellGallery() {
  const reduced = useReducedMotion()
  const small = useMediaQuery(SMALL_QUERY)
  const setWorkView = useStore((s) => s.setWorkView)

  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLElement>(null)
  const worldRef = useRef<GalleryWorld | null>(null)
  const handlers = useRef<Handlers>({
    onPhase: () => {},
    onReady: () => {},
    onPill: () => {},
  })
  const pillRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const pageRef = useRef<HTMLElement>(null)
  const flyerRef = useRef<HTMLDivElement>(null)
  const bagId = useRef(1)

  const [entered, setEntered] = useState(false)
  const [phase, setPhase] = useState<Phase>('walk')
  const [view, setView] = useState<'gallery' | 'page' | 'list'>('gallery')
  const [index, setIndex] = useState(0)
  const [details, setDetails] = useState(false)
  const [heroOn, setHeroOn] = useState(false)
  const [flight, setFlight] = useState<{ from: DOMRect | null; n: number } | null>(null)
  const [drawer, setDrawer] = useState(false)
  const [bag, setBag] = useState<BagLine[]>([])
  const [paper, setPaper] = useState(PAPERS[0])
  const [size, setSize] = useState(SIZES[0])
  const [sign, setSign] = useState(SIGNS[0])
  const [frame, setFrame] = useState<(typeof FRAMES)[number]['id']>('plain')
  const [qty, setQty] = useState(1)
  const [openAcc, setOpenAcc] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  const ui = useRef({ view, phase, drawer, index, reduced, small })
  ui.current = { view, phase, drawer, index, reduced, small }

  const theme = THEMES[index] ?? THEMES[0]

  useEffect(() => {
    const id = 'zestwell-fonts'
    if (!document.getElementById(id)) {
      const link = document.createElement('link')
      link.id = id
      link.rel = 'stylesheet'
      link.href = FONT_HREF
      document.head.appendChild(link)
    }
  }, [])

  useEffect(() => {
    const host = stageRef.current
    if (!host) return
    handlers.current = {
      onPhase: (next) => setPhase(next),
      onReady: () => setEntered(true),
      onPill: (point) => placePill(point),
    }
    let world: GalleryWorld | null = null
    try {
      world = new GalleryWorld(host, { small, reduced, handlers })
      worldRef.current = world
    } catch {
      setEntered(true)
      setView('list')
    }
    return () => {
      world?.dispose()
      worldRef.current = null
    }
    // 场景只建一次，small / reduced 由下面的 effect 推进去
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    worldRef.current?.setSmall(small)
  }, [small])

  useEffect(() => {
    worldRef.current?.setReduced(reduced)
  }, [reduced])

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      const t = e.target
      if (!(t instanceof Element)) return
      if (t.closest('.zp-page, .zp-list, .zp-drawer, .zp-nav, .zp-toggle')) return
      if (ui.current.view !== 'gallery') return
      e.preventDefault()
      worldRef.current?.wheel(e.deltaY, e.deltaMode)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const st = ui.current
      if (e.key === 'Escape') {
        if (st.drawer) {
          setDrawer(false)
          e.preventDefault()
          e.stopPropagation()
          return
        }
        if (st.view !== 'gallery') {
          closeToRoom()
          e.preventDefault()
          e.stopPropagation()
          return
        }
        if (st.phase === 'focus') {
          worldRef.current?.stepBack()
          e.preventDefault()
          e.stopPropagation()
        }
        return
      }
      if (st.view !== 'gallery') return
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault()
        if (st.phase === 'focus') worldRef.current?.stepBack()
        else worldRef.current?.snap(1)
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault()
        if (st.phase === 'focus') worldRef.current?.stepBack()
        else worldRef.current?.snap(-1)
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [])

  useEffect(() => {
    if (!flight) return
    pageRef.current?.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
    const to = heroRef.current?.getBoundingClientRect()
    const from = flight.from
    const cell = (THEMES[ui.current.index] ?? THEMES[0]).cell
    if (from && to && from.width > 2 && to.width > 2 && !reduced) runFlyer(from, to, cell, () => setHeroOn(true))
    else setHeroOn(true)
    const delay = reduced ? 0 : 1000
    const timer = window.setTimeout(() => setDetails(true), delay)
    return () => window.clearTimeout(timer)
  }, [flight, reduced])

  useEffect(() => {
    if (!bag.some((line) => line.fresh)) return
    const timer = window.setTimeout(() => {
      setBag((prev) => prev.map((line) => (line.fresh ? { ...line, fresh: false } : line)))
    }, 420)
    return () => window.clearTimeout(timer)
  }, [bag])

  function placePill(point: { x: number; y: number } | null) {
    const el = pillRef.current
    if (!el) return
    if (!point || ui.current.view !== 'gallery') {
      el.style.opacity = '0'
      return
    }
    el.style.opacity = '1'
    el.style.left = `${point.x}px`
    el.style.top = `${point.y}px`
  }

  function runFlyer(from: DOMRect, to: DOMRect, cell: Cell, done: () => void) {
    const el = flyerRef.current
    if (!el) {
      done()
      return
    }
    const style = domCrop(cell, from.width, from.height)
    el.hidden = false
    el.style.backgroundImage = style.backgroundImage
    el.style.backgroundRepeat = 'no-repeat'
    el.style.backgroundSize = style.backgroundSize
    el.style.backgroundPosition = style.backgroundPosition
    el.style.left = `${from.left}px`
    el.style.top = `${from.top}px`
    el.style.width = `${from.width}px`
    el.style.height = `${from.height}px`
    el.style.transformOrigin = 'top left'
    const anim = el.animate(
      [
        { transform: 'translate(0px, 0px) scale(1, 1)' },
        {
          transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width}, ${to.height / from.height})`,
        },
      ],
      { duration: 300, easing: 'cubic-bezier(.25,.75,.25,1)', fill: 'forwards' },
    )
    anim.onfinish = () => {
      el.hidden = true
      done()
    }
  }

  function openPrint(next: number, from: DOMRect | null) {
    setIndex(next)
    setQty(1)
    setView('page')
    setDetails(false)
    setHeroOn(false)
    setOpenAcc(null)
    ui.current.index = next
    ui.current.view = 'page'
    setFlight({ from, n: Date.now() })
  }

  function closeToRoom() {
    const next = ui.current.index
    setView('gallery')
    setDrawer(false)
    ui.current.view = 'gallery'
    worldRef.current?.focusIndex(next)
  }

  function backToFolders() {
    sweepBackToFolders(() => setWorkView(null))
  }

  function onLogo() {
    if (ui.current.view !== 'gallery') closeToRoom()
    else backToFolders()
  }

  function onStageDown(e: ReactPointerEvent) {
    if (e.button !== 0 || view !== 'gallery') return
    stageRef.current?.setPointerCapture(e.pointerId)
    stageRef.current && (stageRef.current.style.cursor = 'grabbing')
    worldRef.current?.pointerDown(e.clientX, e.clientY)
  }

  function onStageMove(e: ReactPointerEvent) {
    const world = worldRef.current
    if (!world || view !== 'gallery') return
    const hit = world.pointerMove(e.clientX, e.clientY)
    const dragging = stageRef.current?.style.cursor === 'grabbing' && (e.buttons & 1) === 1
    if (stageRef.current && !dragging) stageRef.current.style.cursor = hit ? 'pointer' : 'grab'
    if (!small && phase === 'focus' && hit && hit.key === world.focusedKey()) {
      placePill({ x: e.clientX, y: e.clientY })
    } else if (!small) placePill(null)
  }

  function onStageUp(e: ReactPointerEvent) {
    const world = worldRef.current
    if (stageRef.current) stageRef.current.style.cursor = 'grab'
    if (!world) return
    const action = world.pointerUp(e.clientX, e.clientY)
    if (action === 'open') openPrint(world.focusIndexValue ?? index, world.screenRect())
    else if (action === 'focus' && world.focusIndexValue != null) setIndex(world.focusIndexValue)
  }

  function addToBag() {
    const snap = { index, size, qty }
    setDrawer(true)
    window.setTimeout(() => {
      setBag((prev) => {
        const found = prev.find((line) => line.index === snap.index && line.size === snap.size)
        if (found) {
          return prev.map((line) =>
            line === found ? { ...line, qty: Math.min(9, line.qty + snap.qty), fresh: true } : line,
          )
        }
        bagId.current += 1
        return [...prev, { id: bagId.current, ...snap, fresh: true }]
      })
    }, reduced ? 0 : 750)
  }

  const count = bag.reduce((sum, line) => sum + line.qty, 0)
  const rootClass = [
    'wv',
    'zp',
    entered ? 'is-in' : '',
    view === 'page' ? 'is-page is-solid' : '',
    view === 'list' ? 'is-list is-solid' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={rootClass} ref={rootRef}>
      <header className="zp-nav">
        <button type="button" className="zp-logo zp-navitem" style={{ '--i': 5 } as CSSProperties} onClick={onLogo}>
          Zestwell
        </button>
        <nav className="zp-links" aria-label="Zestwell">
          {(
            [
              ['Index', () => (view === 'gallery' ? phase === 'focus' && worldRef.current?.stepBack() : closeToRoom())],
              ['Shop', () => setView('list')],
              ['Info', () => setView('list')],
              ['Auctions', () => setView('list')],
              ['Help', () => setView('list')],
            ] as const
          ).map(([label, go], i) => (
            <button
              key={label}
              type="button"
              className="zp-navitem"
              style={{ '--i': 6 + i } as CSSProperties}
              onClick={go}
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="zp-tools">
          <div className="zp-search zp-navitem" style={{ '--i': 11 } as CSSProperties}>
            <span>Search…</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <circle cx="11" cy="11" r="6" />
              <path d="M16 16l5 5" />
            </svg>
            <kbd>⌘K</kbd>
          </div>
          <div className="zp-currency zp-navitem" style={{ '--i': 12 } as CSSProperties}>
            USD
            <svg viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
              <path d="M1 2.5l3 3 3-3" />
            </svg>
          </div>
          <button type="button" className="zp-tool zp-tool--account zp-navitem" style={{ '--i': 13 } as CSSProperties} aria-label="Account">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <circle cx="12" cy="8" r="3.2" />
              <path d="M5 19c1.4-3 3.8-4.5 7-4.5S17.6 16 19 19" />
            </svg>
          </button>
          <button type="button" className="zp-tool zp-tool--heart zp-navitem" style={{ '--i': 14 } as CSSProperties} aria-label="Saved">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M12 19s-7-4.2-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.8-7 9-7 9z" />
            </svg>
          </button>
          <button
            type="button"
            className="zp-tool zp-tool--bag zp-navitem"
            style={{ '--i': 15 } as CSSProperties}
            aria-label={count ? `Bag, ${count}` : 'Bag'}
            onClick={() => setDrawer(true)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M6 8h12l-1 12H7L6 8z" />
              <path d="M9 8V7a3 3 0 0 1 6 0v1" />
            </svg>
            <span className={count ? 'zp-badge is-on' : 'zp-badge'}>{count}</span>
          </button>
        </div>
      </header>

      <main
        className="zp-stage"
        id="gallery"
        ref={stageRef}
        onPointerDown={onStageDown}
        onPointerMove={onStageMove}
        onPointerUp={onStageUp}
        onPointerLeave={() => {
          if (!small) placePill(null)
        }}
      >
        <div className="zp-veil" />
      </main>

      <div className="zp-gui">
        <div className="zp-gui__dim">
          <div className="zp-arrows">
            <button type="button" aria-label="Previous" onClick={() => (phase === 'focus' ? worldRef.current?.stepBack() : worldRef.current?.snap(-1))}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M15 5L8 12l7 7" />
              </svg>
            </button>
            <button type="button" aria-label="Next" onClick={() => (phase === 'focus' ? worldRef.current?.stepBack() : worldRef.current?.snap(1))}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <div className="zp-hint">
            <span className="zp-mask">
              <span className="zp-mask__in" style={{ '--i': 0 } as CSSProperties}>
                {phase === 'focus' ? 'Click the painting to open it' : 'Scroll or drag to walk round'}
              </span>
            </span>
            <span className="zp-mask">
              <span className="zp-mask__in" style={{ '--i': 1 } as CSSProperties}>
                {phase === 'focus' ? 'Esc or click away to step back' : 'Click a painting to look closer'}
              </span>
            </span>
          </div>
          <div className="zp-caption">
            <p className="zp-kicker">
              <span className="zp-mask">
                <span className="zp-mask__in" style={{ '--i': 2 } as CSSProperties}>
                  YOU ARE WALKING PAST
                </span>
              </span>
            </p>
            <h1 className="zp-headline">
              <span className="zp-mask">
                <span className="zp-mask__in" style={{ '--i': 3 } as CSSProperties}>
                  <span className="zp-headline__a">CITRUS</span>
                  <span className="zp-headline__b">SEASON</span>
                </span>
              </span>
            </h1>
            <button type="button" className="zp-enter" onClick={() => setView('list')}>
              <span className="zp-mask">
                <span className="zp-mask__in" style={{ '--i': 4 } as CSSProperties}>
                  ENTER THE COLLECTION →
                </span>
              </span>
            </button>
          </div>
        </div>
        <div className="zp-toggle" role="group" aria-label="View">
          <button type="button" className={view === 'list' ? '' : 'is-on'} onClick={() => view !== 'gallery' && closeToRoom()}>
            GALLERY
          </button>
          <button type="button" className={view === 'list' ? 'is-on' : ''} onClick={() => setView('list')}>
            LIST
          </button>
        </div>
      </div>

      <div className="zp-pill" ref={pillRef}>
        OPEN THE PRINT
      </div>

      <section
        className={view === 'page' ? (details ? 'zp-page is-on is-details' : 'zp-page is-on') : 'zp-page'}
        id="page"
        ref={pageRef}
        aria-hidden={view !== 'page'}
      >
        <div className="zp-page__grid">
          <div className="zp-sticky">
            <div className={heroOn ? 'zp-hero is-on' : 'zp-hero'} ref={heroRef}>
              <Crop cell={theme.cell} className="zp-hero__img" label={theme.title} />
            </div>
            <div className="zp-meta zp-reveal">
              <span>1/1</span>
              <button type="button" onClick={closeToRoom}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
                  <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
                </svg>
                View in room
              </button>
              <button type="button" aria-pressed={saved} aria-label="Bookmark" onClick={() => setSaved((v) => !v)}>
                <svg viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M7 4h10v16l-5-3-5 3V4z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="zp-reveal">
            <h2 className="zp-title">{theme.title}</h2>
            <p className="zp-artist">{theme.artist}</p>
            <p className="zp-desc">{theme.description}</p>
            {theme.media.length > 0 && (
              <div className="zp-shots">
                {theme.media.map((item) =>
                  item.kind === 'video' ? (
                    <video key={item.src} src={item.src} aria-label={item.alt} controls playsInline preload="metadata" />
                  ) : (
                    <img key={item.src} src={item.src} alt={item.alt} />
                  ),
                )}
              </div>
            )}
            <p className="zp-price">NO. 0{theme.index + 1}</p>
            <p className="zp-tax">{theme.kicker}</p>
            {theme.href && (
              <a className="zp-out" href={theme.href} target="_blank" rel="noreferrer">
                {theme.hrefLabel ?? '打开链接'} →
              </a>
            )}
            <Option label="Paper" value={paper} choices={PAPERS} onPick={setPaper} />
            <Option label="Size" value={size} choices={SIZES} onPick={setSize} />
            <Option label="Signature" value={sign} choices={SIGNS} onPick={setSign} />
            <div className="zp-opt">
              <p className="zp-opt__label">
                Frame <span>{FRAMES.find((item) => item.id === frame)?.label}</span>
              </p>
              <div className="zp-frames">
                {FRAMES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={frame === item.id ? `is-on is-${item.id}` : `is-${item.id}`}
                    onClick={() => setFrame(item.id)}
                  >
                    <Crop cell={theme.cell} className="zp-frame__img" />
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="zp-buy">
              <div className="zp-qty">
                <button type="button" aria-label="Decrease" onClick={() => setQty((n) => Math.max(1, n - 1))}>
                  −
                </button>
                <span>{qty}</span>
                <button type="button" aria-label="Increase" onClick={() => setQty((n) => Math.min(9, n + 1))}>
                  +
                </button>
              </div>
              <button type="button" className="zp-add" onClick={addToBag}>
                ADD TO BAG
              </button>
            </div>
            <div className="zp-accs">
              <Accordion
                title="项目要点"
                open={openAcc === 'points'}
                onToggle={() => setOpenAcc((v) => (v === 'points' ? null : 'points'))}
              >
                {theme.highlights.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </Accordion>
              <Accordion
                title="标签与角色"
                open={openAcc === 'tags'}
                onToggle={() => setOpenAcc((v) => (v === 'tags' ? null : 'tags'))}
              >
                <p>{theme.tags.join(' / ')}</p>
              </Accordion>
              <Accordion
                title="相关链接"
                open={openAcc === 'link'}
                onToggle={() => setOpenAcc((v) => (v === 'link' ? null : 'link'))}
              >
                {theme.href ? (
                  <p>
                    <a href={theme.href} target="_blank" rel="noreferrer">
                      {theme.hrefLabel ?? theme.href}
                    </a>
                  </p>
                ) : (
                  <p>这个项目暂无公开链接。</p>
                )}
              </Accordion>
            </div>
          </div>
        </div>
        <div className="zp-band zp-reveal">
          <h2>GET THE COLLECTION</h2>
          <div className="zp-cards">
            {collectionOf(theme.index).map((i) => (
              <Card
                key={`${theme.index}-${i}`}
                theme={THEMES[i]}
                onOpen={(from) => openPrint(i, from)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className={view === 'list' ? 'zp-list is-on' : 'zp-list'} id="list" aria-hidden={view !== 'list'}>
        <h2>CITRUS SEASON — ALL PRINTS</h2>
        <div className="zp-list__grid">
          {THEMES.map((item) => (
            <Card key={item.index} theme={item} onOpen={(from) => openPrint(item.index, from)} />
          ))}
        </div>
      </section>

      <aside className={drawer ? 'zp-drawer is-open' : 'zp-drawer'} aria-hidden={!drawer}>
        <div className="zp-drawer__head">
          <h2>YOUR BAG</h2>
          <button type="button" className="zp-drawer__x" aria-label="Close bag" onClick={() => setDrawer(false)}>
            ×
          </button>
        </div>
        <div className="zp-lines">
          {bag.length === 0 && <p className="zp-empty">YOUR BAG IS EMPTY</p>}
          {bag.map((line) => {
            const item = THEMES[line.index]
            return (
              <div className={line.fresh ? 'zp-line is-fresh' : 'zp-line'} key={line.id}>
                <Crop cell={item.cell} className="zp-line__img" />
                <div>
                  <p className="zp-line__t">{item.short}</p>
                  <p className="zp-line__a">{item.artist}</p>
                  <p className="zp-line__s">{line.size}</p>
                  <div className="zp-line__row">
                    <div className="zp-line__qty">
                      <button
                        type="button"
                        aria-label="Decrease"
                        onClick={() =>
                          setBag((prev) =>
                            prev.map((row) => (row.id === line.id ? { ...row, qty: Math.max(1, row.qty - 1) } : row)),
                          )
                        }
                      >
                        −
                      </button>
                      <span>{line.qty}</span>
                      <button
                        type="button"
                        aria-label="Increase"
                        onClick={() =>
                          setBag((prev) =>
                            prev.map((row) => (row.id === line.id ? { ...row, qty: Math.min(9, row.qty + 1) } : row)),
                          )
                        }
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="zp-trash"
                      aria-label="Remove"
                      onClick={() => setBag((prev) => prev.filter((row) => row.id !== line.id))}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                        <path d="M5 7h14M9 7V5h6v2M8 7l1 13h6l1-13" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <div className="zp-drawer__foot">
          <div className="zp-sub">
            <span>Subtotal</span>
            <span>{count}</span>
          </div>
          <button type="button" className="zp-check" onClick={() => setDrawer(false)}>
            CHECKOUT →
          </button>
        </div>
      </aside>

      <div className="zp-flyer" ref={flyerRef} hidden />
    </div>
  )
}

function Option({
  label,
  value,
  choices,
  onPick,
}: {
  label: string
  value: string
  choices: string[]
  onPick: (value: string) => void
}) {
  return (
    <div className="zp-opt">
      <p className="zp-opt__label">
        {label} <span>{value}</span>
      </p>
      <div className="zp-chips">
        {choices.map((choice) => (
          <button key={choice} type="button" className={choice === value ? 'is-on' : ''} onClick={() => onPick(choice)}>
            {choice}
          </button>
        ))}
      </div>
    </div>
  )
}

function Accordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string
  open: boolean
  onToggle: () => void
  children: ReactNode
}) {
  return (
    <div className={open ? 'zp-acc is-open' : 'zp-acc'}>
      <button type="button" className="zp-acc__btn" aria-expanded={open} onClick={onToggle}>
        <span>{title}</span>
        <span className="zp-acc__plus">+</span>
      </button>
      <div className="zp-acc__panel">
        <div>
          <div className="zp-acc__copy">{children}</div>
        </div>
      </div>
    </div>
  )
}

function Card({ theme, onOpen }: { theme: Theme; onOpen: (from: DOMRect | null) => void }) {
  return (
    <button
      type="button"
      className="zp-card"
      onClick={(e) => {
        const img = e.currentTarget.querySelector('.zp-card__img')
        onOpen(img instanceof HTMLElement ? img.getBoundingClientRect() : null)
      }}
    >
      <Crop cell={theme.cell} className="zp-card__img" label={theme.short} />
      <p className="zp-card__t">{theme.short}</p>
      <p className="zp-card__a">{theme.artist}</p>
      <p className="zp-card__p">NO. 0{theme.index + 1}</p>
    </button>
  )
}
