import * as React from 'react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface TabsProps {
  value: string
  onValueChange: (value: string) => void
  children: ReactNode
  className?: string
}

const TabsContext = React.createContext<{ value: string; onValueChange: (value: string) => void } | null>(null)

export function Tabs({ value, onValueChange, children, className }: TabsProps) {
  return <TabsContext.Provider value={{ value, onValueChange }}><div className={className}>{children}</div></TabsContext.Provider>
}

export function TabsList({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('inline-flex rounded-full border border-border bg-secondary/70 p-1', className)} {...props} />
}

export function TabsTrigger({ value, className, children }: React.ButtonHTMLAttributes<HTMLButtonElement> & { value: string }) {
  const context = React.useContext(TabsContext)
  if (!context) throw new Error('TabsTrigger must be used within Tabs')
  const active = context.value === value
  return (
    <button
      className={cn('rounded-full px-3 py-1.5 text-sm transition', active ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground', className)}
      onClick={() => context.onValueChange(value)}
      type="button"
    >
      {children}
    </button>
  )
}

export function TabsContent({ value, className, children }: React.HTMLAttributes<HTMLDivElement> & { value: string }) {
  const context = React.useContext(TabsContext)
  if (!context || context.value != value) return null
  return <div className={className}>{children}</div>
}
