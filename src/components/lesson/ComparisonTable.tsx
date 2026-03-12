'use client'

import type { TableData } from '@/types'

interface ComparisonTableProps {
  title?: string
  data: TableData
}

export function ComparisonTable({ title, data }: ComparisonTableProps) {
  return (
    <div className="my-6 overflow-hidden rounded-lg border border-[var(--border-default)]">
      {title && (
        <div className="px-4 py-2 bg-[var(--border-subtle)] border-b border-[var(--border-default)]">
          <h4 className="text-sm font-semibold text-gray-400">{title}</h4>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[var(--border-subtle)]">
              {data.header.map((header, index) => (
                <th
                  key={index}
                  className="px-4 py-3 text-left text-sm font-semibold text-purple-400 border-b border-[var(--border-default)]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {data.rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="hover:bg-[var(--border-subtle)] transition-colors"
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-4 py-3 text-sm ${
                      cellIndex === 0 ? 'font-medium text-[var(--content-primary)]' : 'text-gray-400'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
