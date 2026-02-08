
import { useEffect, useState } from 'react'
import VerticalStepper from '../components/VerticalStepper'
import Metadata from '../steps/Metadata'
import InputMapping from '../steps/InputMapping'
import OutputMapping from '../steps/OutputMapping'
import { SheetData } from '../types/sheet'

const sheetNames = ['Sheet1', 'Sheet2', 'Sheet3']

const fetchInputMapping = async (sheetName: string) => {
  const res = await fetch(`/api/input-mapping?sheet=${sheetName}`)
  return res.json()
}

const fetchOutputMapping = async (sheetName: string) => {
  const res = await fetch(`/api/output-mapping?sheet=${sheetName}`)
  return res.json()
}

export default function SheetStepperContainer() {
  const [selectedSheetIndex, setSelectedSheetIndex] = useState(0)

  const [sheets, setSheets] = useState<SheetData[]>(
    sheetNames.map((name) => ({
      sheetName: name,
      activeStep: 1,
      dirty: false,
      metadata: { name: '', type: '' },
      inputMapping: [],
      inputMappingLoaded: false,
      outputMapping: [],
      outputMappingLoaded: false,
    }))
  )

  const updateSheet = (index: number, updater: (s: SheetData) => SheetData) => {
    setSheets((prev) =>
      prev.map((s, i) => (i === index ? { ...updater(s), dirty: true } : s))
    )
  }

  const sheet = sheets[selectedSheetIndex]

  useEffect(() => {
    if (sheet.activeStep === 2 && !sheet.inputMappingLoaded) {
      fetchInputMapping(sheet.sheetName).then((data) => {
        updateSheet(selectedSheetIndex, (s) => ({ ...s, inputMapping: data, inputMappingLoaded: true }))
      })
    }
  }, [sheet.activeStep, selectedSheetIndex])

  useEffect(() => {
    if (sheet.activeStep === 3 && !sheet.outputMappingLoaded) {
      fetchOutputMapping(sheet.sheetName).then((data) => {
        updateSheet(selectedSheetIndex, (s) => ({ ...s, outputMapping: data, outputMappingLoaded: true }))
      })
    }
  }, [sheet.activeStep, selectedSheetIndex])

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {sheets.map((s, i) => (
          <button
            key={s.sheetName}
            onClick={() => setSelectedSheetIndex(i)}
            className={`rounded px-4 py-2 text-sm ${i === selectedSheetIndex ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
          >
            {s.sheetName}{s.dirty ? ' *' : ''}
          </button>
        ))}
      </div>

      <VerticalStepper
        activeStep={sheet.activeStep}
        setActiveStep={(step) =>
          updateSheet(selectedSheetIndex, (s) => ({ ...s, activeStep: step }))
        }
      >
        {sheet.activeStep === 1 && (
          <Metadata data={sheet} setData={(u) => updateSheet(selectedSheetIndex, u)} />
        )}
        {sheet.activeStep === 2 && (
          <InputMapping data={sheet} setData={(u) => updateSheet(selectedSheetIndex, u)} />
        )}
        {sheet.activeStep === 3 && (
          <OutputMapping data={sheet} />
        )}
      </VerticalStepper>
    </div>
  )
}
