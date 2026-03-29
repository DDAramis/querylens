import { PlanNode } from '../lib/parsePlan'

interface Props {
  node: PlanNode | null
}

export function NodeDetails({ node }: Props) {
  if (!node) {
    return (
      <aside className="details-panel">
        <p className="placeholder">Select a node to see details.</p>
      </aside>
    )
  }

  const rows: [string, string][] = [
    ['Node Type', node.nodeType],
    ...(node.relation ? ([['Relation', node.relation]] as [string, string][]) : []),
    ...(node.alias ? ([['Alias', node.alias]] as [string, string][]) : []),
    ['Startup Cost', node.startupCost.toFixed(2)],
    ['Total Cost', node.totalCost.toFixed(2)],
    ['Plan Rows', String(node.planRows)],
  ]

  if (node.actualTotalTime !== undefined) {
    rows.push(['Actual Time', `${node.actualTotalTime.toFixed(2)} ms`])
  }
  if (node.actualRows !== undefined) {
    rows.push(['Actual Rows', String(node.actualRows)])
  }
  if (node.actualLoops !== undefined) {
    rows.push(['Loops', String(node.actualLoops)])
  }

  return (
    <aside className="details-panel">
      <h3>{node.nodeType}</h3>
      <dl className="details-grid">
        {rows.map(([k, v]) => (
          <div key={k} className="details-row">
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}
