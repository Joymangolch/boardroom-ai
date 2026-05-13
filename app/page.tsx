"use client"

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Terminal } from 'lucide-react'
import { useAnalysisStore } from '@/store/analysis-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const EXAMPLE_IDEAS = [
  { idea: "AI platform for startup automation", category: "AI/SaaS" },
  { idea: "Direct-to-consumer Ayurvedic skincare", category: "E-commerce" },
  { idea: "B2B marketplace for industrial raw materials", category: "Marketplace" },
]

export default function LandingPage() {
  const [inputIdea, setInputIdea] = useState('')
  const [inputCategory, setInputCategory] = useState('')
  const router = useRouter()
  const { setIdea, setCategory, reset } = useAnalysisStore()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputIdea.trim()) return

    reset()
    setIdea(inputIdea)
    setCategory(inputCategory || 'General')
    router.push('/dashboard')
  }

  const handleExampleClick = (idea: string, category: string) => {
    setInputIdea(idea)
    setInputCategory(category)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/30">
      {/* Navigation */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-heading font-semibold text-lg tracking-tight">OS Intelligence</span>
        </div>
        <div className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <Terminal className="w-4 h-4" />
          <span>v1.0.0</span>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 w-full"
        >
          <Badge variant="outline" className="border-primary/50 text-primary px-4 py-1.5 rounded-full text-xs font-medium tracking-wide uppercase bg-primary/5">
            Multi-Agent Architecture
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-heading font-semibold tracking-tighter leading-[1.1] text-foreground">
            A calm operating system <br className="hidden md:block" />
            <span className="text-muted-foreground">for startup intelligence.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Submit your idea. Our AI executive team will orchestrate market validation, technical architecture, and financial modeling in seconds.
          </p>

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="mt-12 w-full max-w-2xl mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                placeholder="Describe your startup idea..."
                className="h-14 bg-card border-border text-base shadow-sm focus-visible:ring-primary rounded-md flex-[2]"
                value={inputIdea}
                onChange={(e) => setInputIdea(e.target.value)}
              />
              <Input
                placeholder="Category (e.g. AI, SaaS)"
                className="h-14 bg-card border-border text-base shadow-sm focus-visible:ring-primary rounded-md flex-1"
                value={inputCategory}
                onChange={(e) => setInputCategory(e.target.value)}
              />
              <Button 
                type="submit" 
                disabled={!inputIdea.trim()}
                className="h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-md shadow-sm transition-all"
              >
                Synthesize
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </form>

          {/* Examples */}
          <div className="pt-12 text-left w-full max-w-2xl mx-auto">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              Or try an example
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {EXAMPLE_IDEAS.map((ex, i) => (
                <Card 
                  key={i} 
                  className="bg-card border-border cursor-pointer hover:border-primary/50 transition-colors group"
                  onClick={() => handleExampleClick(ex.idea, ex.category)}
                >
                  <CardContent className="p-4">
                    <p className="text-sm text-foreground font-medium mb-1 line-clamp-2 group-hover:text-primary transition-colors">
                      {ex.idea}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {ex.category}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
