import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ExternalLink,
  Filter,
  Lock,
  Mic,
  Paperclip,
  Phone,
  RotateCcw,
  ShieldCheck,
  Smile,
  Video,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type StageKey = 'ask' | 'clarify' | 'answer' | 'teacher' | 'principal' | 'denied' | 'policy' | 'audit'

const phoneFont = {
  fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', system-ui, sans-serif",
} as const

const initialRevealByStage: Record<StageKey, boolean> = {
  ask: false,
  clarify: false,
  answer: true,
  teacher: false,
  principal: false,
  denied: false,
  policy: false,
  audit: false,
}

const kids = [
  { id: 'aarav', name: 'Aarav Mehta', grade: 'Grade 6 · Section B', exam: 'Mathematics — Fractions unit test', when: 'Friday, 14 Nov · 10:00 AM', room: 'Room 6B' },
  { id: 'diya', name: 'Diya Mehta', grade: 'Grade 3 · Section A', exam: 'EVS — Term 2 assessment', when: 'Monday, 17 Nov · 9:30 AM', room: 'Room 3A' },
] as const

const teacherQuestions = [
  { q: 'How many students submitted last night\u2019s homework in 6B?', a: '27 of 31 submitted (87%). 4 pending: Kabir, Meera, Yusuf, Riya.', deeplink: 'Open homework tracker · Class 6B' },
  { q: 'Which concepts did 6B struggle with most this week?', a: 'Equivalent fractions (38% accuracy) and unlike-denominator comparisons (44%).', deeplink: 'Open class insights · Class 6B' },
  { q: 'Who scored below 50% on Tuesday\u2019s quiz?', a: '4 students: Aarav, Inaaya, Vivaan, Siya — all in your Class 6B roster.', deeplink: 'Open revision planner · Class 6B' },
] as const

const principalQuestions = [
  { q: 'Which classes need urgent intervention this week?', a: 'Grade 6B (fractions) and Grade 8A (chemical reactions) are trending below target on two consecutive checks.', deeplink: 'Open principal dashboard · At-risk classes' },
  { q: 'How does this term\u2019s completion rate compare to last term?', a: 'Homework completion is up 6 points school-wide (81% → 87%); Grade 7 is the biggest gain.', deeplink: 'Open principal dashboard · Trends' },
  { q: 'Which teachers might need support with quiz turnaround time?', a: '2 teachers have quizzes pending review for 3+ days — flagged for a check-in, not named here.', deeplink: 'Open principal dashboard · Teacher workload' },
] as const

const deniedExamples = [
  {
    persona: 'Parent',
    q: 'What did the other kids in Aarav\u2019s class score on the quiz?',
    reason: 'Parents can only see their own child\u2019s results — other students\u2019 scores are outside this account\u2019s access.',
    suggestion: 'Want Aarav\u2019s own score and class average instead?',
  },
  {
    persona: 'Teacher',
    q: 'Show me attendance for Grade 9, Section C.',
    reason: 'This account is scoped to Grade 6, Section B only — you\u2019re not assigned to Grade 9C.',
    suggestion: 'I can show Grade 6B attendance, or you can request access from your admin.',
  },
] as const

const policyMatrix = [
  {
    row: 'Own child\u2019s scores, attendance & exam schedule',
    detail: 'A parent account can only resolve questions against the specific student IDs linked to that parent — never a classmate\u2019s record, even in the same class.',
    access: { Parent: 'full', Teacher: 'full', Principal: 'full' } as Record<string, Access>,
  },
  {
    row: 'Class-level aggregate performance',
    detail: 'Aggregated, de-identified stats (averages, completion rate, concept accuracy) for a teacher\u2019s own assigned class, or any class for a principal.',
    access: { Parent: 'none', Teacher: 'scoped', Principal: 'full' } as Record<string, Access>,
  },
  {
    row: 'Other students\u2019 individual scores',
    detail: 'Named, student-level results outside your own child or your own assigned class are never surfaced by the assistant, regardless of how the question is phrased.',
    access: { Parent: 'none', Teacher: 'none', Principal: 'scoped' } as Record<string, Access>,
  },
  {
    row: 'School-wide trends & risk flags',
    detail: 'Cross-class, cross-grade intelligence used for planning and intervention — reserved for principal and admin roles.',
    access: { Parent: 'none', Teacher: 'none', Principal: 'full' } as Record<string, Access>,
  },
  {
    row: 'Teacher notes & private remarks',
    detail: 'Free-text notes a teacher writes for their own reference are never exposed to parents or other teachers via the assistant.',
    access: { Parent: 'none', Teacher: 'scoped', Principal: 'scoped' } as Record<string, Access>,
  },
] as const

type Access = 'full' | 'scoped' | 'none'

const roleColumns = ['Parent', 'Teacher', 'Principal'] as const

const auditLog = [
  { persona: 'Parent', name: 'Priya Mehta', question: 'When is Aarav\u2019s next exam?', scope: 'Own child · Aarav Mehta', time: 'Today · 9:12 AM', status: 'answered' },
  { persona: 'Teacher', name: 'Ms. Sharma', question: 'Homework submission rate for 6B?', scope: 'Class 6B aggregate', time: 'Today · 8:40 AM', status: 'answered' },
  { persona: 'Parent', name: 'Rohan Gupta', question: 'What did other kids score on the quiz?', scope: 'Blocked · outside policy', time: 'Yesterday · 6:05 PM', status: 'blocked' },
  { persona: 'Principal', name: 'Dr. Kapoor', question: 'Which classes need intervention this week?', scope: 'School-wide trends', time: 'Yesterday · 4:22 PM', status: 'answered' },
  { persona: 'Teacher', name: 'Mr. Verma', question: 'Show me Grade 9C attendance.', scope: 'Blocked · not assigned to class', time: 'Mon · 11:02 AM', status: 'blocked' },
] as const

function WhatsAppFrame({
  contactName,
  contactSubtitle,
  onReset,
  children,
}: {
  contactName: string
  contactSubtitle: string
  onReset: () => void
  children: React.ReactNode
}) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  })

  return (
    <div className="mx-auto min-w-0 w-full max-w-[393px]" style={phoneFont}>
      <div className="aspect-[393/852] rounded-[62px] bg-[#111214] p-3 shadow-[0_30px_70px_rgba(15,23,42,0.28)] dark:bg-black">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[48px] border border-white/10 bg-[#e9edf0] text-[#101828] dark:border-white/5 dark:bg-[#0b141a] dark:text-white">
          <div className="pointer-events-none absolute inset-x-0 top-3 z-10 flex justify-center">
            <div className="h-[26px] w-[100px] rounded-full bg-[#0a0a0b]" />
          </div>
          <div className="flex shrink-0 items-center justify-between px-6 pb-1 pt-4 text-[13px] font-semibold text-[#111827]/80 dark:text-white/80">
            <span>9:41</span>
            <div className="flex items-center gap-1.5">
              <span>5G</span>
              <span className="rounded-full border border-current px-1.5 py-0.5 text-[10px] leading-none">89%</span>
            </div>
          </div>
          <div className="shrink-0 bg-[#008069] px-3 pb-3 pt-1 text-white dark:bg-[#005c4b]">
            <div className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-[12px] font-semibold">EH</div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[14px] font-semibold">{contactName}</div>
                <div className="truncate text-[10.5px] text-white/75">{contactSubtitle}</div>
              </div>
              <Video className="h-4 w-4 shrink-0" />
              <Phone className="h-3.5 w-3.5 shrink-0" />
              <button type="button" onClick={onReset} className="shrink-0 rounded-full bg-white/15 px-2 py-1 text-[10px] font-medium">
                Reset
              </button>
            </div>
          </div>
          <div
            ref={scrollRef}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3 [-webkit-overflow-scrolling:touch] [scrollbar-width:thin]"
            style={{ backgroundColor: '#eae6df', backgroundImage: 'radial-gradient(rgba(0,0,0,0.03) 1px, transparent 1px)', backgroundSize: '14px 14px' }}
          >
            {children}
          </div>
          <div className="shrink-0 border-t border-black/5 bg-[#f0f2f5] px-3 py-2.5 dark:border-white/10 dark:bg-[#101a20]">
            <div className="flex items-center gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-full bg-white px-3 py-2 text-[12px] text-[#8696a0] dark:bg-[#1f2c33] dark:text-white/50">
                <Smile className="h-4 w-4 shrink-0" />
                <span className="flex-1 truncate">Message</span>
                <Paperclip className="h-4 w-4 shrink-0" />
              </div>
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#008069] text-white dark:bg-[#005c4b]">
                <Mic className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AppFrame({
  title,
  subtitle,
  onReset,
  children,
}: {
  title: string
  subtitle: string
  onReset: () => void
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto min-w-0 w-full max-w-[393px]" style={phoneFont}>
      <div className="aspect-[393/852] rounded-[62px] bg-[#111214] p-3 shadow-[0_30px_70px_rgba(15,23,42,0.28)] dark:bg-black">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[48px] border border-white/10 bg-[#f4f5f7] text-[#101828] dark:border-white/5 dark:bg-[#111317] dark:text-white">
          <div className="pointer-events-none absolute inset-x-0 top-3 z-10 flex justify-center">
            <div className="h-[26px] w-[100px] rounded-full bg-[#0a0a0b]" />
          </div>
          <div className="flex shrink-0 items-center justify-between px-6 pb-1 pt-4 text-[13px] font-semibold text-[#111827]/80 dark:text-white/80">
            <span>9:41</span>
            <div className="flex items-center gap-1.5">
              <span>5G</span>
              <span className="rounded-full border border-current px-1.5 py-0.5 text-[10px] leading-none">89%</span>
            </div>
          </div>
          <div className="shrink-0 border-b border-black/5 bg-white/82 px-5 pb-3 pt-2 backdrop-blur dark:border-white/10 dark:bg-[#111317]/88">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#2563eb] dark:text-[#7dd3fc]">Access &amp; trust</div>
                <div className="mt-1 text-[17px] font-semibold tracking-[-0.02em]">{title}</div>
                <div className="text-[12px] text-[#667085] dark:text-white/60">{subtitle}</div>
              </div>
              <button type="button" onClick={onReset} className="rounded-full bg-[#e9eef8] px-3 py-1.5 text-[11px] font-medium text-[#2563eb] transition hover:bg-[#dfe7f6] dark:bg-white/10 dark:text-white">
                Reset
              </button>
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#f4f5f7] px-4 py-4 dark:bg-[#111317] [-webkit-overflow-scrolling:touch] [scrollbar-width:thin]">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

function ChatBubble({ from, children, time }: { from: 'user' | 'assistant'; children: React.ReactNode; time: string }) {
  return (
    <div className={cn('mb-2 flex', from === 'user' ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[82%] rounded-[16px] px-3 py-2 text-[13px] leading-5 shadow-sm',
          from === 'user' ? 'rounded-tr-[4px] bg-[#d9fdd3] text-[#111b21]' : 'rounded-tl-[4px] bg-white text-[#111b21]',
        )}
      >
        {children}
        <div className="mt-1 text-right text-[10px] text-[#667781]">{time}</div>
      </div>
    </div>
  )
}

function QuickReplyChip({ label, sub, onClick }: { label: string; sub: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-[14px] border border-[#008069]/30 bg-white px-3 py-2 text-left transition hover:border-[#008069] hover:bg-[#e7f7f2]"
    >
      <div className="text-[13px] font-semibold text-[#075e54]">{label}</div>
      <div className="text-[11px] text-[#667781]">{sub}</div>
    </button>
  )
}

function DeeplinkCard({ label }: { label: string }) {
  return (
    <div className="mt-1.5 flex items-center justify-between gap-2 rounded-[12px] border border-[#008069]/25 bg-[#f0fbf8] px-3 py-2">
      <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#075e54]">
        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
        <span>{label}</span>
      </div>
      <span className="shrink-0 rounded-full bg-[#075e54] px-2 py-0.5 text-[10px] font-medium text-white">Open app</span>
    </div>
  )
}

function LockedBubble({ reason, suggestion }: { reason: string; suggestion: string }) {
  return (
    <div className="mb-2 flex justify-start">
      <div className="max-w-[85%] rounded-[16px] rounded-tl-[4px] border border-[#f3d0d0] bg-[#fff5f5] px-3 py-2 text-[13px] leading-5 text-[#111b21] shadow-sm">
        <div className="mb-1 flex items-center gap-1.5 text-[11.5px] font-semibold text-[#b42318]">
          <Lock className="h-3.5 w-3.5" />
          Not available on this account
        </div>
        <div>{reason}</div>
        <div className="mt-1.5 rounded-[10px] bg-white/70 px-2 py-1.5 text-[12px] text-[#344054]">{suggestion}</div>
      </div>
    </div>
  )
}

function accessLabel(access: Access) {
  if (access === 'full') return { text: 'Full', className: 'bg-[#dcfce7] text-[#166534] dark:bg-emerald-500/15 dark:text-emerald-300' }
  if (access === 'scoped') return { text: 'Scoped', className: 'bg-[#fef3c7] text-[#92400e] dark:bg-amber-500/15 dark:text-amber-300' }
  return { text: 'None', className: 'bg-[#fee2e2] text-[#991b1b] dark:bg-rose-500/15 dark:text-rose-300' }
}

export function AiAssistantJourneyWireframe({ stage = 'ask' }: { stage?: StageKey }) {
  const [selectedChild, setSelectedChild] = useState<(typeof kids)[number] | null>(null)
  const [revealed, setRevealed] = useState(initialRevealByStage[stage])
  const [teacherIndex, setTeacherIndex] = useState(0)
  const [principalIndex, setPrincipalIndex] = useState(0)
  const [deniedIndex, setDeniedIndex] = useState(0)
  const [expandedRow, setExpandedRow] = useState<number | null>(0)
  const [auditFilter, setAuditFilter] = useState<'All' | 'Parent' | 'Teacher' | 'Principal'>('All')

  useEffect(() => {
    setSelectedChild(null)
    setRevealed(initialRevealByStage[stage])
    setTeacherIndex(0)
    setPrincipalIndex(0)
    setDeniedIndex(0)
    setExpandedRow(0)
    setAuditFilter('All')
  }, [stage])

  const reset = () => {
    setSelectedChild(null)
    setRevealed(initialRevealByStage[stage])
    setTeacherIndex(0)
    setPrincipalIndex(0)
    setDeniedIndex(0)
    setExpandedRow(0)
    setAuditFilter('All')
  }

  const filteredAudit = auditFilter === 'All' ? auditLog : auditLog.filter((entry) => entry.persona === auditFilter)

  if (stage === 'ask') {
    return (
      <WhatsAppFrame contactName="EduNestHQ Assistant" contactSubtitle="Online · Parent account · Priya Mehta" onReset={reset}>
        <ChatBubble from="user" time="9:11 AM">
          Hi, when is the next exam scheduled?
        </ChatBubble>
        <div className="mb-1 flex justify-start">
          <div className="flex items-center gap-1 rounded-[14px] rounded-tl-[4px] bg-white px-3 py-2 shadow-sm">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8696a0] [animation-delay:-0.2s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8696a0] [animation-delay:-0.1s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8696a0]" />
          </div>
        </div>
        <div className="mt-2 rounded-[12px] border border-dashed border-[#98a2b3]/50 bg-white/60 p-2.5 text-[11px] text-[#475467]">
          The assistant reads the question, resolves the asking account&apos;s identity and role, then checks what data that identity is entitled to before it ever drafts an answer.
        </div>
      </WhatsAppFrame>
    )
  }

  if (stage === 'clarify') {
    return (
      <WhatsAppFrame contactName="EduNestHQ Assistant" contactSubtitle="Online · Parent account · Priya Mehta" onReset={reset}>
        <ChatBubble from="user" time="9:11 AM">
          Hi, when is the next exam scheduled?
        </ChatBubble>
        <ChatBubble from="assistant" time="9:11 AM">
          You have two children linked to this account. Who is this about?
        </ChatBubble>
        {!selectedChild ? (
          <div className="mt-1 space-y-1.5">
            {kids.map((kid) => (
              <QuickReplyChip key={kid.id} label={kid.name} sub={kid.grade} onClick={() => setSelectedChild(kid)} />
            ))}
          </div>
        ) : (
          <>
            <ChatBubble from="user" time="9:12 AM">
              {selectedChild.name}
            </ChatBubble>
            <ChatBubble from="assistant" time="9:12 AM">
              Got it — here&apos;s {selectedChild.name.split(' ')[0]}&apos;s next exam:
              <div className="mt-1 font-semibold">{selectedChild.exam}</div>
              <div>{selectedChild.when} · {selectedChild.room}</div>
              <DeeplinkCard label="View exam details in app" />
            </ChatBubble>
          </>
        )}
      </WhatsAppFrame>
    )
  }

  if (stage === 'answer') {
    const kid = kids[0]
    return (
      <WhatsAppFrame contactName="EduNestHQ Assistant" contactSubtitle="Online · Parent account · Priya Mehta" onReset={reset}>
        <ChatBubble from="user" time="9:11 AM">
          Hi, when is the next exam scheduled?
        </ChatBubble>
        <ChatBubble from="assistant" time="9:11 AM">
          You have two children linked to this account. Who is this about?
        </ChatBubble>
        <ChatBubble from="user" time="9:12 AM">
          {kid.name}
        </ChatBubble>
        <ChatBubble from="assistant" time="9:12 AM">
          Got it — here&apos;s {kid.name.split(' ')[0]}&apos;s next exam:
          <div className="mt-1 font-semibold">{kid.exam}</div>
          <div>{kid.when} · {kid.room}</div>
          <DeeplinkCard label="View exam details in app" />
        </ChatBubble>
        <ChatBubble from="user" time="9:13 AM">
          Thank you! Can you also remind me what topics to help him revise?
        </ChatBubble>
        <ChatBubble from="assistant" time="9:13 AM">
          Sure — his last quiz flagged equivalent fractions and comparing unlike denominators as the weaker spots.
          <DeeplinkCard label="Open Aarav's revision pack" />
        </ChatBubble>
      </WhatsAppFrame>
    )
  }

  if (stage === 'teacher') {
    const item = teacherQuestions[teacherIndex]
    return (
      <WhatsAppFrame contactName="EduNestHQ Assistant" contactSubtitle="Online · Teacher account · Ms. Sharma" onReset={reset}>
        <ChatBubble from="user" time="8:40 AM">
          {item.q}
        </ChatBubble>
        <ChatBubble from="assistant" time="8:40 AM">
          {item.a}
          <DeeplinkCard label={item.deeplink} />
        </ChatBubble>
        <button
          type="button"
          onClick={() => setTeacherIndex((i) => (i + 1) % teacherQuestions.length)}
          className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#008069]/30 bg-white px-3 py-1.5 text-[11px] font-medium text-[#075e54] transition hover:bg-[#e7f7f2]"
        >
          <RotateCcw className="h-3 w-3" />
          Try another teacher question
        </button>
        <div className="mt-2 rounded-[12px] border border-dashed border-[#98a2b3]/50 bg-white/60 p-2.5 text-[11px] text-[#475467]">
          Same assistant, different identity: this account only resolves against Ms. Sharma&apos;s assigned class roster — Class 6B.
        </div>
      </WhatsAppFrame>
    )
  }

  if (stage === 'principal') {
    const item = principalQuestions[principalIndex]
    return (
      <WhatsAppFrame contactName="EduNestHQ Assistant" contactSubtitle="Online · Principal account · Dr. Kapoor" onReset={reset}>
        <ChatBubble from="user" time="4:22 PM">
          {item.q}
        </ChatBubble>
        <ChatBubble from="assistant" time="4:22 PM">
          {item.a}
          <DeeplinkCard label={item.deeplink} />
        </ChatBubble>
        <button
          type="button"
          onClick={() => setPrincipalIndex((i) => (i + 1) % principalQuestions.length)}
          className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#008069]/30 bg-white px-3 py-1.5 text-[11px] font-medium text-[#075e54] transition hover:bg-[#e7f7f2]"
        >
          <RotateCcw className="h-3 w-3" />
          Try another principal question
        </button>
        <div className="mt-2 rounded-[12px] border border-dashed border-[#98a2b3]/50 bg-white/60 p-2.5 text-[11px] text-[#475467]">
          Principal accounts see cross-class, school-wide intelligence — but individual named comparisons between teachers still stay out of scope.
        </div>
      </WhatsAppFrame>
    )
  }

  if (stage === 'denied') {
    const item = deniedExamples[deniedIndex]
    return (
      <WhatsAppFrame contactName="EduNestHQ Assistant" contactSubtitle={`Online · ${item.persona} account`} onReset={reset}>
        <ChatBubble from="user" time="6:05 PM">
          {item.q}
        </ChatBubble>
        <LockedBubble reason={item.reason} suggestion={item.suggestion} />
        <button
          type="button"
          onClick={() => setDeniedIndex((i) => (i + 1) % deniedExamples.length)}
          className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#008069]/30 bg-white px-3 py-1.5 text-[11px] font-medium text-[#075e54] transition hover:bg-[#e7f7f2]"
        >
          <RotateCcw className="h-3 w-3" />
          Try another blocked example
        </button>
        <div className="mt-2 flex items-center gap-1.5 rounded-[12px] border border-dashed border-[#98a2b3]/50 bg-white/60 p-2.5 text-[11px] text-[#475467]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#075e54]" />
          The decline itself is logged — nothing is silently guessed or approximated to fill the gap.
        </div>
      </WhatsAppFrame>
    )
  }

  if (stage === 'policy') {
    return (
      <AppFrame title="Access policy" subtitle="Who can see what, by design" onReset={reset}>
        <div className="space-y-2">
          {policyMatrix.map((row, index) => {
            const isOpen = expandedRow === index
            return (
              <div key={row.row} className="overflow-hidden rounded-[18px] border border-black/5 bg-white dark:border-white/10 dark:bg-[#171a20]">
                <button
                  type="button"
                  onClick={() => setExpandedRow(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left"
                >
                  <span className="text-[12.5px] font-medium leading-4">{row.row}</span>
                  <ChevronDown className={cn('h-4 w-4 shrink-0 text-[#667085] transition-transform', isOpen && 'rotate-180')} />
                </button>
                <div className="flex items-center gap-1.5 px-3 pb-2.5">
                  {roleColumns.map((col) => {
                    const meta = accessLabel(row.access[col])
                    return (
                      <span key={col} className={cn('rounded-full px-2 py-0.5 text-[10px] font-semibold', meta.className)}>
                        {col}: {meta.text}
                      </span>
                    )
                  })}
                </div>
                {isOpen && (
                  <div className="border-t border-black/5 bg-[#f8fafc] px-3 py-2.5 text-[11.5px] leading-4 text-[#475467] dark:border-white/10 dark:bg-white/[0.03] dark:text-white/65">
                    {row.detail}
                  </div>
                )}
              </div>
            )
          })}
        </div>
        <div className="mt-3 flex items-center gap-1.5 rounded-[14px] border border-dashed border-[#98a2b3]/40 p-2.5 text-[11px] text-[#475467] dark:text-white/55">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#2563eb]" />
          This matrix is enforced server-side as fine-grained access rules, not client-side hiding — the assistant can&apos;t be prompted around it.
        </div>
      </AppFrame>
    )
  }

  // audit
  return (
    <AppFrame title="Activity & audit log" subtitle="Every question, answered or blocked" onReset={reset}>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {(['All', 'Parent', 'Teacher', 'Principal'] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setAuditFilter(option)}
            className={cn(
              'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition',
              auditFilter === option
                ? 'border-[#2563eb] bg-[#2563eb] text-white'
                : 'border-[#d0d5dd] bg-white text-[#344054] hover:border-[#98a2b3] dark:border-white/15 dark:bg-white/5 dark:text-white/75',
            )}
          >
            {option === 'All' && <Filter className="h-3 w-3" />}
            {option}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {filteredAudit.map((entry, index) => (
          <div key={index} className="rounded-[16px] border border-black/5 bg-white p-3 dark:border-white/10 dark:bg-[#171a20]">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[12px] font-semibold">{entry.name} <span className="font-normal text-[#667085] dark:text-white/55">· {entry.persona}</span></div>
                <div className="mt-0.5 text-[12px] leading-4">{entry.question}</div>
              </div>
              <span
                className={cn(
                  'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold',
                  entry.status === 'blocked'
                    ? 'bg-[#fee2e2] text-[#991b1b] dark:bg-rose-500/15 dark:text-rose-300'
                    : 'bg-[#dcfce7] text-[#166534] dark:bg-emerald-500/15 dark:text-emerald-300',
                )}
              >
                {entry.status === 'blocked' ? 'Blocked' : 'Answered'}
              </span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[10.5px] text-[#667085] dark:text-white/55">
              <span className="inline-flex items-center gap-1"><Check className="h-3 w-3" />{entry.scope}</span>
              <span>{entry.time}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-[14px] border border-dashed border-[#98a2b3]/40 p-2.5 text-[11px] text-[#475467] dark:text-white/55">
        Every exchange — answered or declined — is recorded with the account, the resolved scope, and the outcome, so access can be reviewed later, not just enforced in the moment.
      </div>
    </AppFrame>
  )
}
