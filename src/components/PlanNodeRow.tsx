import { PlanNode } from '../lib/parsePlan'
import { heatColor } from '../lib/heatmap'

interface Props {
  node: PlanNode
  open: boolean
  selected: boolean
  maxCost: number
  onToggle: () => void
  onSelect: () => void
}

export function PlanNodeRow({
  node,
  open,
  selected,
  maxCost,
  onToggle,
  onSelect,
}: Props) {
  const hasChildren = node.children.length > 0
  const label = node.relation ? `${node.nodeType} on ${node.relation}` : node.nodeType
  const bg = heatColor(node.totalCost, maxCost)

  return (
    <div
      className={`tree-row ${selected ? 'tree-row-selected' : ''}`}
      style={selected ? undefined : { background: bg }}
      onClick={onSelect}
    >
      <span
        className="tree-toggle"
        onClick={(e) => {
          e.stopPropagation()
          if (hasChildren) onToggle()
        }}
      >
        {hasChildren ? (open ? '▾' : '▸') : '•'}
      </span>
      <span className="tree-label">{label}</span>
      <span className="tree-cost">cost={node.totalCost.toFixed(2)}</span>
    </div>
  )
}
