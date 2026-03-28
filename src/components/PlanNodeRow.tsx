import { PlanNode } from '../lib/parsePlan'

interface Props {
  node: PlanNode
  open: boolean
  onToggle: () => void
}

export function PlanNodeRow({ node, open, onToggle }: Props) {
  const hasChildren = node.children.length > 0
  const label = node.relation ? `${node.nodeType} on ${node.relation}` : node.nodeType

  return (
    <div className="tree-row" onClick={() => hasChildren && onToggle()}>
      <span className="tree-toggle">{hasChildren ? (open ? '▾' : '▸') : '•'}</span>
      <span className="tree-label">{label}</span>
      <span className="tree-cost">cost={node.totalCost.toFixed(2)}</span>
    </div>
  )
}
