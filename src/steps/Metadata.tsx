
import { SheetData } from '../types/sheet'

type Props = {
  data: SheetData
  setData: (updater: (s: SheetData) => SheetData) => void
}

export default function Metadata({ data, setData }: Props) {
  return (
    <div className="space-y-4">
      <input
        className="w-full border p-2"
        placeholder="Name"
        value={data.metadata.name}
        onChange={(e) => setData((prev) => ({ ...prev, metadata: { ...prev.metadata, name: e.target.value } }))}
      />
      <input
        className="w-full border p-2"
        placeholder="Type"
        value={data.metadata.type}
        onChange={(e) => setData((prev) => ({ ...prev, metadata: { ...prev.metadata, type: e.target.value } }))}
      />
    </div>
  )
}
