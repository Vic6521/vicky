/* ============================================================================
 * 场景材质
 *
 * 统一 Metallic-Roughness：柜体是烤漆金属，低 metalness、中等 roughness，
 * 高光靠主光和半球光形成，不在贴图里画高光。
 * 颜色取自 参考画面 的采样，再按 ACES 色调映射
 * 与曝光 1.06 反推回 albedo。
 * ========================================================================== */

export const PALETTE = {
  /** 门面：最浅的一层粉白 */
  door: '#f7d5e0',
  /** 门内侧：比外侧再亮一点 */
  doorInner: '#fbe8ef',
  /** 柜壳与立柱：比门面深一档，立柱才分得出来 */
  frame: '#f0b7c9',
  /** 顶盖：受光最足 */
  cap: '#f6cddd',
  /** 底座 */
  plinth: '#e8b4c6',
  /** 柜腔内壁：更深的玫瑰，深处靠 AO 压暗 */
  cavity: '#d989a3',
  /** 柜腔后壁比侧壁亮一点，避免整腔糊成一块 */
  cavityBack: '#e7a3b8',
  /** 隔板 */
  shelf: '#f3c6d4',
  /** 把手底板 */
  handlePlate: '#c9aeb6',
  /** 把手嵌条，跟着柜体主色 */
  handleGrip: '#e59ab0',
  /** 通风槽底衬：槽与槽之间那条暗色 */
  ventBack: '#c992a4',
} as const

/** 柜体烤漆的通用参数 */
export const PAINT = { roughness: 0.52, metalness: 0.08 } as const
/** 柜腔内壁：更哑，避免内部出现不该有的反光 */
export const MATTE = { roughness: 0.82, metalness: 0.02 } as const
/** 把手：金属感稍强 */
export const METAL = { roughness: 0.36, metalness: 0.42 } as const
