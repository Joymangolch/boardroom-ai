import React from 'react'
import { motion } from 'framer-motion'
import { AnalysisStage } from '@/store/analysis-store'
import { Circle, Loader2 } from 'lucide-react'

const STAGES: { id: AnalysisStage; label: string }[] = [
  { id: 'analyzing_ceo', label: 'CEO analyzing market viability' },
  { id: 'analyzing_cto', label: 'CTO validating architecture' },
  { id: 'analyzing_marketing', label: 'Marketing identifying growth vectors' },
  { id: 'analyzing_finance', label: 'Finance calculating unit economics' },
  { id: 'synthesizing', label: 'Synthesizing executive intelligence' },
  { id: 'generating_artifacts', label: 'Generating strategic artifacts' },
]

export function LoadingOrchestrator({ currentStage }: { currentStage: AnalysisStage }) {
  if (currentStage === 'idle' || currentStage === 'complete' || currentStage === 'error') {
    return null
  }

  const currentIndex = STAGES.findIndex(s => s.id === currentStage)

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full max-w-md mx-auto space-y-8 p-8">
      <div className="relative flex items-center justify-center w-24 h-24 mb-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border-t-2 border-primary border-opacity-50"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          className="absolute inset-2 rounded-full border-b-2 border-accent border-opacity-50"
        />
        <Loader2 className="w-8 h-8 text-primary animate-pulse" />
      </div>

      <div className="w-full space-y-3">
        {STAGES.map((stage, index) => {
          const isCurrent = index === currentIndex

          return (
            <motion.div
              key={stage.id}
              animate={{ opacity: isCurrent ? 1 : 0.35 }}
              transition={{ duration: 0.5 }}
              className={`flex items-center space-x-4 p-3 rounded-md transition-colors ${
                isCurrent ? 'bg-muted/50 border border-border' : ''
              }`}
            >
              {isCurrent ? (
                <Loader2 className="w-5 h-5 text-accent animate-spin flex-shrink-0" />
              ) : (
                <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              )}
              <span
                className={`text-sm font-medium ${
                  isCurrent ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                {stage.label}
              </span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

