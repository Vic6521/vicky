import { useCallback, useEffect, useRef, useState } from 'react'
import { SKILLS } from '../../data/content'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import CloseButton from './CloseButton'
import './overlay.css'
import './skills.css'

type Slot = { x: number; y: number; s: number; r: number }

/* 卡片向右上错落堆叠，和参考一致；索引即层级，0 是最前面那张 */
const SLOTS: Slot[] = [
  { x: 0, y: 0, s: 1, r: 0 },
  { x: 40, y: -48, s: 0.978, r: 0.9 },
  { x: 79, y: -95, s: 0.956, r: 1.9 },
]

/** 堆叠时只露出最前三张，其余垫在第三张下面，翻到前面才出现 */
const VISIBLE = Math.min(3, SKILLS.length)

/* 打开时从第一张开始；入场错峰按这个初始层级固定 */
const INITIAL_ORDER = SKILLS.map((_, index) => index)

/* 前卡退出时的落点：向左下滑出，同时轻微缩小和反向倾斜 */
const EXIT: Slot = { x: -26, y: 150, s: 0.94, r: -4.6 }

/** 前卡滑出 + 后层卡上移的共同时长：两件事必须在同一条时间线里 */
const OUT_MS = 420
/** 滑出的卡片落回最后一层后淡入的时长 */
const BACK_MS = 260
/** Reduced Motion 下只保留一次短淡化 */
const FADE_MS = 150

/** 退出中的卡片压在所有卡片之上，落回后层时才把层级降下去 */
const EXIT_Z = 30

type Moving = { card: number; stage: 'out' | 'back' }

function css(p: Slot) {
  return `translate(${p.x}px, ${p.y}px) scale(${p.s}) rotate(${p.r}deg)`
}

/**
 * SKILLS —— 从唱片箱里抽出的技能卡。
 *
 * 两种排布：**堆叠**（点最前面一张把它放到最后，背后只露出两张）与**展开**
 * （全部摊开，彼此留出空隙；悬停单张会抬起。点「收回卡组」回到最初的堆叠）。
 */
export default function SkillsDeck() {
  const reduced = useReducedMotion()
  const [order, setOrder] = useState(INITIAL_ORDER)
  const [moving, setMoving] = useState<Moving | null>(null)
  const [spread, setSpread] = useState(false)
  // 入场动画只跑一次：播完（或用户提前换位）后彻底关掉，
  // 否则 slot 变化引起的 animation-delay 变化会让 skIn 重新触发并抢走 transform
  const [entered, setEntered] = useState(false)
  const busy = useRef(false)
  const timers = useRef<number[]>([])

  useEffect(
    () => () => {
      for (const t of timers.current) window.clearTimeout(t)
    },
    [],
  )

  const later = useCallback((ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms))
  }, [])

  const advance = useCallback(() => {
    if (busy.current) return
    busy.current = true
    setEntered(true)
    const front = order[0]
    const done = () => {
      setMoving(null)
      busy.current = false
    }

    // 换位与前卡退出在同一帧提交：后层卡的上移、旋转与前卡的滑出共用一条时间线
    setOrder((o) => [...o.slice(1), o[0]])

    if (reduced) {
      // Reduced Motion：直接切顺序，只留一次短淡化提示层级变了
      setMoving({ card: front, stage: 'back' })
      later(FADE_MS, done)
      return
    }

    setMoving({ card: front, stage: 'out' })
    later(OUT_MS, () => {
      // 前卡已经滑出画面，这时候才把它的实际层级降到最后一层再淡入
      setMoving({ card: front, stage: 'back' })
      later(BACK_MS, done)
    })
  }, [order, reduced, later])

  const collapse = useCallback(() => {
    setEntered(true)
    setMoving(null)
    busy.current = false
    setOrder([...INITIAL_ORDER])
    setSpread(false)
  }, [])

  const toggleSpread = useCallback(() => {
    if (busy.current) return
    setEntered(true)
    setMoving(null)
    if (spread) collapse()
    else setSpread(true)
  }, [spread, collapse])

  const frontCard = SKILLS[order[0]]

  return (
    <div className="ov">
      <CloseButton />
      <div
        className="sk"
        role="group"
        data-spread={spread || undefined}
        aria-label={`技能卡组，共 ${SKILLS.length} 张`}
        data-entered={entered || undefined}
        onAnimationEnd={() => setEntered(true)}
      >
        <p className="sk__sr">
          {spread
            ? `${SKILLS.length} 张技能卡已散开。悬停可抬起单张，点击任意一张收回，回到最初的堆叠。`
            : '点击最前面的卡片或按 Enter，把它放到卡组最后一层。'}
        </p>
        <p className="sk__sr" aria-live="polite">
          当前最前：{frontCard.no} {frontCard.title}
        </p>

        {SKILLS.map((c, i) => {
          const slot = order.indexOf(i)
          const isFront = slot === 0
          const stage = moving?.card === i ? moving.stage : null
          // 层级由 slot 决定；只有正在滑出的那张临时压在最上面
          const zIndex = stage === 'out' ? EXIT_Z : 40 - slot
          const active = spread || isFront
          const buried = !spread && stage !== 'out' && slot >= VISIBLE
          // 展开时不要写内联 transform / z-index，否则盖住悬停动效，也会把卡片拽回同一位置
          const stackedStyle = spread
            ? undefined
            : {
                zIndex,
                transform: css(stage === 'out' ? EXIT : (SLOTS[slot] ?? SLOTS[SLOTS.length - 1])),
                opacity: stage === 'out' || slot >= VISIBLE ? 0 : 1,
                transition: transitionFor(stage, reduced),
                pointerEvents: active ? ('auto' as const) : ('none' as const),
              }

          return (
            <button
              key={c.no}
              type="button"
              className="sk__card"
              data-stage={stage ?? undefined}
              data-buried={buried || undefined}
              tabIndex={active ? 0 : -1}
              onClick={spread ? collapse : isFront ? advance : undefined}
              style={{
                background: c.bg,
                color: c.fg,
                ...stackedStyle,
                // 入场错峰按初始层级固定，换位时不能变，否则会重新触发入场动画
                ['--in-delay' as string]: `${(SKILLS.length - 1 - INITIAL_ORDER.indexOf(i)) * 0.075}s`,
              }}
            >
              <span className="sk__arc" aria-hidden />
              <span className="sk__kicker">{c.kicker}</span>
              <span className="sk__title">{c.title}</span>
              <span className="sk__desc">{c.desc}</span>
              <span className="sk__spacer" />
              <span className="sk__rows">
                {c.rows.map((r) => (
                  <span key={r.k} className="sk__row">
                    <span className="sk__k">{r.k}</span>
                    <span className="sk__v">{r.v}</span>
                  </span>
                ))}
              </span>
            </button>
          )
        })}
      </div>

      <button
        type="button"
        className="sk__mode"
        onClick={toggleSpread}
        aria-pressed={spread}
      >
        {spread ? '收回卡组' : '展开全部'}
        <i aria-hidden data-spread={spread || undefined}>
          <span />
          <span />
          <span />
        </i>
      </button>
    </div>
  )
}

function transitionFor(stage: 'out' | 'back' | null, reduced: boolean) {
  if (reduced) return 'none'
  // 落回最后一层：transform 不过渡，趁看不见的时候直接归位，只淡入
  if (stage === 'back') return `opacity ${BACK_MS}ms var(--ease-out)`
  return `transform ${OUT_MS}ms var(--ease-io), opacity ${Math.round(OUT_MS * 0.8)}ms linear`
}
