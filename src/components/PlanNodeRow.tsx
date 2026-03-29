import { PlanNode } from '../lib/parsePlan'

interface Props {
  node: PlanNode
  open: boolean
  selected: boolean
  onToggle: () => void
  onSelect: () => void
}

export function PlanNodeRow({ node, open, selected, onToggle, onSelect }: Props) {
  const hasChildren = node.children.length > 0
  const label = node.relation ? `${node.nodeType} on ${node.relation}` : node.nodeType

  return (
    <div
      className={`tree-row ${selected ? 'tree-row-selected' : ''}`}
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
