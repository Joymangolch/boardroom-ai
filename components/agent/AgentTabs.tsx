import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { AnalysisResults } from '@/store/analysis-store'
import { MarkdownRenderer } from '@/components/artifacts/MarkdownRenderer'
import { Briefcase, Code, Megaphone, DollarSign, BrainCircuit } from 'lucide-react'

interface AgentTabsProps {
  results: AnalysisResults
}

export function AgentTabs({ results }: AgentTabsProps) {
  const agents = [
    {
      id: 'synthesis',
      title: 'Executive Synthesis',
      icon: BrainCircuit,
      content: results.synthesis,
      description: 'Overall strategic summary and next steps.',
    },
    {
      id: 'ceo',
      title: 'CEO Analysis',
      icon: Briefcase,
      content: results.ceoAnalysis,
      description: 'Market viability and strategic objectives.',
    },
    {
      id: 'cto',
      title: 'CTO Analysis',
      icon: Code,
      content: results.ctoAnalysis,
      description: 'Technical feasibility and architecture.',
    },
    {
      id: 'marketing',
      title: 'Marketing Analysis',
      icon: Megaphone,
      content: results.marketingAnalysis,
      description: 'Growth vectors and acquisition strategy.',
    },
    {
      id: 'finance',
      title: 'Finance Analysis',
      icon: DollarSign,
      content: results.financeAnalysis,
      description: 'Unit economics and funding requirements.',
    },
  ]

  return (
    <Tabs defaultValue="synthesis" className="w-full h-full flex flex-col">
      <TabsList className="w-full justify-start border-b border-border rounded-none bg-transparent h-auto p-0 mb-4 flex-wrap gap-2">
        {agents.map((agent) => (
          <TabsTrigger
            key={agent.id}
            value={agent.id}
            className="data-[state=active]:bg-muted data-[state=active]:text-foreground text-muted-foreground rounded-t-md rounded-b-none border-b-2 border-transparent data-[state=active]:border-primary px-4 py-2 flex items-center gap-2"
          >
            <agent.icon className="w-4 h-4" />
            {agent.title}
          </TabsTrigger>
        ))}
      </TabsList>
      
      <div className="flex-1 overflow-hidden">
        {agents.map((agent) => (
          <TabsContent key={agent.id} value={agent.id} className="h-full mt-0 focus-visible:outline-none">
            <Card className="border-none shadow-none bg-transparent h-full flex flex-col">
              <CardHeader className="px-0 pt-0 pb-4">
                <CardTitle className="text-xl font-heading">{agent.title}</CardTitle>
                <CardDescription>{agent.description}</CardDescription>
              </CardHeader>
              <CardContent className="px-0 flex-1 overflow-hidden">
                <ScrollArea className="h-full w-full pr-4">
                  <MarkdownRenderer content={agent.content} />
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </div>
    </Tabs>
  )
}
