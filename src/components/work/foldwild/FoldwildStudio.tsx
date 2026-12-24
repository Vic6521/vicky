import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { useStore } from '../../../store'
import { sweepBackToFolders } from '../workTransition'
import { CROPS, ITEMS, SHEETS, type Crop, type Item, type ItemLink } from './data'
import { Stage } from './stage'
import './foldwild.css'
import UvAetherButton from './UvAetherButton'
import UvGlassStack from './UvGlassStack'
import UvSoftCard from './UvSoftCard'

const IdeaMap = lazy(() =>
  import('../../swishy/ml-dynamic-idea-mapping-explainer').then((m) => ({
    default: m.MlDynamicIdeaMappingExplainer,
  })),
)

type Handlers = {
  onIndex: (index: number) => void
  onOpen: (index: number) => void
}

function Sprite({ sheet, crop }: { sheet: string; crop: Crop }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const apply = () => {
      const w = el.clientWidth
      if (!w) return
      const bs = w / (crop.w / 100)
      el.style.backgroundImage = `url("${sheet}")`
      el.style.backgroundSize = `${bs}px ${bs}px`
      el.style.backgroundPosition = `${-(crop.x / 100) * bs}px ${-(crop.y / 100) * bs}px`
    }
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    return () => ro.disconnect()
  }, [sheet, crop])
  return <span ref={ref} className="fw-sp" style={{ aspectRatio: `${crop.w} / ${crop.h}` }} />
}

function Pins({ item }: { item: Item }) {
  return (
    <>
      {item.objects.map((obj, i) => (
        <div key={i} className="fw-pin" style={{ left: `${obj.l}%`, top: `${obj.t}%`, width: `${obj.w}%`, zIndex: obj.back ? 1 : 2 }}>
          <i className="fw-sh" style={{ opacity: obj.back ? 0.33 : 0.55 }} />
          <Sprite sheet={SHEETS[item.sheet]} crop={CROPS[item.sheet][obj.q]} />
        </div>
      ))}
    </>
  )
}

function ProjectVideo({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const play = () => {
      el.muted = true
      void el.play().catch(() => {})
    }
    play()
    el.addEventListener('loadeddata', play)
    return () => el.removeEventListener('loadeddata', play)
  }, [src])
  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      controls
      preload="auto"
      aria-label={label}
    />
  )
}
function siteHref(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}

function projectLinks(item: Item): ItemLink[] {
  const own = item.links?.length
    ? item.links
    : item.project.href
      ? [{ href: item.project.href, label: item.project.hrefLabel ?? '打开链接' }]
      : []
  if (!item.site) return own
  return [{ href: siteHref(item.site), label: '打开作品网页' }, ...own]
}

function SiteEmbed({
  src,
  title,
  full,
  onFull,
}: {
  src: string
  title: string
  full: boolean
  onFull: (next: boolean) => void
}) {
  return (
    <section className={full ? 'fw-site is-full' : 'fw-site'} data-lenis-prevent>
      <p className="fw-kicker">作品网页</p>
      <h2>把整站放进这一页</h2>
      <p className="fw-lead">
        灵枢 AI 的产品设计作品集就嵌在下面，可以直接滚动浏览项目背景、功能、开发调试和一日四候的使用故事。
      </p>
      <div className="fw-site__frame">
        <div className="fw-site__bar">
          <i />
          <i />
          <i />
          <span>vic6521.github.io/vicky/lingshu</span>
          <button type="button" onClick={() => onFull(!full)}>
            {full ? '退出全屏' : '全屏浏览'}
          </button>
          <a href={src} target="_blank" rel="noreferrer">
            新窗口
          </a>
        </div>
        <iframe src={src} title={title} loading="eager" referrerPolicy="same-origin" />
      </div>
    </section>
  )
}

export default function FoldwildStudio() {
  const reduced = useReducedMotion()
  const setWorkView = useStore((s) => s.setWorkView)
  const rootRef = useRef<HTMLDivElement>(null)
  const pageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<Stage | null>(null)
  const handlers = useRef<Handlers>({ onIndex: () => {}, onOpen: () => {} })
  const ui = useRef({ page: false, menu: false, index: 0, siteFull: false })

  const [index, setIndex] = useState(0)
  const [pageOn, setPageOn] = useState(false)
  const [menu, setMenu] = useState(false)
  const [hover, setHover] = useState<number | null>(null)
  const [siteFull, setSiteFull] = useState(false)

  ui.current = { page: pageOn, menu, index, siteFull }
  const item = ITEMS[index]
  const links = projectLinks(item)

  useEffect(() => {
    const id = 'fw-figtree'
    if (!document.getElementById(id)) {
      const link = document.createElement('link')
      link.id = id
      link.rel = 'stylesheet'
      link.href = 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500&display=swap'
      document.head.appendChild(link)
    }
    for (const src of Object.values(SHEETS)) {
      const img = new Image()
      img.src = src
    }
  }, [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    handlers.current = {
      onIndex: (next) => setIndex(next),
      onOpen: (next) => {
        setIndex(next)
        setPageOn(true)
        stageRef.current?.setMode('item')
      },
    }
    const stage = new Stage(root, handlers, reduced)
    stageRef.current = stage
    stage.beginEntrance()
    const onWheel = (e: WheelEvent) => {
      if (ui.current.page || ui.current.menu) return
      const t = e.target
      if (t instanceof Element && t.closest('.fw-page, .fw-menu')) return
      e.preventDefault()
      stage.wheel(e.deltaY)
    }
    root.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      root.removeEventListener('wheel', onWheel)
      stage.destroy()
      stageRef.current = null
    }
  }, [reduced])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (ui.current.siteFull) {
          setSiteFull(false)
          e.preventDefault()
          e.stopPropagation()
          return
        }
        if (ui.current.menu) {
          setMenu(false)
          e.preventDefault()
          e.stopPropagation()
          return
        }
        if (ui.current.page) {
          leavePage()
          e.preventDefault()
          e.stopPropagation()
        }
        return
      }
      if (ui.current.page || ui.current.menu) return
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        stageRef.current?.step(1)
        e.preventDefault()
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        stageRef.current?.step(-1)
        e.preventDefault()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [])

  useEffect(() => {
    if (!pageOn || !pageRef.current || !contentRef.current) return
    const lenis = new Lenis({
      wrapper: pageRef.current,
      content: contentRef.current,
      autoRaf: true,
      lerp: 0.075,
      smoothWheel: true,
      syncTouch: true,
      overscroll: false,
    })
    return () => lenis.destroy()
  }, [pageOn, index])

  function leavePage() {
    const next = ui.current.index
    setSiteFull(false)
    setPageOn(false)
    stageRef.current?.returnHome(next)
  }

  function openItem(next: number) {
    setMenu(false)
    setSiteFull(false)
    setIndex(next)
    if (!pageOn) stageRef.current?.discover()
    else pageRef.current?.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  function onLogo() {
    if (pageOn) leavePage()
    else if (menu) setMenu(false)
    else sweepBackToFolders(() => setWorkView(null))
  }

  const preview = ITEMS[hover ?? index]

  return (
    <div
      className="wv fwild"
      ref={rootRef}
      style={{ ['--item' as string]: item.page, ['--card' as string]: item.card }}
    >
      <div
        className="fw-stage"
        onPointerDown={(e) => {
          if (e.button !== 0 || pageOn || menu) return
          stageRef.current?.pointerDown(e.clientY)
        }}
        onPointerMove={(e) => stageRef.current?.pointerMove(e.clientX, e.clientY)}
        onPointerUp={() => stageRef.current?.pointerUp()}
        onPointerCancel={() => stageRef.current?.pointerUp()}
      >
        <div className="fw-bg" />
        <div className="fw-card" />
        {ITEMS.map((slide, si) =>
          slide.objects.map((_, oi) => (
            <div key={`${slide.id}-${oi}`} className="fw-obj" data-obj={`${si}-${oi}`}>
              <i className="fw-sh" />
              <i
                className="fw-sp"
                style={{ backgroundImage: `url("${SHEETS[slide.sheet]}")` }}
              />
            </div>
          )),
        )}
        {ITEMS.map((slide, si) => (
          <h2 key={slide.id} className="fw-title" data-title={si}>
            <b>{slide.lines[0]}</b>
            <b>{slide.lines[1]}</b>
          </h2>
        ))}
      </div>

      <button type="button" className="fw-logo" onClick={onLogo} aria-label="返回">
        <svg viewBox="0 0 22 22" aria-hidden>
          <path d="M4 19 L11 3 L18 19 Z" fill="currentColor" />
          <path d="M11 19 L16 4 L21 19 Z" fill="currentColor" opacity="0.45" />
        </svg>
        <span>
          <b>项目</b>
          <b>作品</b>
        </span>
      </button>

      <button
        type="button"
        className={menu ? 'fw-burger is-open' : 'fw-burger'}
        aria-label={menu ? '关闭菜单' : '打开菜单'}
        aria-expanded={menu}
        onClick={() => setMenu((v) => !v)}
      >
        <em />
        <i />
      </button>

      {!pageOn && (
        <div className="fw-foot">
          <button type="button" className="is-on" onClick={onLogo}>
            返回
          </button>
        </div>
      )}

      <div className="fw-homeui" style={{ visibility: pageOn ? 'hidden' : 'visible' }}>
        <div className="fw-tabs">
          <i className="fw-ind">
            <i className="fw-ind__bar" />
          </i>
          {ITEMS.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              className={i === index && !pageOn ? 'fw-tab is-on' : 'fw-tab'}
              onClick={() => stageRef.current?.goto(i)}
            >
              <small>0{i + 1}</small>
              {slide.tab}
            </button>
          ))}
        </div>
        <UvAetherButton className="fw-discover" onClick={() => stageRef.current?.discover()}>
          进入
        </UvAetherButton>
      </div>

      {pageOn && (
        <div className="fw-page" ref={pageRef}>
          <div className="fw-page__in" ref={contentRef}>
            <div className="fw-back">
              <button type="button" onClick={leavePage}>
                ← 全部项目
              </button>
              <span>0{index + 1} / 0{ITEMS.length}</span>
            </div>
            {item.preface && (
              <section className="fw-preface">
                <p className="fw-kicker">{item.preface.kicker}</p>
                <h1 className="fw-h1">{item.preface.title}</h1>
                <p className="fw-lead">{item.preface.summary}</p>
                <div className="fw-media">
                  {item.preface.media.map((media) => (
                    <figure key={media.src}>
                      <img src={media.src} alt={media.alt} />
                      <figcaption>{media.alt}</figcaption>
                    </figure>
                  ))}
                </div>
                <div className="fw-blogs">
                  <UvAetherButton href={item.preface.link.href}>{item.preface.link.label}</UvAetherButton>
                </div>
                <p className="fw-bridge">下面是原先的模型评测。</p>
              </section>
            )}
            <header className="fw-hero">
              <div className="fw-herocard">
                <Pins item={item} />
              </div>
              <div className="fw-copy">
                <p className="fw-kicker">{item.project.kicker}</p>
                <h1 className="fw-h1">{item.project.title}</h1>
                <p className="fw-lead">{item.project.summary}</p>
              </div>
            </header>
            {item.site && (
              <SiteEmbed
                src={siteHref(item.site)}
                title={item.project.title}
                full={siteFull}
                onFull={setSiteFull}
              />
            )}
            {item.steps && (
              <section className="fw-process">
                <h2>软件工程实践全流程</h2>
                <ol className="fw-steps">
                  {item.steps.map((step, i) => (
                    <li key={step.name}>
                      <em>0{i + 1}</em>
                      <strong>{step.name}</strong>
                      <span>{step.note}</span>
                    </li>
                  ))}
                </ol>
                {item.showMap && (
                  <div className="fw-map">
                    <Suspense fallback={<div className="fw-map__wait">流程演示加载中</div>}>
                      <IdeaMap
                        fit="contain"
                        loadFonts={false}
                        fontFamily="Noto Sans SC"
                        label1="选题"
                        label2="设计"
                        label3="冲刺"
                        cardTitle1="定下历阶"
                        cardNote1="软件工程实践的题目"
                        cardTitle2="需求到系统"
                        cardNote2="原型、库表与系统设计"
                        cardTitle3="Alpha 到 Beta"
                        cardNote3="两轮冲刺，收到可演示"
                        style={{ width: '100%', height: '100%' }}
                      />
                    </Suspense>
                  </div>
                )}
                {item.blogs && (
                  <div className="fw-blogs">
                    {item.blogs.map((blog) => (
                      <div key={blog.href} className="fw-blog">
                        <small>{blog.stage}</small>
                        <UvAetherButton href={blog.href}>{blog.title}</UvAetherButton>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}
            <div className="fw-media">
              {item.project.media.map((media) => (
                <figure key={media.src}>
                  {media.kind === 'video' ? (
                    <ProjectVideo src={media.src} label={media.alt} />
                  ) : (
                    <img src={media.src} alt={media.alt} />
                  )}
                  <figcaption>{media.alt}</figcaption>
                </figure>
              ))}
            </div>
            <section className="fw-info">
              <h2>项目要点</h2>
              <ul>
                {item.project.highlights.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <div className="fw-tags">
                {item.project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <UvSoftCard />
            </section>
            <section className="fw-ask">
              <UvGlassStack />
              <h2>打开这个项目</h2>
              {links.length ? (
                <>
                  <p>演示、仓库和资料都从这里进去。</p>
                  <div className="fw-links">
                    {links.map((link) => (
                      <UvAetherButton key={link.href} href={link.href}>
                        {link.label}
                      </UvAetherButton>
                    ))}
                  </div>
                </>
              ) : (
                <p>这个项目的过程写在上面，暂无单独的公开链接。</p>
              )}
            </section>
            <div className="fw-more">
              {ITEMS.map((other, i) =>
                i === index ? null : (
                  <button
                    key={other.id}
                    type="button"
                    style={{ ['--card' as string]: other.card }}
                    onClick={() => openItem(i)}
                  >
                    <em>0{i + 1}</em>
                    <strong>{other.tab}</strong>
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      )}

      <div className={menu ? 'fw-menu is-on' : 'fw-menu'} aria-hidden={!menu}>
        <div className="fw-preview" style={{ background: preview.card }}>
          <Pins item={preview} />
        </div>
        <nav>
          <button type="button" onClick={() => { setMenu(false); if (pageOn) leavePage() }}>
            <small>00</small>
            全部项目
          </button>
          {ITEMS.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              className={i === index ? 'is-on' : ''}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onClick={() => openItem(i)}
            >
              <small>0{i + 1}</small>
              {slide.tab}
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}
