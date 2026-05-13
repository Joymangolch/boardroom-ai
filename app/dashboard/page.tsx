"use client"

import React, { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useAnalysisStore, AnalysisStage } from '@/store/analysis-store'
import { Sidebar } from '@/components/layout/Sidebar'
import { MobileNavigation } from '@/components/layout/MobileNavigation'
import { LoadingOrchestrator } from '@/components/workflow/LoadingOrchestrator'
import { AgentTabs } from '@/components/agent/AgentTabs'
import { ArtifactViewer } from '@/components/artifacts/ArtifactViewer'
import { AlertCircle } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'

export default function DashboardPage() {
  const router = useRouter()
  const { idea, category, status, results, error, setStatus, setResults, setError } = useAnalysisStore()
  const hasStarted = useRef(false)

  useEffect(() => {
    if (!idea) {
      router.push('/')
      return
    }

    if (status === 'idle' && !hasStarted.current) {
      hasStarted.current = true
      startAnalysis()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idea, status, router])

  const startAnalysis = async () => {
    const stages: AnalysisStage[] = [
      'analyzing_ceo',
      'analyzing_cto',
      'analyzing_marketing',
      'analyzing_finance',
      'synthesizing',
      'generating_artifacts',
    ]

    // Start at the first stage immediately
    setStatus(stages[0])
    let currentStageIndex = 0

    // Cycle through stages every 7s so the UI stays alive for the full 60s n8n workflow
    const interval = setInterval(() => {
      currentStageIndex = (currentStageIndex + 1) % stages.length
      setStatus(stages[currentStageIndex])
    }, 7000)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea, category }),
      })

      clearInterval(interval)

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || `Request failed with status ${response.status}`)
      }

      setResults(data)
      setStatus('complete')
    } catch (err: any) {
      clearInterval(interval)
      setError(err.message || 'An unexpected error occurred')
      setStatus('error')
    }
  }


  return (
    <div className="flex h-screen w-full bg-background text-foreground overflow-hidden">
      <Sidebar />

      <main className="flex-1 flex flex-col h-full overflow-hidden pb-16 md:pb-0">
        {/* Header */}
        <header className="h-16 flex-shrink-0 border-b border-border flex items-center px-6">
          <div className="flex flex-col">
            <h1 className="font-heading font-semibold text-lg line-clamp-1">{idea || 'Loading...'}</h1>
            {category && <span className="text-xs text-muted-foreground uppercase tracking-wider">{category}</span>}
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden p-4 md:p-6">
          {status === 'error' && (
            <div className="max-w-2xl mx-auto mt-8">
              <Alert variant="destructive" className="border-destructive/50 bg-destructive/10 text-destructive-foreground">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Analysis Failed</AlertTitle>
                <AlertDescription className="mt-2">
                  <p>{error}</p>
                  <Button variant="outline" className="mt-4 border-destructive/20 hover:bg-destructive/20" onClick={() => router.push('/')}>
                    Try again
                  </Button>
                </AlertDescription>
              </Alert>
            </div>
          )}

          {status !== 'idle' && status !== 'complete' && status !== 'error' && (
            <div className="h-full flex items-center justify-center">
              <LoadingOrchestrator currentStage={status} />
            </div>
          )}

          {status === 'complete' && results && (
            <div className="h-full flex flex-col xl:flex-row gap-6">
              {/* Main Analysis Area */}
              <div className="flex-1 h-full min-w-0 border border-border rounded-lg bg-card p-4 flex flex-col">
                <AgentTabs results={results} />
              </div>

              {/* Artifact Drawer (Side Panel on Desktop, bottom stacked on mobile) */}
              <div className="xl:w-[400px] flex-shrink-0 h-[500px] xl:h-full border border-border rounded-lg bg-card p-4 flex flex-col">
                <ArtifactViewer results={results} />
              </div>
            </div>
          )}
        </div>
      </main>

      <MobileNavigation />
    </div>
  )
}
