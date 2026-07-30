import { MessageCircleMore, MessageSquarePlus, RotateCcw, Send, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { usePageContent } from '@/components/page-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

export function CommentThread() {
  const { headings, threads, activeAnchor, setActiveAnchor, createThread, addReply, toggleResolved } = usePageContent()
  const [draft, setDraft] = useState('')
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({})

  const anchors = useMemo(() => [{ id: 'general', label: 'General feedback', level: 2 }, ...headings], [headings])
  const visibleThreads = threads.filter((thread) => thread.anchor == activeAnchor)

  return (
    <Card className="glass-panel border-white/60 xl:sticky xl:top-24">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2"><MessageCircleMore className="h-4 w-4 text-primary" /> Inline comments</CardTitle>
            <CardDescription>Local review threads with anchor-aware comments, replies, resolve, and reopen.</CardDescription>
          </div>
          <Badge variant="secondary">{threads.filter((thread) => !thread.resolved).length} open</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {anchors.map((anchor) => (
            <button
              key={anchor.id}
              type="button"
              onClick={() => setActiveAnchor(anchor.id)}
              className={`rounded-full border px-3 py-1.5 text-sm transition ${activeAnchor == anchor.id ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground'}`}
            >
              {anchor.label}
            </button>
          ))}
        </div>
        <div className="rounded-3xl border border-border/70 p-4">
          <div className="flex items-center gap-2 text-sm font-medium"><MessageSquarePlus className="h-4 w-4 text-primary" /> Add a thread</div>
          <Input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Leave a comment for this section..." className="mt-3 rounded-2xl" />
          <Button className="mt-3 w-full" onClick={() => { if (draft.trim()) { createThread(draft.trim()); setDraft('') } }}><Send className="h-4 w-4" /> Post comment</Button>
        </div>
        <div className="space-y-3">
          {visibleThreads.length ? visibleThreads.map((thread) => (
            <div key={thread.id} className="rounded-3xl border border-border/70 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold">{thread.author}</div>
                  <div className="mt-2 text-sm leading-6 text-muted-foreground">{thread.body}</div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => toggleResolved(thread.id)}>{thread.resolved ? <RotateCcw className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}{thread.resolved ? 'Reopen' : 'Resolve'}</Button>
              </div>
              <div className="mt-3 space-y-3 border-t border-border pt-3">
                {thread.replies.map((reply) => <div key={reply.id} className="rounded-2xl bg-secondary/60 p-3 text-sm leading-6 text-muted-foreground"><span className="font-medium text-foreground">{reply.author}:</span> {reply.body}</div>)}
                <div className="flex gap-2">
                  <Input value={replyDrafts[thread.id] ?? ''} onChange={(event) => setReplyDrafts((current) => ({ ...current, [thread.id]: event.target.value }))} placeholder="Reply..." className="rounded-2xl" />
                  <Button variant="secondary" onClick={() => { const body = replyDrafts[thread.id]?.trim(); if (body) { addReply(thread.id, body); setReplyDrafts((current) => ({ ...current, [thread.id]: '' })) } }}>Reply</Button>
                </div>
              </div>
            </div>
          )) : <div className="rounded-3xl border border-dashed border-border p-4 text-sm leading-7 text-muted-foreground">No threads for this anchor yet. Add questions, concerns, or review notes here.</div>}
        </div>
      </CardContent>
    </Card>
  )
}
