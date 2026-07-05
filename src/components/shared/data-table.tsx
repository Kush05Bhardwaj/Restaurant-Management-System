"use client"

import { cn } from "@/lib/utils"

export type DataTableColumn<T> = {
  key: keyof T | string
  header: string
  cell?: (row: T) => React.ReactNode
  className?: string
}

export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  className,
}: {
  data: T[]
  columns: DataTableColumn<T>[]
  className?: string
}) {
  return (
    <div className={cn("overflow-hidden rounded-lg border", className)}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-sm">
          <thead className="bg-muted/60 text-muted-foreground">
            <tr>
              {columns.map((column) => (
                <th key={String(column.key)} className={cn("px-4 py-3 text-left font-medium", column.className)}>
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {data.map((row, rowIndex) => (
              <tr key={String(row.id ?? rowIndex)} className="bg-card transition-colors hover:bg-muted/40">
                {columns.map((column) => (
                  <td key={String(column.key)} className={cn("px-4 py-3", column.className)}>
                    {column.cell ? column.cell(row) : String(row[column.key] ?? "")}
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
