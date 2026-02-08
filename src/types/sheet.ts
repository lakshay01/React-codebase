
export type MappingRow = {
  source: string
  target: string
}

export type SheetData = {
  sheetName: string
  activeStep: number
  dirty: boolean
  metadata: {
    name: string
    type: string
  }
  inputMapping: MappingRow[]
  inputMappingLoaded: boolean
  outputMapping: MappingRow[]
  outputMappingLoaded: boolean
}
