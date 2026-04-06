import { PlanNode } from '../lib/parsePlan'
import { PlanNodeRow } from './PlanNodeRow'

interface Props {
  node: PlanNode
  path?: string
  depth?: number
  maxCost: number
  expanded: Set<string>
  selected: PlanNode | null
  onToggle: (path: string) => void
  onSelect: (node: PlanNode) => void
}

export function PlanTree({
  node,
  path = '0',
  depth = 0,
  maxCost,
  expanded,
  selected,
  onToggle,
  onSelect,
}: Props) {
  const open = expanded.has(path)

  return (
    <div className="tree-node" style={{ marginLeft: depth * 16 }}>
      <PlanNodeRow
        node={node}
        open={open}
        selected={selected === node}
        maxCost={maxCost}
        onToggle={() => onToggle(path)}
        onSelect={() => onSelect(node)}
      />
      {open &&
        node.children.map((child, i) => (
          <PlanTree
            key={`${path}.${i}`}
            node={child}
            path={`${path}.${i}`}
            depth={depth + 1}
            maxCost={maxCost}
            expanded={expanded}
            selected={selected}
            onToggle={onToggle}
            onSelect={onSelect}
          />
        ))}
    </div>
  )
}

export function collectPaths(node: PlanNode, path = '0', acc: string[] = []): string[] {
  acc.push(path)
  node.children.forEach((child, i) => collectPaths(child, `${path}.${i}`, acc))
  return acc
}
