import * as THREE from 'three'
import { SHEET_URL, THEMES, type Cell } from './prints'

const R = 18
const RIN = 12.2
const H = 6.2
const PW = 1.36
const PH = (1.36 * 763) / 567
const PY = 1.95
const OUTER_N = 36
const INNER_N = 24

export type Phase = 'walk' | 'focus'

type Pose = { th: number; r: number; yaw: number; y: number; pitch: number }

type Rec = {
  index: number
  wall: 'outer' | 'inner'
  slot: number
  angle: number
  mesh: THREE.Mesh
  key: string
}

export type Handlers = {
  onPhase: (phase: Phase) => void
  onReady: () => void
  onPill: (point: { x: number; y: number } | null) => void
}

type Opts = {
  small: boolean
  reduced: boolean
  handlers: { current: Handlers }
}

const easeOutQuart = (t: number) => 1 - (1 - t) ** 4
const easeOutQuad = (t: number) => 1 - (1 - t) ** 2
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3
const expoOut = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

function nearAngle(target: number, current: number) {
  let a = target
  const tau = Math.PI * 2
  while (a - current > Math.PI) a -= tau
  while (current - a > Math.PI) a += tau
  return a
}

function walkBits(small: boolean) {
  return small
    ? { r: 15.4, yaw: -0.42, y: 1.9, pitch: -0.1 }
    : { r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 }
}

function focusBits(wall: 'outer' | 'inner', small: boolean) {
  if (wall === 'outer') {
    return small
      ? { r: R - 5.2, yaw: Math.PI / 2, y: PY - 1.05, pitch: 0 }
      : { r: R - 4.26, yaw: Math.PI / 2, y: PY - 0.52, pitch: 0 }
  }
  return small
    ? { r: RIN + 5.2, yaw: -Math.PI / 2, y: PY - 1.05, pitch: 0 }
    : { r: RIN + 4.26, yaw: -Math.PI / 2, y: PY - 0.52, pitch: 0 }
}

function verticalGradient(stops: [number, string][]) {
  const canvas = document.createElement('canvas')
  canvas.width = 4
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const g = ctx.createLinearGradient(0, 0, 0, 256)
  for (const [p, color] of stops) g.addColorStop(p, color)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 4, 256)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function radialTexture(
  size: number,
  inner: number,
  stops: [number, string][],
) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const c = size / 2
  const g = ctx.createRadialGradient(c, c, inner, c, c, c)
  for (const [p, color] of stops) g.addColorStop(p, color)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function cropTexture(base: THREE.Texture, cell: Cell, aniso: number) {
  const tex = base.clone()
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = aniso
  tex.wrapS = THREE.ClampToEdgeWrapping
  tex.wrapT = THREE.ClampToEdgeWrapping
  tex.repeat.set(cell.w / 1744, cell.h / 2336)
  tex.offset.set(cell.x / 1744, 1 - (cell.y + cell.h) / 2336)
  tex.needsUpdate = true
  return tex
}

function paintLabel(themeIndex: number) {
  const theme = THEMES[themeIndex]
  const canvas = document.createElement('canvas')
  canvas.width = 1280
  canvas.height = 520
  const ctx = canvas.getContext('2d')!
  ctx.scale(2, 2)
  ctx.clearRect(0, 0, 640, 260)
  ctx.fillStyle = '#3A3550'
  ctx.textBaseline = 'alphabetic'
  const artistFont = (size: number) => `500 ${size}px "Noto Serif SC", "Newsreader", serif`
  let size = 58
  ctx.font = artistFont(size)
  while (ctx.measureText(theme.artist).width > 580 && size > 22) {
    size -= 2
    ctx.font = artistFont(size)
  }
  ctx.fillText(theme.artist, 30, 82)

  const titleFont = (s: number) => `italic 400 ${s}px "Noto Serif SC", "Newsreader", serif`
  size = 54
  ctx.font = titleFont(size)
  while (ctx.measureText(theme.short).width > 580 && size > 22) {
    size -= 2
    ctx.font = titleFont(size)
  }
  ctx.fillText(theme.short, 30, 150)

  ctx.globalAlpha = 0.7
  ctx.font = '400 30px "DM Mono", ui-monospace, monospace'
  ctx.fillText(`${theme.year}  ·  0${theme.index + 1}`, 30, 215)
  ctx.globalAlpha = 1

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

/**
 * 环形走廊。墙和画都不动，只有相机沿圆环走。
 * 一个主题（THEMES 的一项）就是一个项目，沿两侧墙壁重复悬挂。
 */
export class GalleryWorld {
  focusIndexValue: number | null = null

  private host: HTMLElement
  private opts: Opts
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera: THREE.PerspectiveCamera
  private clock = new THREE.Clock()
  private raycaster = new THREE.Raycaster()
  private pointer = new THREE.Vector2()
  private recs: Rec[] = []
  private disposables: { dispose: () => void }[] = []
  private labelTextures: THREE.CanvasTexture[] = []
  private sheet: THREE.Texture | null = null
  private sheetDone = false
  private fontsDone = false
  private booted = false
  private raf = 0
  private small: boolean
  private reduced: boolean

  private th = 0
  private r = 15.6
  private yaw = -0.3
  private y = 1.92
  private pitch = -0.12
  private targetTh = 0
  private mode: 'boot' | 'intro' | 'walk' | 'glide' | 'focus' = 'boot'
  private glideKind: 'focus' | 'walk' = 'focus'
  private glideT = 0
  private glideDur = 0.95
  private from: Pose = { th: 0, r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 }
  private to: Pose = { th: 0, r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 }
  private introT = 0
  private introFromTh = 0
  private introFromR = 15.25

  private tracking = false
  private moved = false
  private downX = 0
  private downY = 0
  private downTh = 0
  private suppressDrag = false
  private focusRec: Rec | null = null

  constructor(host: HTMLElement, opts: Opts) {
    this.host = host
    this.opts = opts
    this.small = opts.small
    this.reduced = opts.reduced

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.NoToneMapping
    this.renderer.setClearColor(0xfff9ec, 1)
    const canvas = this.renderer.domElement
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.display = 'block'
    canvas.style.transition = 'opacity 0.3s'
    host.appendChild(canvas)

    this.scene.background = new THREE.Color(0xfff9ec)
    this.scene.fog = new THREE.Fog(0xfff9ec, 10, 46)
    this.scene.add(new THREE.HemisphereLight(0xfffdf6, 0xe9cfa6, 1.55))
    this.scene.add(new THREE.AmbientLight(0xfff6e6, 0.55))

    this.camera = new THREE.PerspectiveCamera(56, 1, 0.05, 100)
    this.holdIntroStart()
    this.resize()
    this.buildRoom()
    this.load()
    this.raf = requestAnimationFrame(this.frame)
  }

  setSmall(small: boolean) {
    this.small = small
    if (this.mode === 'walk' || this.mode === 'boot') this.holdWalkBits()
  }

  setReduced(reduced: boolean) {
    this.reduced = reduced
  }

  resize() {
    const w = this.host.clientWidth || window.innerWidth
    const h = this.host.clientHeight || window.innerHeight
    if (!w || !h) return
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.fov = w >= h ? 56 : 70
    this.camera.updateProjectionMatrix()
  }

  dispose() {
    cancelAnimationFrame(this.raf)
    this.renderer.dispose()
    this.renderer.domElement.remove()
    for (const item of this.disposables) item.dispose()
    this.sheet?.dispose()
  }

  wheel(deltaY: number, deltaMode: number) {
    if (this.inFocus()) {
      this.stepBack()
      return
    }
    if (this.mode === 'intro' || this.mode === 'boot') {
      this.mode = 'walk'
      this.targetTh = this.th
    }
    let dy = deltaY
    if (deltaMode === 1) dy *= 33
    else if (deltaMode === 2) dy *= 800
    this.targetTh += -dy * 0.0016
  }

  pointerDown(x: number, y: number) {
    this.tracking = true
    this.moved = false
    this.suppressDrag = false
    this.downX = x
    this.downY = y
    this.downTh = this.targetTh
  }

  pointerMove(x: number, y: number): Rec | null {
    if (this.tracking) {
      const dx = x - this.downX
      const dy = y - this.downY
      if (!this.moved && Math.hypot(dx, dy) >= 6) {
        this.moved = true
        if (this.inFocus()) {
          this.stepBack()
          this.suppressDrag = true
        } else if (this.mode === 'intro' || this.mode === 'boot') {
          this.mode = 'walk'
          this.downTh = this.th
          this.targetTh = this.th
        }
      }
      if (this.moved && !this.suppressDrag) {
        const dom = Math.abs(dx) > Math.abs(dy) ? dx : dy
        const k = this.small ? 0.0042 : 0.0022
        this.targetTh = this.downTh + dom * k
      }
    }
    return this.pick(x, y)
  }

  pointerUp(x: number, y: number): 'open' | 'focus' | 'back' | 'none' {
    if (!this.tracking) return 'none'
    this.tracking = false
    if (this.moved) return 'none'
    const hit = this.pick(x, y)
    if (!hit) {
      if (this.inFocus()) {
        this.stepBack()
        return 'back'
      }
      return 'none'
    }
    if (this.mode === 'focus' && this.focusRec?.key === hit.key) return 'open'
    this.glideToPrint(hit)
    return 'focus'
  }

  snap(dir: 1 | -1) {
    if (this.inFocus()) {
      this.stepBack()
      return
    }
    if (this.mode === 'intro' || this.mode === 'boot') {
      this.mode = 'walk'
      this.targetTh = this.th
    }
    const step = (Math.PI * 2) / OUTER_N
    const D = this.D
    this.targetTh = (Math.round((this.targetTh - D) / step) - dir) * step + D
  }

  stepBack() {
    const bits = walkBits(this.small)
    const th = this.th + this.D
    this.targetTh = th
    this.focusRec = null
    this.glide({ th, ...bits }, 'walk')
    this.opts.handlers.current.onPhase('walk')
  }

  /** 回到当前角度附近、同一项目的外墙那一幅，并滑过去看它。 */
  focusIndex(index: number) {
    let best: Rec | null = null
    let bestD = Infinity
    for (const rec of this.recs) {
      if (rec.wall !== 'outer' || rec.index !== index) continue
      const a = nearAngle(rec.angle, this.th)
      const d = Math.abs(a - this.th)
      if (d < bestD) {
        bestD = d
        best = rec
      }
    }
    if (best) this.glideToPrint(best)
  }

  screenRect(): DOMRect | null {
    if (!this.focusRec) return null
    return this.project(this.focusRec.mesh)
  }

  focusedKey() {
    return this.focusRec?.key ?? null
  }

  private get D() {
    const step = (Math.PI * 2) / OUTER_N
    return this.small ? 0.14 + 0.9 * step : 0.14
  }

  private inFocus() {
    return this.mode === 'focus' || (this.mode === 'glide' && this.glideKind === 'focus')
  }

  private holdIntroStart() {
    const bits = walkBits(this.small)
    this.th = this.D + 0.16
    this.targetTh = this.D
    this.r = bits.r - 0.35
    this.yaw = bits.yaw
    this.y = bits.y
    this.pitch = bits.pitch
  }

  private holdWalkBits() {
    const bits = walkBits(this.small)
    this.r = bits.r
    this.yaw = bits.yaw
    this.y = bits.y
    this.pitch = bits.pitch
  }

  private glideToPrint(rec: Rec) {
    const bits = focusBits(rec.wall, this.small)
    const th = nearAngle(rec.angle, this.th)
    this.focusRec = rec
    this.focusIndexValue = rec.index
    this.glide({ th, ...bits }, 'focus')
    this.opts.handlers.current.onPhase('focus')
  }

  private glide(to: Pose, kind: 'focus' | 'walk') {
    this.from = { th: this.th, r: this.r, yaw: this.yaw, y: this.y, pitch: this.pitch }
    this.to = to
    this.glideT = 0
    this.glideDur = this.reduced ? 0 : 0.95
    this.glideKind = kind
    this.mode = 'glide'
  }

  private load() {
    const loader = new THREE.TextureLoader()
    loader.setCrossOrigin('anonymous')
    loader.load(
      SHEET_URL,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace
        tex.anisotropy = this.renderer.capabilities.getMaxAnisotropy()
        this.sheet = tex
        this.sheetDone = true
        if (this.booted) this.applySheet()
        this.tryBoot()
      },
      undefined,
      () => {
        this.sheetDone = true
        this.tryBoot()
      },
    )
    const faces = [
      '500 58px "Newsreader"',
      'italic 400 54px "Newsreader"',
      '400 30px "DM Mono"',
      '500 58px "Noto Serif SC"',
      '600 40px "Oswald"',
    ]
    Promise.all(faces.map((f) => document.fonts.load(f).catch(() => undefined)))
      .then(() => {
        this.fontsDone = true
        if (this.booted) this.redrawLabels()
        this.tryBoot()
      })
      .catch(() => {
        this.fontsDone = true
        this.tryBoot()
      })
    window.setTimeout(() => this.tryBoot(true), 4000)
  }

  private tryBoot(force = false) {
    if (this.booted) return
    if (!force && (!this.sheetDone || !this.fontsDone)) return
    this.booted = true
    this.buildPrints()
    this.introFromTh = this.D + 0.16
    this.introFromR = walkBits(this.small).r - 0.35
    this.th = this.introFromTh
    this.r = this.introFromR
    this.targetTh = this.D
    this.introT = 0
    this.mode = this.reduced ? 'walk' : 'intro'
    if (this.reduced) {
      const bits = walkBits(this.small)
      this.th = this.D
      this.r = bits.r
      this.yaw = bits.yaw
      this.y = bits.y
      this.pitch = bits.pitch
    }
    this.opts.handlers.current.onReady()
  }

  private buildRoom() {
    const outerMap = verticalGradient([
      [0, '#F5EBD8'],
      [0.2, '#FBF3E3'],
      [0.6, '#FBF3E3'],
      [0.86, '#F8EDD9'],
      [1, '#EFDFC4'],
    ])
    const innerMap = verticalGradient([
      [0, '#F7EEDD'],
      [0.3, '#FFFAF0'],
      [0.8, '#FDF5E6'],
      [1, '#F1E1C6'],
    ])
    const floorMap = radialTexture(1024, 512 * (RIN / R), [
      [0, '#EDD6B0'],
      [0.55, '#F3E1C3'],
      [1, '#EFDAB8'],
    ])
    this.disposables.push(outerMap, innerMap, floorMap)

    const outer = new THREE.Mesh(
      new THREE.CylinderGeometry(R, R, H, 160, 1, true),
      new THREE.MeshBasicMaterial({ map: outerMap, side: THREE.BackSide }),
    )
    outer.position.y = H / 2
    const inner = new THREE.Mesh(
      new THREE.CylinderGeometry(RIN, RIN, H, 120, 1, true),
      new THREE.MeshBasicMaterial({ map: innerMap, side: THREE.FrontSide }),
    )
    inner.position.y = H / 2
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(R, 160),
      new THREE.MeshBasicMaterial({ map: floorMap }),
    )
    floor.rotation.x = -Math.PI / 2
    const ceiling = new THREE.Mesh(
      new THREE.CircleGeometry(R, 160),
      new THREE.MeshBasicMaterial({ color: 0xfaf1e0, side: THREE.BackSide }),
    )
    ceiling.rotation.x = -Math.PI / 2
    ceiling.position.y = H
    this.scene.add(outer, inner, floor, ceiling)
    this.disposables.push(
      outer.geometry,
      inner.geometry,
      floor.geometry,
      ceiling.geometry,
      outer.material,
      inner.material,
      floor.material,
      ceiling.material,
    )
  }

  private buildPrints() {
    if (this.recs.length) return
    const count = THEMES.length
    const aniso = this.renderer.capabilities.getMaxAnisotropy()
    const haloTex = radialTexture(256, 0, [
      [0, 'rgba(255,255,255,.95)'],
      [0.35, 'rgba(255,255,255,.95)'],
      [1, 'rgba(255,255,255,0)'],
    ])
    const shadowTex = radialTexture(256, 0, [
      [0, 'rgba(120,90,50,.28)'],
      [0.25, 'rgba(120,90,50,.28)'],
      [1, 'rgba(120,90,50,0)'],
    ])
    this.disposables.push(haloTex, shadowTex)
    const haloMat = new THREE.MeshBasicMaterial({
      map: haloTex,
      transparent: true,
      depthWrite: false,
      fog: true,
    })
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    })
    const frameMat = new THREE.MeshBasicMaterial({ color: 0xd3aa72 })
    this.disposables.push(haloMat, shadowMat, frameMat)

    const printGeo = new THREE.PlaneGeometry(PW, PH)
    const haloGeo = new THREE.PlaneGeometry(PW * 2.1, PH * 1.75)
    const shadowGeo = new THREE.PlaneGeometry(PW * 1.25, PH * 1.18)
    const frameGeo = new THREE.BoxGeometry(PW + 0.07, PH + 0.07, 0.06)
    const labelGeo = new THREE.PlaneGeometry(0.92, 0.92 * (260 / 640))
    this.disposables.push(printGeo, haloGeo, shadowGeo, frameGeo, labelGeo)

    const printMats: THREE.MeshBasicMaterial[] = []
    const labelMats: THREE.MeshBasicMaterial[] = []
    for (let i = 0; i < count; i++) {
      const map = this.sheet ? cropTexture(this.sheet, THEMES[i].cell, aniso) : null
      if (map) this.disposables.push(map)
      const mat = new THREE.MeshBasicMaterial({
        map: map ?? undefined,
        color: map ? 0xffffff : 0xf3e6d0,
      })
      printMats.push(mat)
      const labelTex = paintLabel(i)
      this.labelTextures.push(labelTex)
      const labelMat = new THREE.MeshBasicMaterial({
        map: labelTex,
        transparent: true,
        depthWrite: false,
        alphaTest: 0.04,
      })
      labelMats.push(labelMat)
      this.disposables.push(mat, labelTex, labelMat)
    }

    const add = (wall: 'outer' | 'inner', slot: number, angle: number, index: number) => {
      const group = new THREE.Group()
      const rad = wall === 'outer' ? 17.98 : 12.22
      group.position.set(Math.cos(angle) * rad, 0, Math.sin(angle) * rad)
      this.scene.add(group)
      if (wall === 'outer') group.lookAt(0, 0, 0)
      else group.lookAt(group.position.x * 2, 0, group.position.z * 2)

      const halo = new THREE.Mesh(haloGeo, haloMat)
      halo.position.set(0, PY + 0.05, 0.005)
      const shadow = new THREE.Mesh(shadowGeo, shadowMat)
      shadow.position.set(0.05, PY - 0.06, 0.01)
      const frame = new THREE.Mesh(frameGeo, frameMat)
      frame.position.set(0, PY, 0.045)
      const print = new THREE.Mesh(printGeo, printMats[index])
      print.position.set(0, PY, 0.077)
      const label = new THREE.Mesh(labelGeo, labelMats[index])
      label.position.set(-PW / 2 + 0.46, PY - PH / 2 - 0.42, 0.02)
      group.add(halo, shadow, frame, print, label)

      this.recs.push({
        index,
        wall,
        slot,
        angle,
        mesh: print,
        key: `${wall}:${slot}`,
      })
    }

    for (let s = 0; s < OUTER_N; s++) add('outer', s, (s * Math.PI * 2) / OUTER_N, s % count)
    for (let k = 0; k < INNER_N; k++) {
      add('inner', k, ((k + 0.5) * Math.PI * 2) / INNER_N, (k + 4) % count)
    }
  }

  private applySheet() {
    if (!this.sheet || !this.recs.length) return
    const aniso = this.renderer.capabilities.getMaxAnisotropy()
    const seen = new Set<number>()
    for (const rec of this.recs) {
      if (seen.has(rec.index)) continue
      seen.add(rec.index)
      const mat = rec.mesh.material as THREE.MeshBasicMaterial
      const map = cropTexture(this.sheet, THEMES[rec.index].cell, aniso)
      this.disposables.push(map)
      mat.map = map
      mat.color.set(0xffffff)
      mat.needsUpdate = true
    }
  }

  private redrawLabels() {
    for (let i = 0; i < this.labelTextures.length; i++) {
      const next = paintLabel(i)
      const prev = this.labelTextures[i]
      const image = next.image as HTMLCanvasElement
      const ctx = (prev.image as HTMLCanvasElement).getContext('2d')!
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, image.width, image.height)
      ctx.drawImage(image, 0, 0)
      prev.needsUpdate = true
      next.dispose()
    }
  }

  private pick(x: number, y: number): Rec | null {
    const rect = this.renderer.domElement.getBoundingClientRect()
    if (!rect.width || !rect.height) return null
    this.pointer.x = ((x - rect.left) / rect.width) * 2 - 1
    this.pointer.y = -((y - rect.top) / rect.height) * 2 + 1
    this.raycaster.setFromCamera(this.pointer, this.camera)
    const hits = this.raycaster.intersectObjects(
      this.recs.map((r) => r.mesh),
      false,
    )
    if (!hits.length) return null
    return this.recs.find((r) => r.mesh === hits[0].object) ?? null
  }

  private project(mesh: THREE.Mesh): DOMRect {
    mesh.updateWorldMatrix(true, false)
    const w = PW / 2
    const h = PH / 2
    const rect = this.renderer.domElement.getBoundingClientRect()
    let minX = Infinity
    let minY = Infinity
    let maxX = -Infinity
    let maxY = -Infinity
    const v = new THREE.Vector3()
    for (const [sx, sy] of [
      [-w, -h],
      [w, -h],
      [w, h],
      [-w, h],
    ] as const) {
      v.set(sx, sy, 0).applyMatrix4(mesh.matrixWorld).project(this.camera)
      const px = (v.x * 0.5 + 0.5) * rect.width + rect.left
      const py = (-v.y * 0.5 + 0.5) * rect.height + rect.top
      minX = Math.min(minX, px)
      maxX = Math.max(maxX, px)
      minY = Math.min(minY, py)
      maxY = Math.max(maxY, py)
    }
    return new DOMRect(minX, minY, maxX - minX, maxY - minY)
  }

  private point55(mesh: THREE.Mesh) {
    const rect = this.project(mesh)
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.55 }
  }

  private applyCamera() {
    const x = this.r * Math.cos(this.th)
    const z = this.r * Math.sin(this.th)
    this.camera.position.set(x, this.y, z)
    const tx = Math.sin(this.th)
    const tz = -Math.cos(this.th)
    const nx = Math.cos(this.th)
    const nz = Math.sin(this.th)
    const cy = Math.cos(this.yaw)
    const sy = Math.sin(this.yaw)
    this.camera.up.set(0, 1, 0)
    this.camera.lookAt(x + cy * tx + sy * nx, this.y + this.pitch, z + cy * tz + sy * nz)
  }

  private frame = () => {
    this.raf = requestAnimationFrame(this.frame)
    const dt = Math.min(0.05, this.clock.getDelta())
    if (this.mode === 'intro') {
      this.introT += dt
      const dur = this.reduced ? 0 : 1.4
      const t = dur <= 0 ? 1 : Math.min(1, this.introT / dur)
      const e = this.reduced ? 1 : expoOut(t)
      const bits = walkBits(this.small)
      this.th = lerp(this.introFromTh, this.D, e)
      this.r = lerp(this.introFromR, bits.r, e)
      this.yaw = bits.yaw
      this.y = bits.y
      this.pitch = bits.pitch
      if (t >= 1) {
        this.mode = 'walk'
        this.targetTh = this.th
      }
    } else if (this.mode === 'glide') {
      this.glideT += dt
      const t = this.glideDur <= 0 ? 1 : Math.min(1, this.glideT / this.glideDur)
      this.th = lerp(this.from.th, this.to.th, easeOutQuart(t))
      this.yaw = lerp(this.from.yaw, this.to.yaw, easeOutQuad(t))
      this.r = lerp(this.from.r, this.to.r, easeOutCubic(t))
      this.y = lerp(this.from.y, this.to.y, easeOutCubic(t))
      this.pitch = lerp(this.from.pitch, this.to.pitch, easeOutCubic(t))
      if (t >= 1) {
        if (this.glideKind === 'walk') {
          this.mode = 'walk'
          this.targetTh = this.th
          this.focusRec = null
        } else {
          this.mode = 'focus'
        }
      }
    } else if (this.mode === 'walk') {
      const bits = walkBits(this.small)
      if (this.reduced) this.th = this.targetTh
      else this.th += (this.targetTh - this.th) * (1 - Math.exp(-dt / 0.36))
      this.r = bits.r
      this.yaw = bits.yaw
      this.y = bits.y
      this.pitch = bits.pitch
    }
    this.applyCamera()
    this.renderer.render(this.scene, this.camera)
    if (this.small) {
      const point = this.mode === 'focus' && this.focusRec ? this.point55(this.focusRec.mesh) : null
      this.opts.handlers.current.onPill(point)
    }
  }
}
