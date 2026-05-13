import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { AnalysisResults } from '@/store/analysis-store'
import { MarkdownRenderer } from '@/components/artifacts/MarkdownRenderer'
import { FileText, Map, PieChart } from 'lucide-react'

interface ArtifactViewerProps {
  results: AnalysisResults
}

export function ArtifactViewer({ results }: ArtifactViewerProps) {
  const artifacts = [
    {
      id: 'pitchdeck',
      title: 'Pitch Deck',
      icon: FileText,
      content: results.pitchDeck,
      description: 'Strategic narrative and investor presentation.',
    },
    {
      id: 'roadmap',
      title: 'Roadmap',
      icon: Map,
      content: results.roadmap,
      description: 'Product execution timeline and milestones.',
    },
    {
      id: 'budget',
      title: 'Budget',
      icon: PieChart,
      content: results.budget,
      description: 'Financial allocation and capital requirements.',
    },
  ]

  return (
    <Tabs defaultValue="pitchdeck" className="w-full h-full flex flex-col">
      <TabsList className="w-full justify-start border-b border-border rounded-none bg-transparent h-auto p-0 mb-4">
        {artifacts.map((artifact) => (
          <TabsTrigger
            key={artifact.id}
            value={artifact.id}
            className="data-[state=active]:bg-muted data-[state=active]:text-foreground text-muted-foreground rounded-t-md rounded-b-none border-b-2 border-transparent data-[state=active]:border-accent px-4 py-2 flex items-center gap-2"
          >
            <artifact.icon className="w-4 h-4" />
            {artifact.title}
          </TabsTrigger>
        ))}
      </TabsList>
      
      <div className="flex-1 overflow-hidden">
        {artifacts.map((artifact) => (
          <TabsContent key={artifact.id} value={artifact.id} className="h-full mt-0 focus-visible:outline-none">
            <Card className="border-none shadow-none bg-transparent h-full flex flex-col">
              <CardHeader className="px-0 pt-0 pb-4">
                <CardTitle className="text-xl font-heading">{artifact.title}</CardTitle>
                <CardDescription>{artifact.description}</CardDescription>
              </CardHeader>
              <CardContent className="px-0 flex-1 overflow-hidden">
                <ScrollArea className="h-full w-full pr-4">
                  <MarkdownRenderer content={artifact.content} />
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </div>
    </Tabs>
  )
}
