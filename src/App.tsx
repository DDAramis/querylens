import { useState } from 'react'
import { parsePlan, PlanNode } from './lib/parsePlan'
import { maxTotalCost } from './lib/heatmap'
import { PlanTree, collectPaths } from './components/PlanTree'
import { NodeDetails } from './components/NodeDetails'
import { SAMPLES } from './data/samples'
import './App.css'

function App() {
  const [input, setInput] = useState('')
  const [plan, setPlan] = useState<PlanNode | null>(null)
  const [selected, setSelected] = useState<PlanNode | null>(null)
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const [error, setError] = useState<string | null>(null)

  const handleVisualize = () => {
    if (!input.trim()) return
    try {
      const parsed = parsePlan(input)
      setPlan(parsed)
      setSelected(parsed)
      setExpanded(new Set(collectPaths(parsed)))
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Parse error')
      setPlan(null)
      setSelected(null)
    }
  }

  const togglePath = (path: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(path)) next.delete(path)
      else next.add(path)
      return next
    })
  }

  const handleSample = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const idx = Number(e.target.value)
    if (Number.isNaN(idx) || idx < 0) return
    setInput(SAMPLES[idx].plan)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>QueryLens</h1>
        <p className="subtitle">Paste EXPLAIN (ANALYZE, FORMAT JSON) output.</p>
      </header>

      <section className="input-panel">
        <div className="input-toolbar">
          <select className="sample-select" defaultValue="-1" onChange={handleSample}>
            <option value="-1">Load sample…</option>
            {SAMPLES.map((s, i) => (
              <option key={s.name} value={i}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <textarea
          className="input-textarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='[{"Plan": { ... }}]'
          spellCheck={false}
        />
        <button className="btn-primary" onClick={handleVisualize}>
          Visualize
        </button>
      </section>

      <section className="workspace">
        <div className="tree-panel">
          {error && <p className="error">{error}</p>}
          {plan && !error && (
            <PlanTree
              node={plan}
              maxCost={maxTotalCost(plan)}
              expanded={expanded}
              selected={selected}
              onToggle={togglePath}
              onSelect={setSelected}
            />
          )}
          {!plan && !error && <p className="placeholder">No plan loaded yet.</p>}
        </div>
        <NodeDetails node={selected} />
      </section>
    </div>
  )
}

export default App
