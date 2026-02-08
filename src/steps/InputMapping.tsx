
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { SheetData } from '../types/sheet'

type Props = {
  data: SheetData
  setData: (updater: (s: SheetData) => SheetData) => void
}

export default function InputMapping({ data, setData }: Props) {
  return (
    <div className="ag-theme-alpine h-[300px]">
      <AgGridReact
        rowData={data.inputMapping}
        columnDefs={[
          { field: 'source', editable: true },
          { field: 'target', editable: true },
        ]}
        onCellValueChanged={(e) => {
          const rows = [...data.inputMapping]
          rows[e.rowIndex!] = e.data!
          setData((prev) => ({ ...prev, inputMapping: rows }))
        }}
      />
    </div>
  )
}
