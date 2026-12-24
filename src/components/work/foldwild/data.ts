import { PROJECTS, type Project } from '../../../data/content'

export const SHEETS = {
  s1: '/foldwild/s1.webp',
  s2: '/foldwild/s2.webp',
  s3: '/foldwild/s3.webp',
  s4: '/foldwild/s4.webp',
  s5: '/foldwild/s5.webp',
} as const

export type SheetId = keyof typeof SHEETS

/** 裁切框，单位是整张贴图的百分比。 */
export type Crop = { x: number; y: number; w: number; h: number }

export const CROPS: Record<SheetId, Crop[]> = {
  s1: [
    { x: 9.18, y: 8.79, w: 39.06, h: 33.98 },
    { x: 63.09, y: 11.72, w: 25.2, h: 31.84 },
    { x: 14.06, y: 63.09, w: 25.59, h: 18.36 },
    { x: 63.48, y: 63.09, w: 18.55, h: 19.14 },
  ],
  s2: [
    { x: 10.94, y: 8.79, w: 26.37, h: 37.89 },
    { x: 53.91, y: 16.99, w: 40.63, h: 31.45 },
    { x: 14.45, y: 58.79, w: 24.02, h: 25.59 },
    { x: 58.59, y: 62.5, w: 25.98, h: 22.07 },
  ],
  s3: [
    { x: 12.11, y: 3.91, w: 26.56, h: 41.8 },
    { x: 58.01, y: 13.09, w: 35.35, h: 28.91 },
    { x: 12.89, y: 54.1, w: 25.98, h: 35.74 },
    { x: 58.01, y: 63.67, w: 33.59, h: 21.68 },
  ],
  s4: [
    { x: 4.3, y: 5.86, w: 42.77, h: 39.65 },
    { x: 55.08, y: 10.94, w: 38.28, h: 33.59 },
    { x: 13.09, y: 60.16, w: 28.32, h: 25.2 },
    { x: 60.35, y: 58.98, w: 24.22, h: 30.08 },
  ],
  s5: [
    { x: 6.25, y: 10.35, w: 39.06, h: 28.52 },
    { x: 59.96, y: 7.62, w: 29.88, h: 33.2 },
    { x: 16.21, y: 57.23, w: 25, h: 28.71 },
  ],
}

export type Obj = {
  q: number
  back?: boolean
  l: number
  t: number
  w: number
  d: [number, number]
  m: [number, number]
  sp: number
}

export type ItemLink = { href: string; label: string }

export type Preface = {
  kicker: string
  title: string
  summary: string
  media: Project['media']
  link: ItemLink
}

export type ProcessStep = { name: string; note: string }
export type ProcessBlog = { href: string; title: string; stage: string }

export type Item = {
  id: string
  tab: string
  lines: [string, string]
  sheet: SheetId
  page: string
  card: string
  floatQ: number
  objects: Obj[]
  project: Project
  links?: ItemLink[]
  preface?: Preface
  steps?: ProcessStep[]
  blogs?: ProcessBlog[]
  showMap?: boolean
  /** 嵌在详情页里的完整作品网页，相对站点根路径 */
  site?: string
}

const project = (no: string) => PROJECTS.find((p) => p.no === no)!

/** 和个人技能卡片同一套底色，卡片再淡一档，方便纸艺物件落在上面。 */
const SKILL_COLORS = [
  { page: '#E0F0FF', card: '#F3F9FF' },
  { page: '#F5D7B0', card: '#FAEBD6' },
  { page: '#FFFFFF', card: '#F4F5F7' },
  { page: '#FFE0E6', card: '#FFF3F6' },
  { page: '#E0F0FF', card: '#F3F9FF' },
] as const

const helix: Project = {
  no: '04',
  kicker: '软件工程实践 · 认知级学习规划',
  title: '历阶 · Helix——面向自学者的认知级关系型AI学习规划与FSRS复习调度',
  summary:
    '这是软件工程实践的完整项目：选题、需求分析与原型设计、数据库设计与系统设计、Alpha 冲刺、Beta 冲刺。面向自己安排学习的人，把一句模糊目标收成今天排得下的下一级，并用读得到的资料和复习日撑住这一级。',
  highlights: [
    '课程流程：选题，需求分析与原型设计，数据库设计与系统设计，Alpha 冲刺，Beta 冲刺。日期、复习日和解锁只由服务端计算。',
    '项目背景：直接让对话模型写学习清单，常见结果是顺序倒过来、夹着打不开的网址、几门计划挤在同一天，下次打开也不记得上一页是还熟还是还糊。',
    '产品设计：对照通用对话助手、Anki 和 Notion，定位为「可核对的学习阶梯」。3D 自习室四个热区进入今日看板、我的任务、认知天梯、甘特，四页共用同一份计划。',
    '技术成果：规划、出题与偏好判断使用阿里云百炼 qwen-flash。材料文本检索采用博查 Web Search 与智谱 search_std 双引擎并行，链接只来自检索结果。单次检索超时 10 秒，正文并行不超过 4 篇、总预算 24 秒，目标凑满 6 篇已核验材料。',
    '检索核验：候选经去重、5 秒存活检查和正文读入后才进入方案。读入成功要求不少于 200 字且至少 2 段；无密钥时降级为检索词，不编造链接。',
    '架构决策：日期、复习日和解锁只由服务端计算，带复习日的改期请求直接返回 400。记忆曾用百炼 text-embedding-v3（1024 维），因数据库无向量扩展改为一张可查看、可修改、可删除的表。3D 资源从约 113MB 压到约 9.6MB，体积减少约 91%，2 Mbit/s 下外壳先开、家具最多同时下载 2 个。',
  ],
  tags: ['qwen-flash', 'FSRS', '双引擎检索', '3D 自习室'],
  media: [
    { src: '/mine/helix.jpg', alt: '历阶 Helix 学习规划界面', kind: 'image' },
    { src: '/mine/helix-demo.mp4', alt: '历阶 Helix 演示', kind: 'video' },
  ],
}

const spectra: Project = {
  no: '05',
  kicker: '顶会论文热词光谱',
  title: 'Spectra',
  summary:
    '面向想靠顶会论文入门的人，把 CVPR、ICCV、ECCV 在 2022–2026 年的研究热点收成可以点、可以比的热词光谱。',
  highlights: [
    '项目背景：三大会每年录取以千计，CVPR 2025 投稿 13008 篇、录取 2878 篇。入门者缺少热门方向的压缩视图，只看单年词频还会把长期热点和当年新方向混在一起。',
    '产品设计：对照 CVF 全文浏览、DBLP 书目和直接向对话模型提问，做成采集、论文库、Top 10、关键词图谱和多年走势。首页同屏给出 Top 10 与图谱，点词打开相关论文。',
    '技术成果：热度按 heat = freq × (1 + 0.5 × growth) 计算。标题或作者关键词计 1，摘要再命中加 0.4；增长率取 2025–2026 相对 2022–2024，截断在 [-1, 3]。图谱展示 12 个词。近义词归入人工词表，例如 3dgs 与 gaussian splatting 都记为 3D Gaussian Splatting。',
    '检索链路：书目走 DBLP Search API，摘要和会议优先 arXiv Atom（超时 8 秒），OpenAlex 与 Crossref 补缺。摘要短于 40 字继续向下补；arXiv 的 comment 能对应三大会时，用它覆盖错误会议。原文链接优先 CVF、ECVA、arXiv。',
    '架构决策：Vue 3、Flask、SQLite，gunicorn 在同一端口提供页面和 /api。关键词用三圈轨道摆放。查询未命中跳到采集页，预览后再写入。线上示意库为论文 48 篇、关键词 18 个。',
  ],
  tags: ['Vue 3', 'Flask', 'CVPR', 'ICCV', 'ECCV'],
  href: 'https://bbs.csdn.net/topics/620532397?spm=1001.2014.3001.6377',
  hrefLabel: '阅读博客',
  media: [{ src: '/mine/spectra.jpg', alt: 'Spectra 顶会热词光谱', kind: 'image' }],
}

/** 五个项目。底色按个人技能卡片的蓝、杏、白、粉循环。 */
export const ITEMS: Item[] = [
  {
    id: 'tutu',
    tab: '产品策划实习',
    lines: ['产品策划', '实习'],
    sheet: 's1',
    page: SKILL_COLORS[0].page,
    card: SKILL_COLORS[0].card,
    floatQ: 3,
    objects: [
      { q: 1, back: true, l: 50, t: 8, w: 27, d: [23, 13], m: [33, 23], sp: 0.9 },
      { q: 0, l: 2, t: 40, w: 43, d: [7, 41], m: [2, 51], sp: 1.1 },
      { q: 2, l: 60, t: 46, w: 31, d: [70, 45], m: [62, 55], sp: 1.2 },
    ],
    project: project('02'),
  },
  {
    id: 'lingshu',
    tab: '全栈开发APP',
    lines: ['全栈开发', 'APP'],
    site: 'lingshu/index.html',
    sheet: 's2',
    page: SKILL_COLORS[1].page,
    card: SKILL_COLORS[1].card,
    floatQ: 3,
    objects: [
      { q: 0, back: true, l: 16, t: 3, w: 27, d: [19, 9], m: [10, 21], sp: 0.9 },
      { q: 2, l: 6, t: 46, w: 28, d: [11, 47], m: [4, 53], sp: 1.1 },
      { q: 1, l: 50, t: 38, w: 47, d: [64, 41], m: [46, 54], sp: 1.25 },
    ],
    project: project('01'),
  },
  {
    id: 'eval',
    tab: '模型评测',
    lines: ['模型', '评测'],
    sheet: 's4',
    page: SKILL_COLORS[2].page,
    card: SKILL_COLORS[2].card,
    floatQ: 3,
    objects: [
      { q: 0, back: true, l: 36, t: 1, w: 44, d: [24, 7], m: [14, 20], sp: 0.9 },
      { q: 2, l: 6, t: 46, w: 30, d: [11, 46], m: [4, 52], sp: 1.1 },
      { q: 1, l: 56, t: 42, w: 40, d: [67, 43], m: [56, 56], sp: 1.3 },
    ],
    project: project('03'),
    preface: {
      kicker: '软件工程实践 · 大模型评测',
      title: '历阶——大模型评测作业',
      summary:
        '同一套任务上对比 GLM-5.3-Flash 和 Qwen3.8-Max。总分 95.77 对 93.46，差 2.31 分，大约 2.4%；这 2.31 分里有 1.70 分来自成本与延迟。七个维度按各自满分折到 100，雷达只画出 60 到 100，方便看出差距。18 次运行的分差主要来自过程，最终推荐几乎都落在开跑前就定下的合理集合里。GLM 平均 5.01 万 token、176 秒，Qwen 平均 5.44 万 token、261 秒。',
      media: [
        { src: '/mine/eval-radar.png', alt: '七个评测维度的归一化得分对比', kind: 'image' },
        { src: '/mine/eval-gap.png', alt: '总分差与各维度贡献', kind: 'image' },
        { src: '/mine/eval-runs.png', alt: '18 次运行的逐次得分', kind: 'image' },
        { src: '/mine/eval-cost.png', alt: '18 次运行的成本与延迟', kind: 'image' },
      ],
      link: {
        href: 'https://bbs.csdn.net/topics/620587606?spm=1001.2014.3001.6377',
        label: '历阶——大模型评测作业',
      },
    },
  },
  {
    id: 'helix',
    tab: '历阶 Helix',
    lines: ['历阶', 'Helix'],
    sheet: 's3',
    page: SKILL_COLORS[3].page,
    card: SKILL_COLORS[3].card,
    floatQ: 3,
    objects: [
      { q: 0, back: true, l: 46, t: 3, w: 28, d: [22, 10], m: [30, 20], sp: 0.9 },
      { q: 2, l: 4, t: 42, w: 29, d: [7, 44], m: [3, 52], sp: 1.1 },
      { q: 1, l: 58, t: 42, w: 38, d: [68, 43], m: [58, 55], sp: 1.2 },
    ],
    project: helix,
    showMap: true,
    steps: [
      { name: '选题', note: '课程是软件工程实践。题目定为历阶 · Helix，做一条能核对的学习阶梯。' },
      { name: '需求分析与原型设计', note: '对照对话助手、Anki 和 Notion，定下四个共用同一份计划的视图。' },
      { name: '数据库设计与系统设计', note: '四层结构。日期、复习日和解锁只允许服务端改。' },
      { name: 'Alpha 冲刺', note: '七天把四个热区、模型、检索、正文和 FSRS 接到能演示。' },
      { name: 'Beta 冲刺', note: '补上 3D 门厅、账号隔离和公网部署，让真实用户走通主路径。' },
    ],
    blogs: [
      {
        href: 'https://bbs.csdn.net/topics/620564025?spm=1001.2014.3001.6377',
        title: '历阶——项目系统设计与数据库设计',
        stage: '数据库设计与系统设计',
      },
      {
        href: 'https://bbs.csdn.net/topics/620571903?spm=1001.2014.3001.6377',
        title: '历阶--置顶集合随笔',
        stage: 'Alpha 冲刺',
      },
      {
        href: 'https://bbs.csdn.net/topics/620621362?spm=1001.2014.3001.6377',
        title: '历阶 Helix · Beta 用户使用调查报告',
        stage: 'Beta 冲刺',
      },
      {
        href: 'https://bbs.csdn.net/topics/620622545?spm=1001.2014.3001.6377',
        title: '历阶 Helix · Beta 冲刺总结随笔',
        stage: 'Beta 冲刺',
      },
      {
        href: 'https://bbs.csdn.net/topics/620622824?spm=1001.2014.3001.6377',
        title: '历阶 · Beta 冲刺集合随笔（置顶）',
        stage: 'Beta 冲刺',
      },
    ],
    links: [
      { href: 'http://123.249.85.102:8081/app?view=room', label: '打开项目' },
      {
        href: 'https://devcloud.cn-north-4.huaweicloud.com/codehub/project/08ad145e89cd43d89513e75bf09dd94e/codehub/3098723/home?ref=master',
        label: '打开仓库',
      },
    ],
  },
  {
    id: 'spectra',
    tab: 'Spectra',
    lines: ['Spectra', '光谱'],
    sheet: 's5',
    page: SKILL_COLORS[4].page,
    card: SKILL_COLORS[4].card,
    floatQ: 2,
    objects: [
      { q: 1, back: true, l: 52, t: 5, w: 30, d: [22, 12], m: [33, 22], sp: 0.9 },
      { q: 0, l: 4, t: 38, w: 46, d: [8, 41], m: [2, 51], sp: 1.1 },
      { q: 2, l: 62, t: 46, w: 27, d: [70, 46], m: [62, 56], sp: 1.2 },
    ],
    project: spectra,
  },
]

export const N = ITEMS.length
