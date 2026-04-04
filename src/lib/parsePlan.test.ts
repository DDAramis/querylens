import { describe, it, expect } from 'vitest'
import { parsePlan } from './parsePlan'

describe('parsePlan', () => {
  it('parses a simple sequential scan', () => {
    const json = JSON.stringify([
      {
        Plan: {
          'Node Type': 'Seq Scan',
          'Relation Name': 'users',
          Alias: 'users',
          'Startup Cost': 0.0,
          'Total Cost': 25.5,
          'Plan Rows': 1000,
          'Actual Total Time': 1.23,
          'Actual Rows': 1000,
          'Actual Loops': 1,
        },
      },
    ])

    const plan = parsePlan(json)

    expect(plan.nodeType).toBe('Seq Scan')
    expect(plan.relation).toBe('users')
    expect(plan.totalCost).toBe(25.5)
    expect(plan.children).toEqual([])
  })

  it('parses nested plans recursively', () => {
    const json = JSON.stringify([
      {
        Plan: {
          'Node Type': 'Hash Join',
          'Startup Cost': 10,
          'Total Cost': 200,
          'Plan Rows': 500,
          Plans: [
            {
              'Node Type': 'Seq Scan',
              'Relation Name': 'orders',
              'Startup Cost': 0,
              'Total Cost': 50,
              'Plan Rows': 100,
            },
            {
              'Node Type': 'Hash',
              'Startup Cost': 5,
              'Total Cost': 30,
              'Plan Rows': 50,
            },
          ],
        },
      },
    ])

    const plan = parsePlan(json)

    expect(plan.nodeType).toBe('Hash Join')
    expect(plan.children).toHaveLength(2)
    expect(plan.children[0].relation).toBe('orders')
    expect(plan.children[1].nodeType).toBe('Hash')
  })

  it('throws on invalid input', () => {
    expect(() => parsePlan('{}')).toThrow('Invalid EXPLAIN output')
  })

  it('accepts object root (non-array)', () => {
    const json = JSON.stringify({
      Plan: {
        'Node Type': 'Seq Scan',
        'Startup Cost': 0,
        'Total Cost': 1,
        'Plan Rows': 1,
      },
    })

    const plan = parsePlan(json)
    expect(plan.nodeType).toBe('Seq Scan')
  })
})
