import { useState } from 'react'
import { parsePlan, PlanNode } from './lib/parsePlan'
import './App.css'

function App() {
  const [input, setInput] = useState('')
  const [plan, setPlan] = useState<PlanNode | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleVisualize = () => {
    if (!input.trim()) return
    try {
      const parsed = parsePlan(input)
      setPlan(parsed)
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Parse error')
      setPlan(null)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>QueryLens</h1>
        <p className="subtitle">Paste EXPLAIN (ANALYZE, FORMAT JSON) output.</p>
      </header>

      <section className="input-panel">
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

      <section className="output-panel">
        {error && <p className="error">{error}</p>}
        {plan && !error && (
          <pre className="raw-output">{JSON.stringify(plan, null, 2)}</pre>
        )}
        {!plan && !error && <p className="placeholder">No plan loaded yet.</p>}
      </section>
    </div>
  )
}

export default App
