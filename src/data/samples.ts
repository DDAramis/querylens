export interface Sample {
  name: string
  description: string
  plan: string
}

export const SAMPLES: Sample[] = [
  {
    name: 'Simple Seq Scan',
    description: 'A plain sequential scan on a small table.',
    plan: JSON.stringify(
      [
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
      ],
      null,
      2,
    ),
  },
  {
    name: 'Hash Join',
    description: 'Join between two tables with one hashed side.',
    plan: JSON.stringify(
      [
        {
          Plan: {
            'Node Type': 'Hash Join',
            'Startup Cost': 12.5,
            'Total Cost': 420.75,
            'Plan Rows': 5000,
            'Actual Total Time': 42.8,
            'Actual Rows': 4983,
            'Actual Loops': 1,
            Plans: [
              {
                'Node Type': 'Seq Scan',
                'Relation Name': 'orders',
                Alias: 'o',
                'Startup Cost': 0.0,
                'Total Cost': 150.0,
                'Plan Rows': 10000,
                'Actual Total Time': 8.2,
                'Actual Rows': 10000,
                'Actual Loops': 1,
              },
              {
                'Node Type': 'Hash',
                'Startup Cost': 10.0,
                'Total Cost': 10.0,
                'Plan Rows': 500,
                'Actual Total Time': 1.1,
                'Actual Rows': 500,
                'Actual Loops': 1,
                Plans: [
                  {
                    'Node Type': 'Seq Scan',
                    'Relation Name': 'customers',
                    Alias: 'c',
                    'Startup Cost': 0.0,
                    'Total Cost': 10.0,
                    'Plan Rows': 500,
                    'Actual Total Time': 0.8,
                    'Actual Rows': 500,
                    'Actual Loops': 1,
                  },
                ],
              },
            ],
          },
        },
      ],
      null,
      2,
    ),
  },
  {
    name: 'Nested Loop (slow)',
    description: 'A nested loop with an expensive inner scan — good heatmap demo.',
    plan: JSON.stringify(
      [
        {
          Plan: {
            'Node Type': 'Nested Loop',
            'Startup Cost': 0.0,
            'Total Cost': 9500.25,
            'Plan Rows': 10000,
            'Actual Total Time': 1240.5,
            'Actual Rows': 9876,
            'Actual Loops': 1,
            Plans: [
              {
                'Node Type': 'Seq Scan',
                'Relation Name': 'invoices',
                'Startup Cost': 0.0,
                'Total Cost': 80.0,
                'Plan Rows': 100,
                'Actual Total Time': 2.1,
                'Actual Rows': 100,
                'Actual Loops': 1,
              },
              {
                'Node Type': 'Seq Scan',
                'Relation Name': 'line_items',
                'Startup Cost': 0.0,
                'Total Cost': 9200.0,
                'Plan Rows': 100,
                'Actual Total Time': 12.3,
                'Actual Rows': 99,
                'Actual Loops': 100,
              },
            ],
          },
        },
      ],
      null,
      2,
    ),
  },
]
