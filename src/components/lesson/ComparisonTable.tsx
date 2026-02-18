'use client'

import type { TableData } from '@/types'

interface ComparisonTableProps {
  title?: string
  data: TableData
}

export function ComparisonTable({ title, data }: ComparisonTableProps) {
  return (
    <div className="my-6 overflow-hidden rounded-lg border border-white/10">
      {title && (
        <div className="px-4 py-2 bg-white/5 border-b border-white/10">
          <h4 className="text-sm font-semibold text-gray-400">{title}</h4>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-white/5">
              {data.header.map((header, index) => (
                <th
                  key={index}
                  className="px-4 py-3 text-left text-sm font-semibold text-purple-400 border-b border-white/10"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {data.rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="hover:bg-white/5 transition-colors"
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-4 py-3 text-sm ${
                      cellIndex === 0 ? 'font-medium text-white' : 'text-gray-400'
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
