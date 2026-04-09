import pg from 'pg'

const { Pool } = pg

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

const BANNED = /\b(insert|update|delete|drop|truncate|alter|create|grant|revoke)\b/i

export async function explainQuery(query: string): Promise<unknown> {
  if (BANNED.test(query)) {
    throw new Error('only read-only queries are allowed')
  }

  const client = await pool.connect()
  try {
    await client.query('BEGIN READ ONLY')
    const result = await client.query(
      `EXPLAIN (ANALYZE, FORMAT JSON) ${query}`,
    )
    await client.query('ROLLBACK')
    return result.rows[0]['QUERY PLAN']
  } finally {
    client.release()
  }
}
