
import { SheetData } from '../types/sheet'

type Props = {
  data: SheetData
}

export default function OutputMapping({ data }: Props) {
  if (!data.outputMappingLoaded) {
    return <div className="text-gray-500">Loading output mapping...</div>
  }
  return <pre className="text-sm text-gray-700">{JSON.stringify(data.outputMapping, null, 2)}</pre>
}
