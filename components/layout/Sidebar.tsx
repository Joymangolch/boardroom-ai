import React from 'react'
import { FolderKanban, LayoutDashboard, Settings, Compass, Sparkles } from 'lucide-react'
import Link from 'next/link'

export function Sidebar() {
  return (
    <div className="hidden md:flex w-64 h-full flex-col bg-sidebar border-r border-sidebar-border">
      <div className="p-6 border-b border-sidebar-border flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="font-heading font-semibold text-lg tracking-tight text-sidebar-foreground">
          OS Intelligence
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
        <div className="space-y-2">
          <h3 className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Platform
          </h3>
          <nav className="space-y-1">
            <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md bg-sidebar-accent text-sidebar-accent-foreground">
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </Link>
            <Link href="/" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground transition-colors">
              <Compass className="w-4 h-4" />
              New Analysis
            </Link>
          </nav>
        </div>

        <div className="space-y-2">
          <h3 className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            History
          </h3>
          <nav className="space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground transition-colors">
              <FolderKanban className="w-4 h-4" />
              Saved Scenarios
            </button>
          </nav>
        </div>
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground transition-colors">
          <Settings className="w-4 h-4" />
          Settings
        </button>
      </div>
    </div>
  )
}
