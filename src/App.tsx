import { useState } from 'react'
import './App.css'

function App() {
  const [input, setInput] = useState('')
  const [parsed, setParsed] = useState<string | null>(null)

  const handleVisualize = () => {
    if (!input.trim()) return
    setParsed(input)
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
        {parsed ? (
          <pre className="raw-output">{parsed}</pre>
        ) : (
          <p className="placeholder">No plan loaded yet.</p>
        )}
      </section>
    </div>
  )
}

export default App
