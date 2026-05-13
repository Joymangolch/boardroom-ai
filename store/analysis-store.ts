import { create } from 'zustand'

export type AnalysisStage = 
  | 'idle' 
  | 'analyzing_ceo' 
  | 'analyzing_cto' 
  | 'analyzing_marketing' 
  | 'analyzing_finance' 
  | 'synthesizing' 
  | 'generating_artifacts' 
  | 'complete' 
  | 'error'

export interface AnalysisResults {
  startupIdea: string
  ceoAnalysis: string
  ctoAnalysis: string
  marketingAnalysis: string
  financeAnalysis: string
  synthesis: string
  pitchDeck: string
  roadmap: string
  budget: string
}

interface AnalysisState {
  idea: string
  category: string
  status: AnalysisStage
  results: AnalysisResults | null
  error: string | null
  
  setIdea: (idea: string) => void
  setCategory: (category: string) => void
  setStatus: (status: AnalysisStage) => void
  setResults: (results: AnalysisResults) => void
  setError: (error: string | null) => void
  reset: () => void
}

export const useAnalysisStore = create<AnalysisState>((set) => ({
  idea: '',
  category: '',
  status: 'idle',
  results: null,
  error: null,
  
  setIdea: (idea) => set({ idea }),
  setCategory: (category) => set({ category }),
  setStatus: (status) => set({ status }),
  setResults: (results) => set({ results }),
  setError: (error) => set({ error }),
  reset: () => set({ idea: '', category: '', status: 'idle', results: null, error: null })
}))
