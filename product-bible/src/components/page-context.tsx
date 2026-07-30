import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { slugify } from '@/lib/utils'
import type { PageRecord } from '@/contentRegistry'

export interface HeadingAnchor {
  id: string
  label: string
  level: number
}

export interface CommentReply {
  id: string
  author: string
  body: string
  createdAt: string
}

export interface CommentItem {
  id: string
  anchor: string
  author: string
  body: string
  createdAt: string
  resolved: boolean
  replies: CommentReply[]
}

interface PageContextValue {
  page: PageRecord
  headings: HeadingAnchor[]
  threads: CommentItem[]
  activeAnchor: string
  setActiveAnchor: (value: string) => void
  createThread: (body: string, anchor?: string) => void
  addReply: (threadId: string, body: string) => void
  toggleResolved: (threadId: string) => void
  commentCountFor: (anchor: string) => number
}

const PageContentContext = createContext<PageContextValue | null>(null)

function parseHeadingLabel(raw: string) {
  return raw.replace(/<[^>]+>/g, '').replace(/[`*_]/g, '').trim()
}

export function extractHeadings(rawSource: string): HeadingAnchor[] {
  const headings: HeadingAnchor[] = []
  const pattern = /^(##|###)\s+(.+)$/gm
  for (const match of rawSource.matchAll(pattern)) {
    const level = match[1] == '##' ? 2 : 3
    const label = parseHeadingLabel(match[2])
    headings.push({ id: slugify(label), label, level })
  }
  return headings
}

export function PageContentProvider({ page, children }: { page: PageRecord; children: ReactNode }) {
  const headings = useMemo(() => extractHeadings(page.rawSource), [page.rawSource])
  const storageKey = `product-bible-comments:${page.path}`
  const [threads, setThreads] = useState<CommentItem[]>([])
  const [activeAnchor, setActiveAnchor] = useState(headings[0]?.id ?? 'general')

  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey)
      setThreads(stored ? JSON.parse(stored) : [])
      setActiveAnchor(headings[0]?.id ?? 'general')
    } catch {
      setThreads([])
    }
  }, [storageKey, headings])

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(threads))
  }, [storageKey, threads])

  const createThread = (body: string, anchor?: string) => {
    const target = anchor ?? activeAnchor
    setThreads((current) => [
      {
        id: crypto.randomUUID(),
        anchor: target,
        author: 'Editor',
        body,
        createdAt: new Date().toISOString(),
        resolved: false,
        replies: [],
      },
      ...current,
    ])
  }

  const addReply = (threadId: string, body: string) => {
    setThreads((current) => current.map((thread) => thread.id == threadId ? {
      ...thread,
      replies: [...thread.replies, { id: crypto.randomUUID(), author: 'Editor', body, createdAt: new Date().toISOString() }],
    } : thread))
  }

  const toggleResolved = (threadId: string) => {
    setThreads((current) => current.map((thread) => thread.id == threadId ? { ...thread, resolved: !thread.resolved } : thread))
  }

  const value: PageContextValue = {
    page,
    headings,
    threads,
    activeAnchor,
    setActiveAnchor,
    createThread,
    addReply,
    toggleResolved,
    commentCountFor: (anchor) => threads.filter((thread) => thread.anchor == anchor && !thread.resolved).length,
  }

  return <PageContentContext.Provider value={value}>{children}</PageContentContext.Provider>
}

export function usePageContent() {
  const context = useContext(PageContentContext)
  if (!context) throw new Error('usePageContent must be used within PageContentProvider')
  return context
}
