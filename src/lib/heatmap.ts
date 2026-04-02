import { PlanNode } from './parsePlan'

export function maxTotalCost(node: PlanNode): number {
  let max = node.totalCost
  for (const child of node.children) {
    max = Math.max(max, maxTotalCost(child))
  }
  return max
}

export function heatColor(cost: number, max: number): string {
  if (max <= 0) return 'transparent'
  const ratio = Math.min(1, cost / max)
  if (ratio < 0.25) return 'transparent'
  if (ratio < 0.5) return 'rgba(250, 204, 21, 0.25)'
  if (ratio < 0.75) return 'rgba(249, 115, 22, 0.35)'
  return 'rgba(239, 68, 68, 0.45)'
}
