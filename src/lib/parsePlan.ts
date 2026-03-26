export interface PlanNode {
  nodeType: string
  relation?: string
  alias?: string
  startupCost: number
  totalCost: number
  planRows: number
  actualTotalTime?: number
  actualRows?: number
  actualLoops?: number
  children: PlanNode[]
}

interface RawPlan {
  'Node Type': string
  'Relation Name'?: string
  Alias?: string
  'Startup Cost': number
  'Total Cost': number
  'Plan Rows': number
  'Actual Total Time'?: number
  'Actual Rows'?: number
  'Actual Loops'?: number
  Plans?: RawPlan[]
}

interface RawExplainEntry {
  Plan: RawPlan
}

export function parsePlan(json: string): PlanNode {
  const data = JSON.parse(json) as RawExplainEntry[] | RawExplainEntry
  const root = Array.isArray(data) ? data[0] : data

  if (!root || !root.Plan) {
    throw new Error('Invalid EXPLAIN output: missing Plan')
  }

  return convert(root.Plan)
}

function convert(raw: RawPlan): PlanNode {
  return {
    nodeType: raw['Node Type'],
    relation: raw['Relation Name'],
    alias: raw.Alias,
    startupCost: raw['Startup Cost'],
    totalCost: raw['Total Cost'],
    planRows: raw['Plan Rows'],
    actualTotalTime: raw['Actual Total Time'],
    actualRows: raw['Actual Rows'],
    actualLoops: raw['Actual Loops'],
    children: (raw.Plans ?? []).map(convert),
  }
}
