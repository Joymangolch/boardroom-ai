import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface MarkdownRendererProps {
  content: string
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="prose prose-invert max-w-none 
      prose-headings:font-heading prose-headings:tracking-tight
      prose-h1:text-2xl prose-h1:font-semibold prose-h1:mb-4 prose-h1:text-foreground
      prose-h2:text-xl prose-h2:font-medium prose-h2:mt-8 prose-h2:mb-4 prose-h2:text-foreground/90
      prose-h3:text-lg prose-h3:font-medium prose-h3:mt-6 prose-h3:mb-3 prose-h3:text-foreground/80
      prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-4
      prose-ul:list-disc prose-ul:ml-4 prose-ul:mb-4 prose-ul:text-muted-foreground
      prose-ol:list-decimal prose-ol:ml-4 prose-ol:mb-4 prose-ol:text-muted-foreground
      prose-li:mb-1
      prose-strong:text-foreground prose-strong:font-medium
      prose-table:w-full prose-table:border-collapse prose-table:mb-6
      prose-th:border prose-th:border-border prose-th:bg-muted/50 prose-th:px-4 prose-th:py-2 prose-th:text-left prose-th:font-medium prose-th:text-foreground
      prose-td:border prose-td:border-border prose-td:px-4 prose-td:py-2 prose-td:text-muted-foreground
    ">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </div>
  )
}
