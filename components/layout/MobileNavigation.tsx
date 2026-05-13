import React from 'react'
import { LayoutDashboard, Compass, Settings } from 'lucide-react'
import Link from 'next/link'

export function MobileNavigation() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-background border-t border-border z-50 flex items-center justify-around px-4">
      <Link href="/dashboard" className="flex flex-col items-center justify-center text-primary">
        <LayoutDashboard className="w-5 h-5 mb-1" />
        <span className="text-[10px] font-medium">Dashboard</span>
      </Link>
      
      <Link href="/" className="flex flex-col items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
        <Compass className="w-5 h-5 mb-1" />
        <span className="text-[10px] font-medium">New</span>
      </Link>

      <button className="flex flex-col items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
        <Settings className="w-5 h-5 mb-1" />
        <span className="text-[10px] font-medium">Settings</span>
      </button>
    </div>
  )
}
