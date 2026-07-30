import type { ReactNode } from 'react'
import { Check, ChevronRight, ClipboardList, LineChart, MessageSquareText, ScanSearch, ShieldAlert, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

function PhoneFrame({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-[280px] rounded-[32px] border border-white/20 bg-slate-950 p-3 shadow-2xl"><div className="overflow-hidden rounded-[24px] bg-white dark:bg-slate-900">{children}</div></div>
}

export function ParentDigestMockup() {
  return (
    <PhoneFrame>
      <div className="space-y-4 bg-gradient-to-br from-white to-sky-50 p-5 dark:from-slate-900 dark:to-slate-800">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-sky-600">Weekly digest</div>
            <div className="text-lg font-semibold">Rohan · Class 6B</div>
          </div>
          <Badge>Improving</Badge>
        </div>
        <Card className="rounded-2xl p-4">
          <div className="text-sm font-semibold">This week at a glance</div>
          <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
            <div className="flex items-center justify-between"><span>Strength</span><span>Reading comprehension</span></div>
            <div className="flex items-center justify-between"><span>Needs support</span><span>Fractions</span></div>
            <div className="flex items-center justify-between"><span>Assigned revision</span><span>2 worksheets</span></div>
          </div>
        </Card>
        <div className="rounded-2xl border border-sky-100 bg-white/80 p-4 text-sm leading-6 text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300">
          Try one kitchen activity this weekend: ask Rohan to divide 4 rotis equally among 6 people, then explain the fraction aloud.
        </div>
      </div>
    </PhoneFrame>
  )
}

export function PrincipalDashboardMockup() {
  return (
    <Card className="overflow-hidden p-0">
      <div className="grid gap-0 lg:grid-cols-[280px_1fr]">
        <div className="border-b border-border/70 bg-slate-950 p-6 text-white lg:border-b-0 lg:border-r">
          <div className="text-sm font-semibold">School Health Dashboard</div>
          <div className="mt-5 space-y-3 text-sm text-slate-300">
            <div className="rounded-2xl border border-white/10 p-4"><div className="text-xs uppercase tracking-[0.2em] text-slate-400">Classes at risk</div><div className="mt-2 text-3xl font-semibold text-white">4</div></div>
            <div className="rounded-2xl border border-white/10 p-4"><div className="text-xs uppercase tracking-[0.2em] text-slate-400">Curriculum drift</div><div className="mt-2 text-3xl font-semibold text-white">8%</div></div>
          </div>
        </div>
        <div className="grid gap-4 bg-white p-6 dark:bg-slate-950 md:grid-cols-2">
          {['Learning outcomes', 'Teacher support', 'Assessment quality', 'Intervention tracking'].map((card, index) => (
            <div key={card} className="rounded-3xl border border-border bg-slate-50/80 p-5 dark:bg-slate-900/70">
              <div className="flex items-center justify-between"><div className="font-semibold">{card}</div><LineChart className="h-4 w-4 text-primary" /></div>
              <div className="mt-4 h-28 rounded-2xl bg-gradient-to-r from-sky-100 via-violet-100 to-emerald-100 dark:from-sky-950 dark:via-violet-950 dark:to-emerald-950" />
              <div className="mt-3 text-sm text-muted-foreground">{['Fractions recovery', 'Section 7A needs coaching', 'Question difficulty unbalanced', '3 interventions on track'][index]}</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}

export function PaperCaptureMockup() {
  const items = [
    ['Attendance register', 'Attendance auto-updated'],
    ['Marks register', 'Question-wise marks digitized'],
    ['Homework notebook', 'Completion status synced'],
    ['Homework diary', 'Assignments updated'],
  ]
  return (
    <Card className="my-6 overflow-hidden p-6">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-dashed border-primary/30 bg-gradient-to-br from-sky-50 to-violet-50 p-6 dark:from-slate-900 dark:to-slate-800">
          <div className="flex items-center gap-3"><div className="rounded-full bg-primary/10 p-3"><ScanSearch className="h-5 w-5 text-primary" /></div><div><div className="font-semibold">Paper-first capture</div><div className="text-sm text-muted-foreground">No typing required</div></div></div>
          <div className="mt-5 rounded-3xl border border-border bg-white p-4 shadow-sm dark:bg-slate-950">
            <div className="aspect-[4/3] rounded-2xl border border-dashed border-border bg-slate-100 dark:bg-slate-900" />
            <div className="mt-3 flex items-center justify-between text-sm"><span>Photo taken at 8:12 AM</span><Badge variant="success">Processed</Badge></div>
          </div>
        </div>
        <div className="space-y-3">
          {items.map(([title, outcome]) => (
            <div key={title} className="flex items-start gap-3 rounded-2xl border border-border p-4">
              <div className="rounded-full bg-emerald-500/10 p-2"><Check className="h-4 w-4 text-emerald-500" /></div>
              <div><div className="font-medium">{title}</div><div className="text-sm text-muted-foreground">{outcome}</div></div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}

export function RevisionPackMockup() {
  return (
    <Card className="my-6 overflow-hidden p-0">
      <div className="grid gap-0 md:grid-cols-[1fr_320px]">
        <div className="p-6">
          <div className="flex items-center gap-3"><Badge>Automatic revision</Badge><span className="text-sm text-muted-foreground">Fractions · Class 5 · 14 students</span></div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {['Concept summary', 'Practice set', 'Mini reassessment'].map((item) => (
              <div key={item} className="rounded-3xl border border-border bg-slate-50/80 p-5 dark:bg-slate-900/60"><div className="font-semibold">{item}</div><div className="mt-2 text-sm text-muted-foreground">Generated from weak concepts and assigned automatically.</div></div>
            ))}
          </div>
          <div className="mt-6 rounded-3xl border border-primary/15 bg-primary/5 p-5 text-sm leading-7 text-slate-700 dark:text-slate-200">Teacher does not author worksheets manually. The system analyses the assessment, prepares the pack, assigns it as homework, and measures whether the gap closes.</div>
        </div>
        <div className="border-t border-border bg-slate-950 p-6 text-white md:border-l md:border-t-0">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Progress</div>
          <div className="mt-3 space-y-4">
            {['Worksheet completion 81%', 'Parent viewed digest 69%', 'Mini reassessment gain +14 pts'].map((item) => <div key={item} className="rounded-2xl border border-white/10 p-4 text-sm">{item}</div>)}
          </div>
        </div>
      </div>
    </Card>
  )
}

export function AssessmentWorkspaceMockup() {
  const chips = [
    ['Weak concept', 'Equivalent fractions'],
    ['Recommended action', '15-minute reteach + practice set'],
    ['Parent message', 'Ready to send'],
  ]
  return (
    <Card className="my-6 p-6">
      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3"><Sparkles className="h-5 w-5 text-primary" /><div className="font-semibold">Assessment intelligence workspace</div></div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {['Question 4 accuracy 32%', 'Question 7 accuracy 41%', 'Section B pacing issue', 'Class average +6 after revision'].map((item) => <div key={item} className="rounded-2xl border border-border p-4 text-sm text-muted-foreground">{item}</div>)}
          </div>
        </div>
        <div className="space-y-3 rounded-3xl border border-border bg-slate-50/80 p-5 dark:bg-slate-900/70">
          {chips.map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-border bg-background p-4">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
              <div className="mt-2 text-sm font-medium">{value}</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}

export function WorkflowStrip({ items }: { items: string[] }) {
  return (
    <div className="my-6 flex flex-wrap gap-3">
      {items.map((item, index) => (
        <div key={item} className={cn('flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground', index == items.length - 1 && 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300')}>
          {index == 0 ? <ClipboardList className="h-4 w-4" /> : index == items.length - 1 ? <ShieldAlert className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          <span>{item}</span>
        </div>
      ))}
    </div>
  )
}

export function CollaborationMockup() {
  return (
    <Card className="my-6 p-6">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center gap-3"><MessageSquareText className="h-5 w-5 text-primary" /><div className="font-semibold">Inline comments</div></div>
          <div className="rounded-3xl border border-border bg-slate-50/80 p-5 dark:bg-slate-900/70">
            <div className="flex items-center justify-between text-sm font-medium"><span>Assessment Intelligence section</span><Badge variant="secondary">2 open</Badge></div>
            <div className="mt-4 rounded-2xl border border-border bg-background p-4 text-sm text-muted-foreground">“Add one example for multi-subject remedial scheduling.”</div>
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-slate-950 p-5 text-white">
          <div className="text-sm font-semibold">Decision review feed</div>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <div className="rounded-2xl border border-white/10 p-4">Paper-first launch decision accepted.</div>
            <div className="rounded-2xl border border-white/10 p-4">Teacher analytics framed as coaching, not surveillance.</div>
          </div>
        </div>
      </div>
    </Card>
  )
}
