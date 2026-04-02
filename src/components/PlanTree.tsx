import { useState } from 'react'
import { PlanNode } from '../lib/parsePlan'
import { PlanNodeRow } from './PlanNodeRow'

interface Props {
  node: PlanNode
  depth?: number
  maxCost: number
  selected: PlanNode | null
  onSelect: (node: PlanNode) => void
}

export function PlanTree({ node, depth = 0, maxCost, selected, onSelect }: Props) {
  const [open, setOpen] = useState(true)

  return (
    <div className="tree-node" style={{ marginLeft: depth * 16 }}>
      <PlanNodeRow
        node={node}
        open={open}
        selected={selected === node}
        maxCost={maxCost}
        onToggle={() => setOpen(!open)}
        onSelect={() => onSelect(node)}
      />
      {open &&
        node.children.map((child, i) => (
          <PlanTree
            key={i}
            node={child}
            depth={depth + 1}
            maxCost={maxCost}
            selected={selected}
            onSelect={onSelect}
          />
        ))}
    </div>
  )
}
