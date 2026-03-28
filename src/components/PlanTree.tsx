import { useState } from 'react'
import { PlanNode } from '../lib/parsePlan'

interface Props {
  node: PlanNode
  depth?: number
}

export function PlanTree({ node, depth = 0 }: Props) {
  const [open, setOpen] = useState(true)
  const hasChildren = node.children.length > 0
  const label = node.relation ? `${node.nodeType} on ${node.relation}` : node.nodeType

  return (
    <div className="tree-node" style={{ marginLeft: depth * 16 }}>
      <div className="tree-row" onClick={() => hasChildren && setOpen(!open)}>
        <span className="tree-toggle">{hasChildren ? (open ? '▾' : '▸') : '•'}</span>
        <span className="tree-label">{label}</span>
        <span className="tree-cost">cost={node.totalCost.toFixed(2)}</span>
      </div>
      {open &&
        node.children.map((child, i) => (
          <PlanTree key={i} node={child} depth={depth + 1} />
        ))}
    </div>
  )
}
