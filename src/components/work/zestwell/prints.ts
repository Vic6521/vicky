import { PROJECTS, type Project } from '../../../data/content'

/** 唯一的画作底图。通过 higgs 代理加载，响应头带 Access-Control-Allow-Origin: *。 */
export const SHEET_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261120_071134_02d2d6ba-ed91-4c3f-87c4-1354b61b5882.png&w=1744&q=85'

export const SHEET_W = 1744
export const SHEET_H = 2336

const COLS: [number, number][] = [
  [0, 575],
  [585, 1158],
  [1168, 1743],
]
const ROWS: [number, number][] = [
  [0, 769],
  [779, 1545],
  [1555, 2335],
]

export type Cell = { x: number; y: number; w: number; h: number }

/** 第 i 格（0–8）去掉四周 6px 白边后的裁切框，单位是底图像素。 */
export function cellOf(i: number): Cell {
  const col = i % 3
  const row = Math.floor(i / 3) % 3
  const [x0, x1] = COLS[col]
  const [y0, y1] = ROWS[row]
  return { x: x0 + 6, y: y0 + 6, w: x1 - x0 - 12, h: y1 - y0 - 12 }
}

/** DOM 裁切：元素宽 W、高 H 时的 background-size / background-position。 */
export function domCrop(cell: Cell, W: number, H: number) {
  const sx = W / cell.w
  const sy = H / cell.h
  return {
    backgroundImage: `url("${SHEET_URL}")`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: `${SHEET_W * sx}px ${SHEET_H * sy}px`,
    backgroundPosition: `${-cell.x * sx}px ${-cell.y * sy}px`,
  }
}

export type Theme = {
  index: number
  /** 墙面铭牌和卡片上的短标题 */
  short: string
  /** 作品页大标题 */
  title: string
  artist: string
  year: string
  kicker: string
  description: string
  highlights: string[]
  tags: string[]
  href?: string
  hrefLabel?: string
  media: Project['media']
  cell: Cell
}

const SHORT = ['灵枢', '兔小萌', '模型评测']
const YEARS = ['2025', '2025', '2025']

/**
 * 模板里的一个主题对应一个项目。
 * 走廊上仍按原模板挂满画（外墙 36、内墙 24），画面在这三个主题之间循环。
 */
export const THEMES: Theme[] = PROJECTS.map((project, i) => ({
  index: i,
  short: SHORT[i] ?? project.title.slice(0, 6),
  title: project.title,
  artist: '周蔚琳',
  year: YEARS[i] ?? '2025',
  kicker: project.kicker,
  description: project.summary,
  highlights: project.highlights,
  tags: project.tags,
  href: project.href,
  hrefLabel: project.hrefLabel,
  media: project.media,
  cell: cellOf(i),
}))

export const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Oswald:wght@200..700&display=swap'
