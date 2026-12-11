/* 站点全部文案与作品数据 —— 与参考逐帧核对整理 */

export const SITE = {
  owner: '周蔚琳',
  tagline: "VICKY — PORTFOLIO '26",
  year: '2026',
}

/* 出处只留在数据里，页面上不再展示。 */
export const CREDIT = {
  author: 'momo',
  platform: '小红书',
  originUrl:
    'https://www.xiaohongshu.com/discovery/item/6a852ae7000000002500b24e',
  repoUrl: 'https://github.com/qzz0518/locker-folio',
}

/* ── 顶部导航 ─────────────────────────────────────────── */
export const NAV = [
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'work', label: 'SELECTED WORK' },
  { id: 'notes', label: 'NOTES' },
  { id: 'awards', label: 'AWARDS' },
  { id: 'contact', label: 'CONTACT' },
] as const

/* ── ABOUT：工牌 ─────────────────────────────────────── */
export const ABOUT = {
  cardNo: 'NO. 04',
  title: ['BASIC', 'INFORMATION'],
  titleCn: '个人简介',
  sub: '福州大学 · 软件工程',
  fields: [
    { k: 'NAME / 姓名', v: '周蔚琳' },
    { k: 'GENDER / 性别', v: '女' },
    { k: 'AGE / 年龄', v: '21' },
    { k: 'CLASS / 班级', v: '4班' },
    { k: 'EDUCATION / 学历', v: '211' },
    { k: 'MAJOR / 专业', v: '软件工程' },
  ],
  email: 'vicky8891@qq.com',
  phone: '18059717969',
  stampTop: 'CERTIFIED',
  stampMid: '周蔚琳',
  stampRing: 'PERSONAL PORTFOLIO · 周蔚琳 ·',
  footL: 'FUZHOU UNIVERSITY',
  footR: '周蔚琳 · VICKY · 2026',
}

/* ── SKILLS：每项能力一张卡，排版与原卡组一致 ─────────── */
export type SkillCard = {
  no: string
  kicker: string
  title: string
  desc: string
  rows: { k: string; v: string }[]
  bg: string
  fg: string
}

export const SKILLS: SkillCard[] = [
  {
    no: '01',
    kicker: '01 / PRODUCT',
    title: '产品设计',
    desc: '从调研到原型，把需求收成可落地的方案。',
    rows: [
      { k: 'RESEARCH', v: '用户调研 / 竞品分析' },
      { k: 'SCOPE', v: '需求拆解 / 优先级规划' },
      { k: 'OUTPUT', v: 'PRD 撰写 / 原型输出' },
    ],
    bg: '#E0F0FF',
    fg: '#2a2622',
  },
  {
    no: '02',
    kicker: '02 / BUILD',
    title: 'AI 开发',
    desc: '用 AI 编程工具高效完成全栈项目。',
    rows: [
      { k: 'CODE', v: 'Cursor / Codex' },
      { k: 'STACK', v: '全栈开发' },
      { k: 'EXTEND', v: 'MCP Server / Agent Skills' },
    ],
    bg: '#F5D7B0',
    fg: '#2a2622',
  },
  {
    no: '03',
    kicker: '03 / AGENT',
    title: '个人代理',
    desc: '日常使用 Personal Agent 处理持续任务。',
    rows: [
      { k: 'DAILY', v: 'Grok Bot' },
      { k: 'MEMORY', v: '长期记忆' },
      { k: 'ACTION', v: '主动跟进 / 工具执行' },
    ],
    bg: '#FFFFFF',
    fg: '#2a2622',
  },
  {
    no: '04',
    kicker: '04 / GENERATE',
    title: '生成模型',
    desc: '按质量、可控性和时延判断适用边界。',
    rows: [
      { k: 'IMAGE', v: 'Gemini / Lovart' },
      { k: 'VIDEO', v: '即梦 / 可灵' },
      { k: 'SENSE', v: '文生图 / 文生视频 / 语音与视觉' },
    ],
    bg: '#FFE0E6',
    fg: '#2a2622',
  },
  {
    no: '05',
    kicker: '05 / DATA',
    title: '数据分析',
    desc: '用 MySQL 做分析，并把线上反馈回流成样本。',
    rows: [
      { k: 'SQL', v: '漏斗 / 留存 / 效果分析' },
      { k: 'DB', v: '库表设计 / 查询优化' },
      { k: 'ALIGN', v: '和数据、研发对齐口径' },
    ],
    bg: '#E0F0FF',
    fg: '#2a2622',
  },
  {
    no: '06',
    kicker: '06 / EVAL',
    title: '模型评测',
    desc: '建评测集，Badcase 回流到召回、Prompt 和工具调用。',
    rows: [
      { k: 'AXIS', v: '准确性 / 相关性 / 指令遵循 / 幻觉' },
      { k: 'JUDGE', v: '人工评测 / LLM-as-Judge' },
      { k: 'BENCH', v: 'Evalscope / Hugging Face' },
    ],
    bg: '#F5D7B0',
    fg: '#2a2622',
  },
  {
    no: '07',
    kicker: '07 / MODEL',
    title: '模型技术',
    desc: '熟悉大模型应用里的核心概念与技术。',
    rows: [
      { k: 'CORE', v: 'LLM / RAG / Function Call' },
      { k: 'TRAIN', v: '模型微调 / Prompt Engineering' },
      { k: 'HARNESS', v: 'Harness Engineering / Agent Skills' },
    ],
    bg: '#FFFFFF',
    fg: '#2a2622',
  },
  {
    no: '08',
    kicker: '08 / DESIGN',
    title: '设计工具',
    desc: '用设计与产品工具推进方案，并跟踪海外 AI 产品。',
    rows: [
      { k: 'TOOLS', v: 'Figma / Axure / Paraflow' },
      { k: 'RADAR', v: 'Product Hunt / Twitter' },
    ],
    bg: '#FFE0E6',
    fg: '#2a2622',
  },
  {
    no: '09',
    kicker: '09 / ENGLISH',
    title: '英文沟通',
    desc: '能阅读英文资料，也能用英文沟通。',
    rows: [
      { k: 'IELTS', v: '雅思首考 7 分' },
      { k: 'READ', v: '英文资料阅读' },
      { k: 'TALK', v: '英文沟通' },
    ],
    bg: '#E0F0FF',
    fg: '#2a2622',
  },
]

/* ── SELECTED WORK：四个文件夹 ───────────────────────── */
export const FOLDERS = [
  {
    id: 'video',
    en: ['VIDEO'],
    cn: '影像作品',
    bg: '#0b0b0d',
    fg: '#e0322a',
    cnFg: '#e0322a',
    x: -30,
    y: 12,
    rot: -6,
    z: 1,
  },
  {
    id: 'design',
    en: ['PROJECT'],
    cn: '项目作品',
    bg: '#FF2BD6',
    fg: '#FFFFFF',
    cnFg: '#FFFFFF',
    x: 0,
    y: 0,
    rot: -7,
    z: 3,
  },
  {
    id: 'photograph',
    en: ['AWARDS'],
    cn: '获奖证书',
    bg: '#1b28d8',
    fg: '#c8f322',
    cnFg: '#ffffff',
    x: 30,
    y: -18,
    rot: 3,
    z: 2,
  },
  {
    id: 'website',
    en: ['LINKS'],
    cn: '项目链接',
    bg: '#f8f8f6',
    fg: '#14161a',
    cnFg: '#14161a',
    x: 22,
    y: 20,
    rot: 2,
    z: 2,
  },
] as const

export type ProjectMedia = { src: string; alt: string; kind: 'image' | 'video' }

export type Project = {
  no: string
  kicker: string
  title: string
  href?: string
  hrefLabel?: string
  summary: string
  highlights: string[]
  tags: string[]
  media: ProjectMedia[]
}

export const PROJECTS: Project[] = [
  {
    no: '01',
    kicker: 'AI产品经理 + 全栈开发',
    title: '灵枢 · 基于端云协同的中医多模态女性身心健康智能体',
    href: 'https://pan.baidu.com/s/1t3efdeFwmLrtnTwyWfAlSA?pwd=qaav',
    hrefLabel: '查看演示资料',
    summary:
      '针对女性健康管理三大痛点——医疗门槛过高、身心疗愈割裂、中医“治未病”数字化滞后，为 18–35 岁“新养生”女性打造基于多模态感知的主动式干预智能体。对比美柚、丁香医生、Keep 等竞品，以“年轻女性 AI 中医闺蜜”定位切入，围绕智能评估中心、周期性身心调理、情境化疗愈、智能运动纠错四大功能，融合端侧感知与云端大模型推理。',
    highlights: [
      'RAG 检索增强生成融合女性中医古籍，优化向量分段策略后知识问答召回率达 92%',
      'ML Kit + DTW 端侧异步匹配进行运动纠错，200+ 组标准动作测试识别准确率 95.8%，端侧推理延迟低于 60ms',
      '端云协同、模块化解耦：隐私敏感处理置于端侧，云端数据传输减少 35%，核心功能迭代周期缩短 20%',
    ],
    tags: ['AI产品经理', '全栈开发', 'AI Agent', '端云协同', 'RAG'],
    media: [
      { src: '/mine/jiagou.png', alt: '灵枢总体技术架构图', kind: 'image' },
      { src: '/mine/Frame%202.png', alt: '灵枢应用界面与 RAG、DTW 流程', kind: 'image' },
      { src: '/mine/lin.mp4', alt: '灵枢产品演示', kind: 'video' },
    ],
  },
  {
    no: '02',
    kicker: 'AI产品经理 + 增长分析',
    title: '兔小萌网络科技公司产品策划实习',
    summary:
      '在兔小萌网络科技公司担任产品策划实习生，服务于 Google Play 模拟经营类 Top 10、App Store Top 50 的产品。负责整理团队需求文档、策划引流广告与新合集场景，制作并运用 skill 完成音效、埋点、广告设置等需求文档，并通过埋点、MySQL 与 ClickHouse 分析 UV、APP 进入率、停留时长等核心指标，持续优化体验较弱的房间与主线节奏。',
    highlights: [
      '整理团队项目需求文档，设计新合集场景并输出功能设计需求，提升产品主线贯穿感',
      '运用 skill 与 AI 完成音效、埋点、广告设置等需求文档，提升协作与交付效率',
      '基于埋点、MySQL 与 ClickHouse 优化薄弱房间后，日均 UV 与停留时长提升 30%–60%',
    ],
    tags: ['产品策划', '增长分析', 'AIGC', '数据驱动'],
    media: [
      { src: '/mine/tutu.webp', alt: '兔小萌模拟经营游戏界面', kind: 'image' },
      { src: '/mine/tut.mp4', alt: '兔小萌产品影像', kind: 'video' },
      { src: '/mine/3D.mp4', alt: '产品策划实习影像', kind: 'video' },
    ],
  },
  {
    no: '03',
    kicker: '工作流搭建 & 模型评测',
    title: 'Coze 智能体工作流与大模型评测',
    href: 'https://github.com/Vic6521/llm-benchmark',
    hrefLabel: '查看评测仓库',
    summary:
      '一部分围绕 Coze 搭建智能体工作流，通过自定义插件、选择器、知识库检索与大模型润色，完成内容生成与任务自动化链路。另一部分基于 ModelScope EvalScope 搭建模型评测流水线，对 3 个国产大模型在 6 大能力维度、10 个公开基准数据集上进行横向对比并自动生成报告。',
    highlights: [
      '评测规模：3 模型 × 10 数据集 × 6 维度，覆盖 56 个子集单元，每模型采样约 570 道题',
      '评测基准包括 MMLU-Pro、C-Eval、CMMLU、GSM8K、HumanEval、BBH、GPQA、ARC-Challenge、IFEval',
      'Python + EvalScope，结合 NLTK/IFEval 评分、线程池、YAML 配置与 dotenv 密钥管理',
    ],
    tags: ['Coze', '智能体 Agent', 'EvalScope', 'Python', '自动化'],
    media: [
      { src: '/mine/daotu.png', alt: 'Coze 智能体工作流', kind: 'image' },
      { src: '/mine/moxing.png', alt: '大模型评测报告', kind: 'image' },
    ],
  },
]

/* ── DESIGN › 01 POSTERS ─────────────────────────────── */
export const POSTERS = [
  { src: 'greenapple', title: 'GREEN APPLE' },
  { src: 'happynewyear', title: 'HAPPY NEW YEAR' },
  { src: 'streamnow', title: 'STREAM NOW' },
  { src: 'butterfly', title: '无人之境 · UNMANNED REALM' },
  { src: 'frangipani', title: 'WHERE FRANGIPANI FALLS' },
  { src: 'chocaward', title: '年度创新糖巧奖' },
  { src: 'childhood', title: 'HELLO CHILDHOOD MEMORIES' },
  { src: 'yexing', title: '夜行之梦 · DREAM IN FLIGHT' },
  { src: 'chocmint', title: '薄荷味夹心黑巧克力' },
  { src: 'grassfest', title: '草地音乐节 · GRASS FEST' },
  { src: 'research', title: 'US-CHINA RESEARCH TRENDS' },
]

/* ── DESIGN › 02 MAGAZINE ────────────────────────────── */
export const MAGAZINE_PAGES = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6']

/* ── DESIGN › 03 IP DESIGN ───────────────────────────── */
export const IP_DESIGN = {
  kicker: '03 / IP DESIGN',
  title: 'IP DESIGN',
  cn: 'IP 形象设计',
  desc: '围绕一个圆润的原创角色展开：从基础形体、材质到延展物料，建立一套可复用的形象语言。',
  swatches: [
    { name: 'CLAY', hex: '#e3d3bb' },
    { name: 'SAND', hex: '#d6c3a5' },
    { name: 'CREAM', hex: '#f2eadd' },
    { name: 'INK', hex: '#2c2925' },
  ],
  specs: [
    { k: 'FORM', v: '球体 / 圆角几何体' },
    { k: 'MATERIAL', v: '哑光陶土 · 微磨砂' },
    { k: 'OUTPUT', v: '3D 模型 / 表情包 / 周边' },
  ],
}

/* ── PHOTOGRAPH ──────────────────────────────────────── */
export const PHOTOS: { src: string; alt: string; tall?: boolean }[] = [
  { src: '/mine/en.jpg', alt: '互联网英语听说挑战赛获奖证书' },
  { src: '/mine/chuang.jpg', alt: '服务外包创新创业大赛获奖证书' },
  { src: '/mine/ruan.jpg', alt: '软件创新大赛华东区域赛获奖证书' },
  { src: '/mine/hai.jpg', alt: '计算机创新作品赛获奖证书' },
  { src: '/mine/scholarship.jpg', alt: '福州大学优秀学生综合奖学金叁等奖证书', tall: true },
]

/* ── VIDEO ───────────────────────────────────────────── */
export const VIDEOS = [
  {
    no: '01',
    en: 'TUTU',
    cn: '兔小萌',
    desc: '产品策划实习期间的产品影像。',
    src: '/mine/tut.mp4',
  },
  {
    no: '02',
    en: '3D',
    cn: '三维影像',
    desc: '作品影像。',
    src: '/mine/3D.mp4',
  },
  {
    no: '03',
    en: 'LIN',
    cn: '作品影像',
    desc: '作品影像。',
    src: '/mine/lin.mp4',
  },
  {
    no: '04',
    en: 'BIR',
    cn: '作品影像',
    desc: '作品影像。',
    src: '/mine/bir.mp4',
  },
]

/* ── WEBSITE & WRITING ───────────────────────────────── */
/* href 是占位：三个站点还没有可公开的正式地址，一律先指向 '#'，
   面板上的 OPEN PROJECT 同时带 aria-disabled。拿到真实链接后只改这三处。
   glow 是每张封面的主色，用来喂 .wsc__glow 的背景光晕 —— 原来那三个值
   （#f6e9c8 / #f7dcd8 / #dceccd）是掺了大量白的浅色，铺在 --paper #f8f7fa 上
   几乎没有色差，看不出光晕；这里往各自封面的主色方向加饱和度。 */
export const WEBSITES = [
  {
    no: '01',
    slug: 'LINGSHU / AI',
    title: ['灵枢', '健康智能体'],
    kicker: 'AI 产品 · 全栈',
    desc: '端云协同的中医多模态女性身心健康智能体，演示资料在网盘。',
    cover: '/mine/jiagou.png',
    glow: '#f2d49a',
    href: 'https://pan.baidu.com/s/1t3efdeFwmLrtnTwyWfAlSA?pwd=qaav',
  },
  {
    no: '02',
    slug: 'LLM / BENCHMARK',
    title: ['大模型', '评测流水线'],
    kicker: 'EVALSCOPE · GITHUB',
    desc: '3 个国产大模型、6 个能力维度、10 个公开基准的横向评测。',
    cover: '/mine/moxing.png',
    glow: '#f0bfa4',
    href: 'https://github.com/Vic6521/llm-benchmark',
  },
  {
    no: '03',
    slug: 'GITHUB / VIC6521',
    title: ['GitHub', 'Vic6521'],
    kicker: 'CODE · PROFILE',
    desc: '代码、实验和日常练习：AI、Web 与软件工程。',
    cover: '/mine/daotu.png',
    glow: '#d7e3a4',
    href: 'https://github.com/Vic6521',
  },
]

/* ── CONTACT：软木板便签 ─────────────────────────────── */
export const NOTE_COLORS = ['#cfe0c3', '#f0e6a8', '#e8b7b7', '#a9c9dd', '#e5cfe0', '#d8cdb8']

export const SEED_NOTES = [
  { id: 's1', text: '联系方式待补充', color: '#cfe0c3', x: 14, y: 42, rot: -2 },
  { id: 's2', text: '', color: '#f0e6a8', x: 70, y: 12, rot: 3 },
  { id: 's3', text: '', color: '#e8b7b7', x: 80, y: 33, rot: -3 },
]
