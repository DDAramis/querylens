import { useState } from 'react'
import { PlanNode } from '../lib/parsePlan'
import { PlanNodeRow } from './PlanNodeRow'

interface Props {
  node: PlanNode
  depth?: number
}

export function PlanTree({ node, depth = 0 }: Props) {
  const [open, setOpen] = useState(true)

  return (
    <div className="tree-node" style={{ marginLeft: depth * 16 }}>
      <PlanNodeRow node={node} open={open} onToggle={() => setOpen(!open)} />
      {open &&
        node.children.map((child, i) => (
          <PlanTree key={i} node={child} depth={depth + 1} />
        ))}
    </div>
  )
}
