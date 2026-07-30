import type { ReactNode } from 'react'
import { AlertTriangle, Info, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

const config = {
  info: {
    icon: Info,
    className: 'border-sky-500/20 bg-sky-500/8 text-sky-900 dark:text-sky-100',
    label: 'Insight',
  },
  warning: {
    icon: AlertTriangle,
    className: 'border-amber-500/20 bg-amber-500/8 text-amber-900 dark:text-amber-100',
    label: 'Watchout',
  },
  success: {
    icon: Sparkles,
    className: 'border-emerald-500/20 bg-emerald-500/8 text-emerald-900 dark:text-emerald-100',
    label: 'Why it matters',
  },
} as const

export function Callout({ type = 'info', title, children }: { type?: keyof typeof config; title?: string; children: ReactNode }) {
  const item = config[type]
  const Icon = item.icon
  return (
    <div className={cn('my-6 rounded-3xl border p-5', item.className)}>
      <div className="flex items-start gap-3">
        <div className="mt-0.5 rounded-full bg-white/60 p-2 dark:bg-slate-950/40">
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] opacity-70">{title ?? item.label}</div>
          <div className="mt-2 text-sm leading-7">{children}</div>
        </div>
      </div>
    </div>
  )
}
