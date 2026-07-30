import { Menu, PanelLeftClose, PanelLeftOpen, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { groupedPages, type PageRecord } from '@/contentRegistry'
import { siteConfig } from '@/config/site'
import { SearchBar } from '@/components/SearchBar'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const SIDEBAR_COLLAPSED_KEY = 'product-bible:sidebar-collapsed'

export function AppShell({ pages, theme, toggleTheme, children }: { pages: PageRecord[]; theme: 'light' | 'dark'; toggleTheme: () => void; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === '1'
  })

  useEffect(() => {
    window.localStorage.setItem(SIDEBAR_COLLAPSED_KEY, collapsed ? '1' : '0')
  }, [collapsed])

  return (
    <div className="page-shell pb-10">
      <header className="no-print sticky top-4 z-40 mt-4">
        <div className="glass-panel flex items-center justify-between gap-2 rounded-3xl px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Button variant="ghost" size="icon" className="shrink-0 lg:hidden" onClick={() => setOpen((current) => !current)}><Menu className="h-5 w-5" /></Button>
            <Button
              variant="ghost"
              size="icon"
              className="hidden shrink-0 lg:inline-flex"
              onClick={() => setCollapsed((current) => !current)}
              title={collapsed ? 'Show Overview panel' : 'Hide Overview panel'}
            >
              {collapsed ? <PanelLeftOpen className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
            </Button>
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <div className="shrink-0 rounded-2xl bg-primary/10 p-2 text-primary"><Sparkles className="h-5 w-5" /></div>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold">{siteConfig.title}</div>
                <div className="hidden truncate text-xs text-muted-foreground sm:block">Internal working draft for cofounder discussion</div>
              </div>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <SearchBar pages={pages} />
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          </div>
        </div>
      </header>
      <div className={cn('mt-6 grid gap-6', collapsed ? 'lg:grid-cols-1' : 'lg:grid-cols-[320px_minmax(0,1fr)]')}>
        <aside className={cn('no-print', open ? 'block' : 'hidden', collapsed ? 'lg:hidden' : 'lg:block')}>
          <nav className="glass-panel sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-3xl p-4">
            {Object.entries(groupedPages).map(([group, items]) => (
              <div key={group} className="mb-6">
                <div className="px-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{group}</div>
                <div className="mt-3 space-y-1">
                  {items.map((item) => (
                    <NavLink key={item.path} to={item.path} onClick={() => setOpen(false)} className={({ isActive }) => cn('block rounded-2xl px-3 py-2.5 text-sm transition', isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground')}>
                      <div className="font-medium">{item.title}</div>
                      <div className="mt-1 text-xs leading-5 opacity-75">{item.section}</div>
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </aside>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          {children}
        </motion.div>
      </div>
    </div>
  )
}
