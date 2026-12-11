"use client"
// Idea Mapping Explainer: made with Swishy (https://swishy.ai/templates/ml-dynamic-idea-mapping-explainer)
// A clean paper grid: a dark rounded badge springs in close-up with an orange pinwheel spinning down like a wheel, the camera pulls back as it rises, dashed marching connectors branch out to three black italic labels, and three deep green cards rise under them with their titles and one-line notes. Labels, card copy, the mark and every colour are editable. Explainers, strategy breakdowns and product plans.
// Canvas 1080x1920, 30fps, 300 frames (loops). Runtime: @/lib/swishy-motion
// Swishy Template Licence v1: free for commercial use in your own products; do not resell or redistribute as a template pack.
import * as React from "react"
import { MlDynamicIdeaMappingExplainerImpl } from "./ml-dynamic-idea-mapping-explainer.scene"

export interface MlDynamicIdeaMappingExplainerProps {
  /** Background. Default: "#faf9f6" */
  backgroundColor?: string
  /** Label 1. Default: "Product" */
  label1?: string
  /** Label 2. Default: "Users" */
  label2?: string
  /** Label 3. Default: "Outcome" */
  label3?: string
  /** Card title 1. Default: "goal" */
  cardTitle1?: string
  /** Card title 2. Default: "vision" */
  cardTitle2?: string
  /** Card title 3. Default: "growth" */
  cardTitle3?: string
  /** Card note 1. Default: "Ship a first release people love" */
  cardNote1?: string
  /** Card note 2. Default: "Know who we build for and why" */
  cardNote2?: string
  /** Card note 3. Default: "Turn early fans into a habit" */
  cardNote3?: string
  /** Mark image. Default: "" */
  logo?: string
  /** Mark. Default: "#e07a5f" */
  markColor?: string
  /** Badge. Default: "#111111" */
  badgeColor?: string
  /** Label pills. Default: "#111111" */
  labelColor?: string
  /** Cards. Default: "#0b3320" */
  cardColor?: string
  /** Connectors. Default: "#1a1a1a" */
  lineColor?: string
  /** Grid. Default: 1 */
  gridOpacity?: number
  /** Size. Default: 1 */
  size?: number
  /** Demo loops per clip. Default: 1 */
  cycles?: number
  /** Font. Default: "Playfair Display" */
  fontFamily?: string
  /** "contain" keeps the 1080x1920 canvas and scales it; "fill" lays the scene out at the container size */
  fit?: "contain" | "fill"
  loop?: boolean
  autoplay?: boolean
  /** Drive the frame yourself (e.g. from scroll); disables the clock */
  frame?: number
  /** Load the scene's Google Fonts automatically (default true) */
  loadFonts?: boolean
  className?: string
  style?: React.CSSProperties
}

export function MlDynamicIdeaMappingExplainer(props: MlDynamicIdeaMappingExplainerProps) {
  return <MlDynamicIdeaMappingExplainerImpl {...props} />
}

export default MlDynamicIdeaMappingExplainer
