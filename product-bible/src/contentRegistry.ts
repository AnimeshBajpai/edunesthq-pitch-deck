import { lazy, type ComponentType } from 'react'

export interface PageDefinition {
  title: string
  path: string
  file: string
  group: string
  description: string
  section: string
}

const definitions: PageDefinition[] = [
  { title: 'Summary', path: '/', file: 'summary.mdx', group: 'Overview', section: 'Working draft', description: 'Short internal overview of the EduNestHQ intelligence layer and what this document currently covers.' },
  { title: 'Quiz Journey', path: '/quiz-journey', file: 'quiz-journey.mdx', group: 'Feature Journey', section: 'Closed loop walkthrough', description: 'Narrative walkthrough of the quiz flow with interactive iOS-style wireframes from creation to revision.' },
  { title: 'AI Assistant Journey', path: '/ai-assistant-journey', file: 'ai-assistant-journey.mdx', group: 'Feature Journey', section: 'Closed loop walkthrough', description: 'Narrative walkthrough of the WhatsApp AI assistant flow, from a parent question to a role-scoped answer, with the fine-grained access control model made visible.' },
]

const mdxModules = import.meta.glob('./content/**/*.mdx')
const rawModules = import.meta.glob('./content/**/*.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

export interface PageRecord extends PageDefinition {
  sourcePath: string
  rawSource: string
  loader: () => Promise<{ default: ComponentType<any> }>
  // Must be created once at module scope, not during render/useMemo: React discards
  // in-progress (suspended, not-yet-committed) render attempts, which would otherwise
  // recreate lazy() + its promise on every retry and suspend forever.
  Component: ComponentType<any>
}

export const pages: PageRecord[] = definitions.map((definition) => {
  const sourcePath = `./content/${definition.file}`
  const loader = (mdxModules[sourcePath] as PageRecord['loader'] | undefined) ?? (() => Promise.reject(new Error(`Missing MDX module for ${sourcePath}`)))
  return {
    ...definition,
    sourcePath,
    rawSource: rawModules[sourcePath] ?? '',
    loader,
    Component: lazy(loader),
  }
})

export const groupedPages = pages.reduce<Record<string, PageRecord[]>>((acc, page) => {
  acc[page.group] ??= []
  acc[page.group].push(page)
  return acc
}, {})

export const pageMap = new Map(pages.map((page) => [page.path, page]))
