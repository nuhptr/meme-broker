import type { Key, ReactNode } from "react"

/**
 * Column definition contract for the generic DataTable component.
 */
export interface DataTableColumn<T> {
   header: ReactNode
   cell: (row: T, index: number) => ReactNode
   headClassName?: string
   cellClassName?: string
}

/**
 * Props contract for the generic DataTable component.
 */
export interface DataTableProps<T> {
   columns: DataTableColumn<T>[]
   data: T[]
   rowKey: (row: T, index: number) => Key
   tableClassName?: string
   headerClassName?: string
   headerRowClassName?: string
   headerCellClassName?: string
   bodyRowClassName?: string
   bodyCellClassName?: string
}
