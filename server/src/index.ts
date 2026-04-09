import express from 'express'
import cors from 'cors'
import { explainQuery } from './explain.js'

const app = express()
app.use(cors())
app.use(express.json({ limit: '512kb' }))

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.post('/explain', async (req, res) => {
  const { query } = req.body as { query?: string }
  if (!query || typeof query !== 'string') {
    return res.status(400).json({ error: 'query string required' })
  }

  try {
    const plan = await explainQuery(query)
    res.json({ plan })
  } catch (e) {
    const message = e instanceof Error ? e.message : 'unknown error'
    res.status(400).json({ error: message })
  }
})

const port = Number(process.env.PORT ?? 4000)
app.listen(port, () => {
  console.log(`querylens-server listening on :${port}`)
})
