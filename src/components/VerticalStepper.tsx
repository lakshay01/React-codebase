
import { ReactNode } from 'react'

type Props = {
  activeStep: number
  setActiveStep: (step: number) => void
  children: ReactNode
}

const steps = [
  { id: 1, title: 'Metadata' },
  { id: 2, title: 'Input Mapping' },
  { id: 3, title: 'Output Mapping' },
]

export default function VerticalStepper({ activeStep, setActiveStep, children }: Props) {
  return (
    <div className="flex gap-8">
      <div className="w-64">
        {steps.map((step, index) => {
          const isActive = step.id === activeStep
          const isCompleted = step.id < activeStep

          return (
            <div key={step.id} onClick={() => setActiveStep(step.id)} className="flex cursor-pointer gap-4">
              <div className="flex flex-col items-center">
                <div className={
                  `flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold ` +
                  (isCompleted ? 'bg-green-600 text-white' : isActive ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600')
                }>
                  {isCompleted ? '✓' : step.id}
                </div>
                {index !== steps.length - 1 && <div className="mt-1 h-10 w-px bg-gray-300" />}
              </div>
              <div className="pb-6 font-medium">{step.title}</div>
            </div>
          )
        })}
      </div>

      <div className="flex-1 rounded border bg-white p-6 shadow">
        {children}
      </div>
    </div>
  )
}
