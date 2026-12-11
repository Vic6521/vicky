import gsap from 'gsap'
import { CROPS, ITEMS, N, type Obj } from './data'

type Handlers = {
  onIndex: (index: number) => void
  onOpen: (index: number) => void
}

type RT = {
  goto: number
  smooth: number
  int: number
  drag: boolean
  trans: boolean
  rc: number
  alpha: number
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

function real(i: number) {
  return ((i % N) + N) % N
}

function wrapDelta(n: number) {
  let x = n
  while (x > N / 2) x -= N
  while (x < -N / 2) x += N
  return x
}

function parseHex(hex: string) {
  const h = hex.replace('#', '')
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}

export class Stage {
  private root: HTMLElement
  private handlers: { current: Handlers }
  private rt: RT = { goto: 0, smooth: 0, int: 0, drag: false, trans: false, rc: 0, alpha: 0 }
  private md: { x: number; y: number }[][]
  private mx = 0
  private my = 0
  private raf = 0
  private alive = true
  private reduced: boolean
  private color = { r: 224, g: 240, b: 255 }
  private wheelTimer = 0
  private playTimer = 0
  private progress = 0
  private playing = false
  private mode: 'home' | 'item' | 'intro' = 'intro'
  private dragStartY = 0
  private dragStartSmooth = 0
  private dragLastY = 0
  private dragLastT = 0
  private vel = 0
  private ctx: gsap.Context

  constructor(root: HTMLElement, handlers: { current: Handlers }, reduced: boolean) {
    this.root = root
    this.handlers = handlers
    this.reduced = reduced
    this.md = ITEMS.map((item) => item.objects.map(() => ({ x: 0, y: 0 })))
    this.ctx = gsap.context(() => {}, root)
    this.paintBg(ITEMS[0].page, true)
    this.raf = requestAnimationFrame(this.frame)
    if (reduced) {
      this.rt.alpha = 1
      this.mode = 'home'
      this.armAutoplay()
    }
  }

  setReduced(reduced: boolean) {
    this.reduced = reduced
  }

  setMode(mode: 'home' | 'item' | 'intro') {
    this.mode = mode
    if (mode !== 'home') this.playing = false
    else this.armAutoplay()
  }

  beginEntrance() {
    gsap.killTweensOf(this.rt)
    this.mode = 'home'
    if (this.reduced) {
      this.rt.alpha = 1
      this.rt.smooth = 0
      this.rt.goto = 0
      this.armAutoplay()
      return
    }
    this.rt.int = 0
    this.rt.smooth = -0.45
    this.rt.goto = -0.45
    this.rt.alpha = 0
    this.rt.trans = true
    this.ctx.add(() => {
      gsap.to(this.rt, {
        goto: 0,
        duration: 2,
        ease: 'power3.out',
        onUpdate: () => {
          this.rt.smooth = this.rt.goto
        },
        onComplete: () => {
          this.rt.trans = false
          this.rt.smooth = 0
          this.rt.goto = 0
          this.armAutoplay()
        },
      })
      gsap.to(this.rt, { alpha: 1, duration: 1.1, ease: 'none' })
    })
  }

  goto(index: number) {
    this.gotoIdx(index)
  }

  discover() {
    gsap.killTweensOf(this.rt)
    const target = this.rt.int
    this.playing = false
    this.rt.trans = true
    const dest = this.unwrap(this.rt.goto, target)
    this.ctx.add(() => {
      gsap.to(this.rt, {
        rc: 1,
        goto: dest,
        duration: this.reduced ? 0 : 1.5,
        ease: 'expo.inOut',
        onUpdate: () => {
          this.rt.smooth = this.rt.goto
        },
        onComplete: () => {
          this.rt.trans = false
          this.rt.int = real(target)
          this.rt.goto = this.rt.int
          this.rt.smooth = this.rt.int
          this.rt.rc = 1
          this.handlers.current.onOpen(this.rt.int)
        },
      })
    })
  }

  /** 从作品页退回时，舞台先停在合上的卡片，再展开。 */
  returnHome(index: number) {
    this.mode = 'home'
    this.playing = false
    this.rt.int = index
    this.rt.goto = index
    this.rt.smooth = index
    this.rt.rc = 1
    this.rt.alpha = 1
    this.rt.trans = true
    this.paintBg(ITEMS[index].page, true)
    this.ctx.add(() => {
      gsap.to(this.rt, {
        rc: 0,
        duration: this.reduced ? 0 : 1.5,
        ease: 'power4.inOut',
        onComplete: () => {
          this.rt.trans = false
          this.rt.rc = 0
          this.armAutoplay()
        },
      })
    })
  }

  pointerDown(y: number) {
    if (this.mode !== 'home' || this.rt.trans || this.rt.rc > 0.02) return
    this.rt.drag = true
    this.dragStartY = y
    this.dragStartSmooth = this.rt.smooth
    this.dragLastY = y
    this.dragLastT = performance.now()
    this.vel = 0
    this.playing = false
    this.root.classList.add('is-grabbing')
  }

  pointerMove(x: number, y: number) {
    this.mx = x
    this.my = y
    if (!this.rt.drag) return
    const now = performance.now()
    const dt = Math.max(1, now - this.dragLastT)
    const inst = (y - this.dragLastY) / dt
    this.vel = this.vel * 0.6 + inst * 0.4
    this.dragLastY = y
    this.dragLastT = now
    const { H, coeffWidth } = this.metrics()
    const pan = -(y - this.dragStartY) / (H * coeffWidth)
    this.rt.goto = this.dragStartSmooth + pan
  }

  pointerUp() {
    if (!this.rt.drag) return
    this.rt.drag = false
    this.root.classList.remove('is-grabbing')
    const { H, coeffWidth } = this.metrics()
    const pan = -(this.dragLastY - this.dragStartY) / (H * coeffWidth)
    let n = Math.round(this.rt.goto - this.vel * 0.2)
    if (real(n) === real(this.dragStartSmooth) && Math.abs(pan) > 0.3) {
      n = Math.round(this.dragStartSmooth) + (pan > 0 ? 1 : -1)
    }
    this.rt.goto = n
    this.armAutoplay()
  }

  wheel(deltaY: number) {
    if (this.mode !== 'home' || this.rt.rc > 0.02) return
    this.playing = false
    this.rt.goto -= (deltaY * 0.5) / (3 * this.metrics().W)
    window.clearTimeout(this.wheelTimer)
    this.wheelTimer = window.setTimeout(() => {
      this.rt.goto = Math.round(this.rt.goto)
      this.armAutoplay()
    }, 50)
  }

  step(dir: 1 | -1) {
    if (this.mode !== 'home') return
    this.gotoIdx(this.rt.int + dir)
  }

  destroy() {
    this.alive = false
    cancelAnimationFrame(this.raf)
    window.clearTimeout(this.wheelTimer)
    window.clearTimeout(this.playTimer)
    this.ctx.revert()
  }

  private gotoIdx(target: number) {
    gsap.killTweensOf(this.rt, 'goto')
    this.playing = false
    const dest = this.unwrap(this.rt.goto, real(target))
    this.rt.int = real(target)
    this.handlers.current.onIndex(this.rt.int)
    this.shiftColor(this.rt.int, true)
    this.rt.trans = true
    this.ctx.add(() => {
      gsap.to(this.rt, {
        goto: dest,
        duration: this.reduced ? 0 : 2.5,
        ease: 'power4.inOut',
        onUpdate: () => {
          this.rt.smooth = this.rt.goto
        },
        onComplete: () => {
          this.rt.trans = false
          this.rt.goto = this.rt.int
          this.rt.smooth = this.rt.int
          this.armAutoplay()
        },
      })
    })
  }

  private unwrap(from: number, to: number) {
    const base = real(from)
    let diff = real(to) - base
    if (diff > N / 2) diff -= N
    if (diff < -N / 2) diff += N
    return base + diff
  }

  private armAutoplay() {
    window.clearTimeout(this.playTimer)
    this.progress = 0
    if (this.reduced || this.mode !== 'home' || this.rt.rc > 0.02) {
      this.playing = false
      return
    }
    this.playing = true
    const started = performance.now()
    const tick = () => {
      if (!this.playing || !this.alive) return
      this.progress = Math.min(1, (performance.now() - started) / 5000)
      const bar = this.root.querySelector<HTMLElement>('.fw-ind__bar')
      if (bar) bar.style.transform = `scaleY(${this.progress})`
      if (this.progress >= 1) {
        this.playing = false
        this.gotoIdx(this.rt.int + 1)
        return
      }
      this.playTimer = window.setTimeout(tick, 40)
    }
    tick()
  }

  private paintBg(hex: string, slow: boolean) {
    const [r, g, b] = parseHex(hex)
    const apply = () => {
      const css = `rgb(${Math.round(this.color.r)}, ${Math.round(this.color.g)}, ${Math.round(this.color.b)})`
      const bg = this.root.querySelector<HTMLElement>('.fw-bg')
      if (bg) bg.style.background = css
      this.root.style.setProperty('--pbg', css)
    }
    if (this.reduced) {
      this.color.r = r
      this.color.g = g
      this.color.b = b
      apply()
      return
    }
    this.ctx.add(() => {
      gsap.to(this.color, {
        r,
        g,
        b,
        duration: slow ? 2.5 : 1,
        ease: slow ? 'power4.inOut' : 'none',
        onUpdate: apply,
      })
    })
  }

  private shiftColor(index: number, slow: boolean) {
    this.paintBg(ITEMS[index].page, slow)
  }

  private metrics() {
    const W = this.root.clientWidth || window.innerWidth
    const H = this.root.clientHeight || window.innerHeight
    const mobile = W <= 820 && H >= W
    const fs = mobile ? 0.118 * W : Math.round(Math.min(0.074 * W, 0.145 * H))
    const coeffWidth = mobile ? 1.5 : 1
    const cardW = mobile ? 0.78 * W : 0.36 * W
    const cardH = mobile ? cardW * 1.2675 : 0.64 * H
    const cardX = mobile ? 0.11 * W : (W - cardW) / 2
    return {
      W,
      H,
      mobile,
      fs,
      coeffWidth,
      cardW,
      cardH,
      cardX,
      dcx: mobile ? 0 : 0.1 * W,
      dcy: mobile ? -0.1 * H : 0,
    }
  }

  private place(obj: Obj, si: number, oi: number, n: number, m: ReturnType<Stage['metrics']>) {
    const crop = CROPS[ITEMS[si].sheet][obj.q]
    const w = m.cardW * (obj.w / 100)
    const h = w * (crop.h / crop.w)
    const pcx = m.cardX + (obj.l / 100) * m.cardW
    const pcy = (obj.t / 100) * m.cardH
    const home = m.mobile ? obj.m : obj.d
    let dx = m.mobile ? home[0] : 20 + 0.76 * home[0]
    let hy = (home[1] / 100) * m.H
    if (m.mobile) {
      const tt = m.H / 2 - 1.36 * m.fs - 0.04 * m.H
      if (obj.back) hy = Math.min(hy, tt - 0.95 * h)
      else hy = Math.max(hy, tt + 1.45 * m.fs)
    }
    const r = 1 - this.rt.rc
    const phx = (dx / 100) * m.W - pcx
    const phy = hy - pcy
    const dy = n * m.H * m.coeffWidth
    const ratioObj = obj.back ? lerp(0.005, 0.01, oi / 2) : lerp(0.02, 0.05, oi / 2)
    const mr = lerp(0.05, 1, this.rt.rc)
    const mouseX = -(this.mx - m.W / 2) * r
    const mouseY = -(this.my - m.H / 2) * r
    const md = this.md[si][oi]
    md.x += (mouseX * ratioObj - md.x) * mr
    md.y += (mouseY * ratioObj - md.y) * mr
    const x = pcx + phx * r + md.x
    const y = pcy + dy * obj.sp + phy * r + md.y
    const el = this.root.querySelector<HTMLElement>(`[data-obj="${si}-${oi}"]`)
    if (!el) return
    const visible = n > -1 && n < 1
    el.style.display = visible ? 'block' : 'none'
    if (!visible) return
    el.style.width = `${w}px`
    el.style.height = `${h}px`
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    el.style.zIndex = obj.back ? '2' : '4'
    const bs = w / (crop.w / 100)
    const sprite = el.querySelector<HTMLElement>('.fw-sp')
    if (sprite) {
      sprite.style.backgroundSize = `${bs}px ${bs}px`
      sprite.style.backgroundPosition = `${-(crop.x / 100) * bs}px ${-(crop.y / 100) * bs}px`
    }
    const shadow = el.querySelector<HTMLElement>('.fw-sh')
    if (shadow) {
      shadow.style.width = `${w * 0.62}px`
      shadow.style.height = `${w * 0.11}px`
      shadow.style.paddingTop = '0'
      const homeA = this.rt.alpha * (0.55 + 0.45 * r) * (obj.back ? 0.6 : 1)
      const cardA = obj.back ? 0.33 : 0.55
      shadow.style.opacity = String(lerp(homeA, cardA, this.rt.rc))
      if (m.mobile) shadow.style.transform = 'none'
      else if (r > 0) shadow.style.transform = `translateY(${0.05 * m.H * r}px)`
    }
  }

  private frame = () => {
    if (!this.alive) return
    this.raf = requestAnimationFrame(this.frame)
    if (!this.rt.trans) {
      const k = this.rt.drag ? 0.1 : 0.05
      const d = this.rt.goto - this.rt.smooth
      if (Math.abs(d) < 1e-5) this.rt.smooth = this.rt.goto
      else this.rt.smooth += d * k
    }
    if (!this.rt.trans && !this.rt.drag) {
      const next = real(Math.round(this.rt.smooth))
      if (next !== this.rt.int) {
        this.rt.int = next
        this.handlers.current.onIndex(next)
        this.shiftColor(next, false)
      }
    }
    const m = this.metrics()
    const r = 1 - this.rt.rc
    for (let si = 0; si < N; si++) {
      const n = wrapDelta(si - this.rt.smooth)
      ITEMS[si].objects.forEach((obj, oi) => this.place(obj, si, oi, n, m))
      const title = this.root.querySelector<HTMLElement>(`[data-title="${si}"]`)
      if (!title) continue
      const show = n > -1 && n < 1
      title.style.display = show ? 'block' : 'none'
      if (!show) continue
      const dy = n * m.H * m.coeffWidth
      const cx = (m.mobile ? 0.5 * m.W : 0.6 * m.W) + this.rt.rc * m.dcx
      const y = m.H / 2 - 1.36 * m.fs - (m.mobile ? 0.04 * m.H : 0) + this.rt.rc * m.dcy + dy
      title.style.fontSize = `${m.fs}px`
      title.style.left = `${cx}px`
      title.style.top = `${y}px`
      title.style.opacity = String(r * this.rt.alpha * Math.max(0, 1 - Math.abs(n)))
    }
    const card = this.root.querySelector<HTMLElement>('.fw-card')
    if (card) {
      const show = this.rt.rc > 0.001
      card.style.display = show ? 'block' : 'none'
      if (show) {
        const sx = lerp(m.W, m.cardW, this.rt.rc) / m.W
        const sy = lerp(m.H, m.cardH, this.rt.rc) / m.H
        card.style.transform = `translate3d(${m.cardX * this.rt.rc}px, 0, 0) scale(${sx}, ${sy})`
        const item = ITEMS[this.rt.int]
        card.style.background = mix(this.color, item.card, this.rt.rc)
      }
    }
    const ui = this.root.querySelector<HTMLElement>('.fw-homeui')
    if (ui) ui.style.opacity = String(r ** 3 * this.rt.alpha)
    const ind = this.root.querySelector<HTMLElement>('.fw-ind')
    if (ind) {
      const tabs = this.root.querySelectorAll<HTMLElement>('.fw-tab')
      const current = tabs[this.rt.int]
      const list = this.root.querySelector<HTMLElement>('.fw-tabs')
      if (current && list) {
        const top = current.offsetTop
        const h = current.offsetHeight
        ind.style.transform = `translateY(${top}px)`
        ind.style.height = `${Math.max(h, 8)}px`
      }
    }
  }
}

function mix(from: { r: number; g: number; b: number }, hex: string, t: number) {
  const [r, g, b] = parseHex(hex)
  const c = [from.r, from.g, from.b].map((v, i) => Math.round(v + ([r, g, b][i] - v) * t))
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`
}
