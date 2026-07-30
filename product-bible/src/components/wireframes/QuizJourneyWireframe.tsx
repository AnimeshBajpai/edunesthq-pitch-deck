import { useEffect, useRef, useState } from 'react'
import { Check, Home, ListChecks, MessageCircle, RotateCcw, Send, UserRound, Users, WandSparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

type StageKey = 'setup' | 'preview' | 'distribute' | 'attempt' | 'result' | 'digest' | 'insights' | 'revision'
type ScreenKey = StageKey | 'confirmation'

type QuestionKey = 'q1' | 'q2'

type ChoiceValue = 'A' | 'B' | 'C'

const phoneFont = {
  fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', system-ui, sans-serif",
} as const

const initialScreenByStage: Record<StageKey, ScreenKey> = {
  setup: 'setup',
  preview: 'preview',
  distribute: 'distribute',
  attempt: 'attempt',
  result: 'result',
  digest: 'digest',
  insights: 'insights',
  revision: 'revision',
}

const quizVariants = [
  {
    title: 'Fractions quick check',
    blurb: '6 questions · 8 minutes · balances fluency and one word problem.',
    questions: ['Equivalent fractions', 'Comparing unlike denominators', 'One applied pizza-share problem'],
  },
  {
    title: 'Fractions exit ticket',
    blurb: '5 questions · 7 minutes · lighter wording for mixed-confidence students.',
    questions: ['Visual fraction strips', 'Ascending order', 'One story problem using sharing'],
  },
  {
    title: 'Fractions confidence rebuild',
    blurb: '6 questions · 9 minutes · easier entry, stronger checkpoint on comparison.',
    questions: ['Naming fractions', 'Finding equivalent pairs', 'Choosing the larger fraction'],
  },
] as const

const strugglingConcepts = [
  { label: 'Equivalent fractions', accuracy: 38, note: 'Question 2 and Question 4 both dipped.' },
  { label: 'Comparing unlike denominators', accuracy: 44, note: 'Most errors came from cross-multiplication shortcuts.' },
  { label: 'Word problem transfer', accuracy: 51, note: 'Students solved the numbers but missed the context.' },
]

const revisionStudents = [
  { id: 'aarav', name: 'Aarav Mehta', score: '4/10', status: 'Needs guided practice' },
  { id: 'inaaya', name: 'Inaaya Singh', score: '5/10', status: 'Retry after class recap' },
  { id: 'vivaan', name: 'Vivaan Rao', score: '5/10', status: 'Weak on comparison questions' },
  { id: 'siya', name: 'Siya Patel', score: '3/10', status: 'Needs parent-supported revision' },
] as const

const tabs = [
  [Home, 'Home'],
  [ListChecks, 'Classes'],
  [MessageCircle, 'Messages'],
  [UserRound, 'Me'],
] as const

const subjectCatalog: Record<string, Record<string, Record<string, string[]>>> = {
  Mathematics: {
    Fractions: {
      'Equivalent & comparing': ['Fractions as parts of a whole', 'Comparing unlike denominators'],
      Operations: ['Adding fractions', 'Subtracting fractions'],
    },
    Geometry: {
      Angles: ['Types of angles', 'Angle sum property'],
    },
  },
  Science: {
    Light: {
      Reflection: ['Laws of reflection', 'Plane mirrors'],
    },
    'Motion & Force': {
      'Force basics': ['Balanced and unbalanced forces'],
    },
  },
  English: {
    Grammar: {
      Tenses: ['Present tense', 'Past tense'],
    },
    Writing: {
      'Paragraph writing': ['Topic sentences', 'Supporting details'],
    },
  },
}

const defaultSelectedSubjects = ['Mathematics']
const defaultSelectedChapters: Record<string, string[]> = { Mathematics: ['Fractions'] }
const defaultSelectedSections: Record<string, string[]> = { 'Mathematics::Fractions': ['Equivalent & comparing'] }
const defaultSelectedSubtopics: Record<string, string[]> = {
  'Mathematics::Fractions::Equivalent & comparing': ['Fractions as parts of a whole'],
}

function toggleValue(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value]
}

function IOSPhoneFrame({
  title,
  subtitle,
  largeTitle,
  screen,
  onReset,
  children,
}: {
  title: string
  subtitle: string
  largeTitle?: boolean
  screen: ScreenKey
  onReset: () => void
  children: React.ReactNode
}) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [screen])

  return (
    <div className="mx-auto w-full max-w-[393px]" style={phoneFont}>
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
                <div className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#2563eb] dark:text-[#7dd3fc]">Quiz journey</div>
                {largeTitle ? (
                  <>
                    <div className="mt-2 text-[13px] font-medium text-[#475467] dark:text-white/60">{title}</div>
                    <div className="text-[27px] font-semibold tracking-[-0.03em]">{subtitle}</div>
                  </>
                ) : (
                  <>
                    <div className="mt-1 text-[17px] font-semibold tracking-[-0.02em]">{title}</div>
                    <div className="text-[12px] text-[#667085] dark:text-white/60">{subtitle}</div>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={onReset}
                className="rounded-full bg-[#e9eef8] px-3 py-1.5 text-[11px] font-medium text-[#2563eb] transition hover:bg-[#dfe7f6] dark:bg-white/10 dark:text-white"
              >
                Reset
              </button>
            </div>
          </div>
          <div
            ref={scrollRef}
            data-screen={screen}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#f4f5f7] px-4 py-4 dark:bg-[#111317] [-webkit-overflow-scrolling:touch] [scrollbar-width:thin]"
          >
            {children}
          </div>
          <div className="shrink-0 border-t border-black/5 bg-white/90 px-4 py-3 backdrop-blur dark:border-white/10 dark:bg-[#111317]/92">
            <div className="grid grid-cols-4 gap-2 text-center text-[11px] text-[#667085] dark:text-white/55">
              {tabs.map(([Icon, label], index) => (
                <div key={String(label)} className={cn('rounded-2xl px-2 py-2', index === 1 && 'bg-[#e9eef8] text-[#2563eb] dark:bg-white/10 dark:text-white')}>
                  <Icon className="mx-auto h-4 w-4" />
                  <div className="mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Surface({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('rounded-[24px] border border-black/5 bg-white p-4 shadow-[0_10px_25px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-[#171a20]', className)}>{children}</div>
}

function SelectRow({
  label,
  subtitle,
  active,
  variant,
  onClick,
}: {
  label: string
  subtitle?: string
  active: boolean
  variant: 'checkbox' | 'radio'
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-3 rounded-[18px] border p-3 text-left transition',
        active ? 'border-[#2563eb] bg-[#eff6ff] dark:border-[#7dd3fc] dark:bg-[#112135]' : 'border-black/5 bg-white hover:bg-[#f4f7fb] dark:border-white/10 dark:bg-[#171a20] dark:hover:bg-white/5',
      )}
    >
      <div
        className={cn(
          'flex h-5 w-5 shrink-0 items-center justify-center border transition',
          variant === 'checkbox' ? 'rounded-[6px]' : 'rounded-full',
          active ? 'border-[#2563eb] bg-[#2563eb] text-white' : 'border-[#cbd5e1] bg-transparent text-transparent dark:border-white/25',
        )}
      >
        <Check className="h-3.5 w-3.5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[14px] font-medium">{label}</div>
        {subtitle && <div className="mt-0.5 text-[11px] leading-4 text-[#667085] dark:text-white/55">{subtitle}</div>}
      </div>
    </button>
  )
}

function Chip({
  label,
  active,
  onClick,
  small,
}: {
  label: string
  active: boolean
  onClick: () => void
  small?: boolean
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-left font-medium transition',
        small ? 'text-[11px]' : 'text-[12px]',
        active
          ? 'border-[#2563eb] bg-[#2563eb] text-white'
          : 'border-[#d0d5dd] bg-white text-[#344054] hover:border-[#98a2b3] dark:border-white/15 dark:bg-white/5 dark:text-white/75',
      )}
    >
      {active && <Check className="h-3 w-3" />}
      {label}
    </button>
  )
}

function Segmented({
  options,
  value,
  onChange,
}: {
  options: string[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="grid grid-cols-3 gap-1 rounded-[18px] bg-[#eceff4] p-1 dark:bg-white/10">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={cn('rounded-[14px] px-3 py-2 text-[12px] font-medium transition', value === option ? 'bg-white text-[#111827] shadow-sm dark:bg-[#171a20] dark:text-white' : 'text-[#667085] dark:text-white/65')}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

function ActionButton({
  children,
  onClick,
  variant = 'primary',
  disabled,
}: {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'w-full rounded-[18px] px-4 py-3 text-[14px] font-semibold transition',
        variant === 'primary'
          ? 'bg-[#2563eb] text-white shadow-[0_12px_24px_rgba(37,99,235,0.26)] hover:bg-[#1d4ed8] disabled:bg-[#93c5fd]'
          : 'bg-[#e9eef8] text-[#2563eb] hover:bg-[#dfe7f6] dark:bg-white/10 dark:text-white dark:hover:bg-white/15',
        disabled && 'cursor-not-allowed opacity-60',
      )}
    >
      {children}
    </button>
  )
}

function ChannelToggle({
  title,
  subtitle,
  active,
  onClick,
}: {
  title: string
  subtitle: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn('w-full rounded-[20px] border p-4 text-left transition', active ? 'border-[#2563eb] bg-[#eff6ff] dark:border-[#7dd3fc] dark:bg-[#112135]' : 'border-black/5 bg-white dark:border-white/10 dark:bg-[#171a20]')}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-[15px] font-semibold">{title}</div>
          <div className="mt-1 text-[12px] text-[#667085] dark:text-white/60">{subtitle}</div>
        </div>
        <div className={cn('flex h-6 w-11 items-center rounded-full px-1 transition', active ? 'bg-[#2563eb] justify-end' : 'bg-[#d0d5dd] dark:bg-white/15 justify-start')}>
          <div className="h-4 w-4 rounded-full bg-white shadow-sm" />
        </div>
      </div>
    </button>
  )
}

function AnswerChoice({
  label,
  text,
  active,
  onClick,
}: {
  label: ChoiceValue
  text: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn('flex w-full items-start gap-3 rounded-[20px] border p-3 text-left transition', active ? 'border-[#2563eb] bg-[#eff6ff] dark:border-[#7dd3fc] dark:bg-[#112135]' : 'border-black/5 bg-white dark:border-white/10 dark:bg-[#171a20]')}
    >
      <div className={cn('mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-semibold', active ? 'border-[#2563eb] bg-[#2563eb] text-white' : 'border-[#cbd5e1] text-[#667085] dark:border-white/20 dark:text-white/55')}>
        {label}
      </div>
      <div className="text-[13px] leading-5">{text}</div>
    </button>
  )
}

export function QuizJourneyWireframe({ stage = 'setup' }: { stage?: StageKey }) {
  const [screen, setScreen] = useState<ScreenKey>(initialScreenByStage[stage])
  const [difficulty, setDifficulty] = useState('Medium')
  const [variantIndex, setVariantIndex] = useState(0)
  const [sendInApp, setSendInApp] = useState(true)
  const [sendWhatsapp, setSendWhatsapp] = useState(true)
  const [answers, setAnswers] = useState<Record<QuestionKey, ChoiceValue>>({ q1: 'B', q2: 'A' })
  const [selectedStudents, setSelectedStudents] = useState<string[]>(revisionStudents.map((student) => student.id))
  const [multiSubject, setMultiSubject] = useState(false)
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(defaultSelectedSubjects)
  const [selectedChapters, setSelectedChapters] = useState<Record<string, string[]>>(defaultSelectedChapters)
  const [selectedSections, setSelectedSections] = useState<Record<string, string[]>>(defaultSelectedSections)
  const [selectedSubtopics, setSelectedSubtopics] = useState<Record<string, string[]>>(defaultSelectedSubtopics)

  useEffect(() => {
    setScreen(initialScreenByStage[stage])
  }, [stage])

  const marks = (answers.q1 === 'B' ? 1 : 0) + (answers.q2 === 'A' ? 1 : 0)
  const scoreText = `${marks * 5}/10`
  const selectedCount = selectedStudents.length
  const variant = quizVariants[variantIndex]

  const reset = () => {
    setScreen(initialScreenByStage[stage])
    setDifficulty('Medium')
    setVariantIndex(0)
    setSendInApp(true)
    setSendWhatsapp(true)
    setAnswers({ q1: 'B', q2: 'A' })
    setSelectedStudents(revisionStudents.map((student) => student.id))
    setMultiSubject(false)
    setSelectedSubjects(defaultSelectedSubjects)
    setSelectedChapters(defaultSelectedChapters)
    setSelectedSections(defaultSelectedSections)
    setSelectedSubtopics(defaultSelectedSubtopics)
  }

  const toggleStudent = (id: string) => {
    setSelectedStudents((current) => current.includes(id) ? current.filter((studentId) => studentId !== id) : [...current, id])
  }

  const toggleSubject = (subject: string) => {
    if (multiSubject) {
      setSelectedSubjects((current) => toggleValue(current, subject))
    } else {
      setSelectedSubjects([subject])
    }
  }

  const toggleChapter = (subject: string, chapter: string) => {
    setSelectedChapters((current) => ({ ...current, [subject]: toggleValue(current[subject] ?? [], chapter) }))
  }

  const toggleSection = (subject: string, chapter: string, section: string) => {
    const key = `${subject}::${chapter}`
    setSelectedSections((current) => ({ ...current, [key]: toggleValue(current[key] ?? [], section) }))
  }

  const toggleSubtopic = (subject: string, chapter: string, section: string, subtopic: string) => {
    const key = `${subject}::${chapter}::${section}`
    setSelectedSubtopics((current) => ({ ...current, [key]: toggleValue(current[key] ?? [], subtopic) }))
  }

  const totalSubtopics = Object.values(selectedSubtopics).reduce((sum, list) => sum + list.length, 0)
  const briefText = selectedSubjects.length === 0 || totalSubtopics === 0
    ? 'Pick at least one subject and sub-topic to generate a quiz.'
    : `${selectedSubjects.join(' + ')} quiz covering ${totalSubtopics} sub-topic${totalSubtopics === 1 ? '' : 's'} at ${difficulty.toLowerCase()} difficulty — an 8-minute classroom check before today\u2019s practice period.`

  const screenMeta: Record<ScreenKey, { title: string; subtitle: string; largeTitle?: boolean }> = {
    setup: { title: multiSubject ? 'Multi-subject' : (selectedSubjects[0] ?? 'Class 6'), subtitle: 'Build quiz', largeTitle: true },
    preview: { title: 'Generated quiz', subtitle: 'Review draft' },
    distribute: { title: 'Distribution', subtitle: 'Choose channels' },
    attempt: { title: 'Fractions quiz', subtitle: 'Student attempt' },
    result: { title: 'Submitted', subtitle: 'Instant result' },
    digest: { title: 'Parent digest', subtitle: 'Weekly summary' },
    insights: { title: 'Class summary', subtitle: 'Where the class struggled' },
    revision: { title: 'Revision pack', subtitle: 'Target the lower band' },
    confirmation: { title: 'Loop closed', subtitle: 'Revision sent' },
  }

  return (
    <IOSPhoneFrame {...screenMeta[screen]} screen={screen} onReset={reset}>
      {screen === 'setup' && (
        <div className="space-y-4">
          <Surface>
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[13px] font-semibold">Quiz scope</div>
                <div className="text-[12px] text-[#667085] dark:text-white/60">Combine subjects into one quiz, or keep it single-subject.</div>
              </div>
            </div>
            <div className="mt-3">
              <Segmented
                options={['Single subject', 'Multi-subject']}
                value={multiSubject ? 'Multi-subject' : 'Single subject'}
                onChange={(value) => {
                  const next = value === 'Multi-subject'
                  setMultiSubject(next)
                  if (!next) setSelectedSubjects((current) => current.slice(0, 1))
                }}
              />
            </div>
          </Surface>

          <Surface>
            <div className="text-[13px] font-semibold">{multiSubject ? 'Select subjects' : 'Subject'}</div>
            <div className="mt-3 space-y-2">
              {Object.keys(subjectCatalog).map((subject) => (
                <SelectRow
                  key={subject}
                  label={subject}
                  subtitle={`${Object.keys(subjectCatalog[subject]).length} chapters available`}
                  active={selectedSubjects.includes(subject)}
                  variant={multiSubject ? 'checkbox' : 'radio'}
                  onClick={() => toggleSubject(subject)}
                />
              ))}
            </div>
          </Surface>

          {selectedSubjects.map((subject) => (
            <Surface key={subject}>
              <div className="text-[13px] font-semibold">{subject} · Chapters</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {Object.keys(subjectCatalog[subject]).map((chapter) => (
                  <Chip
                    key={chapter}
                    label={chapter}
                    active={(selectedChapters[subject] ?? []).includes(chapter)}
                    onClick={() => toggleChapter(subject, chapter)}
                  />
                ))}
              </div>

              {(selectedChapters[subject] ?? []).map((chapter) => (
                <div key={chapter} className="mt-4 border-t border-black/5 pt-3 dark:border-white/10">
                  <div className="text-[12px] font-semibold text-[#475467] dark:text-white/70">{chapter} · Sections</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {Object.keys(subjectCatalog[subject][chapter]).map((section) => (
                      <Chip
                        key={section}
                        label={section}
                        active={(selectedSections[`${subject}::${chapter}`] ?? []).includes(section)}
                        onClick={() => toggleSection(subject, chapter, section)}
                      />
                    ))}
                  </div>

                  {(selectedSections[`${subject}::${chapter}`] ?? []).map((section) => (
                    <div key={section} className="mt-3 pl-2">
                      <div className="text-[11px] uppercase tracking-[0.14em] text-[#98a2b3]">{section} · Sub-topics</div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {subjectCatalog[subject][chapter][section].map((subtopic) => (
                          <Chip
                            key={subtopic}
                            small
                            label={subtopic}
                            active={(selectedSubtopics[`${subject}::${chapter}::${section}`] ?? []).includes(subtopic)}
                            onClick={() => toggleSubtopic(subject, chapter, section, subtopic)}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </Surface>
          ))}

          <Surface>
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[13px] font-semibold">Difficulty</div>
                <div className="text-[12px] text-[#667085] dark:text-white/60">Teacher picks the tone before generation.</div>
              </div>
              <div className="rounded-full bg-[#ecfdf3] px-3 py-1 text-[11px] font-semibold text-[#039855] dark:bg-[#0f2a1c] dark:text-[#86efac]">Guided</div>
            </div>
            <div className="mt-3">
              <Segmented options={['Easy', 'Medium', 'Stretch']} value={difficulty} onChange={setDifficulty} />
            </div>
          </Surface>
          <Surface className="bg-[#eef4ff] dark:bg-[#112135]">
            <div className="flex items-start gap-3">
              <WandSparkles className="mt-0.5 h-5 w-5 text-[#2563eb] dark:text-[#7dd3fc]" />
              <div>
                <div className="text-[13px] font-semibold">Generation brief</div>
                <div className="mt-1 text-[12px] leading-5 text-[#475467] dark:text-white/70">{briefText}</div>
              </div>
            </div>
          </Surface>
          <ActionButton onClick={() => setScreen('preview')} disabled={selectedSubjects.length === 0 || totalSubtopics === 0}>Generate Quiz</ActionButton>
        </div>
      )}

      {screen === 'preview' && (
        <div className="space-y-4">
          <Surface>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[16px] font-semibold tracking-[-0.02em]">{variant.title}</div>
                <div className="mt-1 text-[12px] leading-5 text-[#667085] dark:text-white/60">{variant.blurb}</div>
              </div>
              <div className="rounded-full bg-[#eef4ff] px-3 py-1 text-[11px] font-semibold text-[#2563eb] dark:bg-[#112135] dark:text-[#7dd3fc]">{difficulty}</div>
            </div>
            <div className="mt-4 space-y-2">
              {variant.questions.map((question) => (
                <div key={question} className="rounded-[18px] bg-[#f4f5f7] px-3 py-3 text-[13px] dark:bg-white/5">{question}</div>
              ))}
            </div>
          </Surface>
          <Surface>
            <div className="text-[13px] font-semibold">Teacher checks</div>
            <div className="mt-3 space-y-2 text-[12px] text-[#667085] dark:text-white/60">
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-[#039855]" /> Fits today&apos;s lesson progression.</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-[#039855]" /> Mixes concept check and application.</div>
              <div className="flex items-center gap-2"><Check className="h-4 w-4 text-[#039855]" /> Easy to send in-app or on WhatsApp.</div>
            </div>
          </Surface>
          <div className="grid grid-cols-2 gap-3">
            <ActionButton variant="secondary" onClick={() => setVariantIndex((current) => (current + 1) % quizVariants.length)}><RotateCcw className="mr-2 inline h-4 w-4" /> Regenerate</ActionButton>
            <ActionButton onClick={() => setScreen('distribute')}><Send className="mr-2 inline h-4 w-4" /> Approve &amp; Send</ActionButton>
          </div>
        </div>
      )}

      {screen === 'distribute' && (
        <div className="space-y-4">
          <Surface>
            <div className="text-[13px] font-semibold">Send this quiz</div>
            <div className="mt-1 text-[12px] text-[#667085] dark:text-white/60">One approval fans out to both delivery channels.</div>
            <div className="mt-4 space-y-3">
              <ChannelToggle title="In-App" subtitle="Push to Class 6B student and parent dashboards" active={sendInApp} onClick={() => setSendInApp((current) => !current)} />
              <ChannelToggle title="WhatsApp" subtitle="Share the quiz link in the class broadcast with a parent-safe message" active={sendWhatsapp} onClick={() => setSendWhatsapp((current) => !current)} />
            </div>
          </Surface>
          <Surface className="bg-[#f8fafc] dark:bg-[#171a20]">
            <div className="flex items-center justify-between gap-3 text-[12px]">
              <span className="text-[#667085] dark:text-white/60">Recipients</span>
              <span className="font-semibold">34 students · 34 parents</span>
            </div>
            <div className="mt-3 rounded-[18px] bg-[#eef4ff] px-3 py-3 text-[12px] leading-5 text-[#1d4ed8] dark:bg-[#112135] dark:text-[#bfdbfe]">Message preview: “Today&apos;s 8-minute fractions check is ready. Complete before 7 PM so tomorrow&apos;s revision pack is personalized.”</div>
          </Surface>
          <ActionButton onClick={() => setScreen('attempt')} disabled={!sendInApp && !sendWhatsapp}>Send Quiz</ActionButton>
        </div>
      )}

      {screen === 'attempt' && (
        <div className="space-y-4">
          <Surface>
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[15px] font-semibold">Aarav · Class 6B</div>
                <div className="text-[12px] text-[#667085] dark:text-white/60">Parent can sit beside the child, but the flow stays in-app.</div>
              </div>
              <div className="rounded-full bg-[#fff7ed] px-3 py-1 text-[11px] font-semibold text-[#c2410c] dark:bg-[#321b0a] dark:text-[#fdba74]">8 min</div>
            </div>
          </Surface>
          <Surface>
            <div className="text-[13px] font-semibold">1. Which pair is equivalent?</div>
            <div className="mt-3 space-y-2">
              <AnswerChoice label="A" text="1/3 and 2/5" active={answers.q1 === 'A'} onClick={() => setAnswers((current) => ({ ...current, q1: 'A' }))} />
              <AnswerChoice label="B" text="2/4 and 3/6" active={answers.q1 === 'B'} onClick={() => setAnswers((current) => ({ ...current, q1: 'B' }))} />
              <AnswerChoice label="C" text="4/7 and 5/8" active={answers.q1 === 'C'} onClick={() => setAnswers((current) => ({ ...current, q1: 'C' }))} />
            </div>
          </Surface>
          <Surface>
            <div className="text-[13px] font-semibold">2. Which fraction is greater?</div>
            <div className="mt-3 space-y-2">
              <AnswerChoice label="A" text="3/4 is greater than 5/8" active={answers.q2 === 'A'} onClick={() => setAnswers((current) => ({ ...current, q2: 'A' }))} />
              <AnswerChoice label="B" text="5/8 is greater than 3/4" active={answers.q2 === 'B'} onClick={() => setAnswers((current) => ({ ...current, q2: 'B' }))} />
              <AnswerChoice label="C" text="They are equal" active={answers.q2 === 'C'} onClick={() => setAnswers((current) => ({ ...current, q2: 'C' }))} />
            </div>
          </Surface>
          <ActionButton onClick={() => setScreen('result')}>Submit Answers</ActionButton>
        </div>
      )}

      {screen === 'result' && (
        <div className="space-y-4">
          <Surface className="bg-[#eefbf3] dark:bg-[#0f2a1c]">
            <div className="text-[12px] uppercase tracking-[0.18em] text-[#039855] dark:text-[#86efac]">Auto-generated marks</div>
            <div className="mt-2 text-[32px] font-semibold tracking-[-0.04em]">{scoreText}</div>
            <div className="mt-2 text-[13px] leading-5 text-[#166534] dark:text-[#d1fae5]">Correct on equivalence, strong on comparison, ready for one more applied question tomorrow.</div>
          </Surface>
          <Surface>
            <div className="text-[13px] font-semibold">Instant summary</div>
            <div className="mt-3 grid gap-2 text-[12px] text-[#667085] dark:text-white/60">
              <div className="flex items-center justify-between"><span>Completed at</span><span className="font-medium text-current">6:42 PM</span></div>
              <div className="flex items-center justify-between"><span>Shared with teacher</span><span className="font-medium text-current">Yes</span></div>
              <div className="flex items-center justify-between"><span>Queued for parent digest</span><span className="font-medium text-current">Weekly Friday digest</span></div>
            </div>
          </Surface>
          <ActionButton onClick={() => setScreen('digest')}>View Weekly Digest</ActionButton>
        </div>
      )}

      {screen === 'digest' && (
        <div className="space-y-4">
          <Surface>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[15px] font-semibold">This week for Aarav</div>
                <div className="text-[12px] text-[#667085] dark:text-white/60">A parent sees the quiz in context, not as an isolated mark.</div>
              </div>
              <div className="rounded-full bg-[#ecfdf3] px-3 py-1 text-[11px] font-semibold text-[#039855] dark:bg-[#0f2a1c] dark:text-[#86efac]">Steady progress</div>
            </div>
            <div className="mt-4 space-y-3">
              <div className="rounded-[18px] bg-[#f4f5f7] p-3 dark:bg-white/5">
                <div className="flex items-center justify-between text-[13px] font-semibold"><span>Fractions quiz</span><span>{scoreText}</span></div>
                <div className="mt-1 text-[12px] text-[#667085] dark:text-white/60">Good recovery on equivalence. Practice one comparison task this weekend.</div>
              </div>
              <div className="rounded-[18px] bg-[#f4f5f7] p-3 dark:bg-white/5">
                <div className="text-[13px] font-semibold">Homework completion</div>
                <div className="mt-1 text-[12px] text-[#667085] dark:text-white/60">4 of 5 assignments completed on time.</div>
              </div>
              <div className="rounded-[18px] bg-[#f4f5f7] p-3 dark:bg-white/5">
                <div className="text-[13px] font-semibold">Parent nudge</div>
                <div className="mt-1 text-[12px] text-[#667085] dark:text-white/60">Ask Aarav to compare 3/4 and 5/8 aloud using a drawing.</div>
              </div>
            </div>
          </Surface>
          <ActionButton onClick={() => setScreen('insights')}>View Class Summary</ActionButton>
        </div>
      )}

      {screen === 'insights' && (
        <div className="space-y-4">
          <Surface>
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[15px] font-semibold">Class 6B performance</div>
                <div className="text-[12px] text-[#667085] dark:text-white/60">The teacher sees what most of the class got wrong first.</div>
              </div>
              <div className="rounded-full bg-[#fff7ed] px-3 py-1 text-[11px] font-semibold text-[#c2410c] dark:bg-[#321b0a] dark:text-[#fdba74]">Average 6.1/10</div>
            </div>
            <div className="mt-4 space-y-3">
              {strugglingConcepts.map((concept) => (
                <div key={concept.label} className="rounded-[18px] bg-[#f4f5f7] p-3 dark:bg-white/5">
                  <div className="flex items-center justify-between gap-3 text-[13px] font-semibold">
                    <span>{concept.label}</span>
                    <span>{concept.accuracy}% correct</span>
                  </div>
                  <div className="mt-2 h-2.5 rounded-full bg-[#dbe5f5] dark:bg-white/10">
                    <div className="h-2.5 rounded-full bg-[#2563eb]" style={{ width: `${concept.accuracy}%` }} />
                  </div>
                  <div className="mt-2 text-[12px] text-[#667085] dark:text-white/60">{concept.note}</div>
                </div>
              ))}
            </div>
          </Surface>
          <Surface className="bg-[#eef4ff] dark:bg-[#112135]">
            <div className="text-[13px] font-semibold">Suggested next move</div>
            <div className="mt-1 text-[12px] leading-5 text-[#475467] dark:text-white/70">Reteach comparing unlike denominators tomorrow, then send a lighter revision pack to the lower band tonight.</div>
          </Surface>
          <ActionButton onClick={() => setScreen('revision')}>Send Revision Tasks</ActionButton>
        </div>
      )}

      {screen === 'revision' && (
        <div className="space-y-4">
          <Surface>
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[15px] font-semibold">Below-average students</div>
                <div className="text-[12px] text-[#667085] dark:text-white/60">Bulk-select the students who need a tighter practice pack.</div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudents(revisionStudents.map((student) => student.id))}
                className="rounded-full bg-[#e9eef8] px-3 py-1.5 text-[11px] font-medium text-[#2563eb] dark:bg-white/10 dark:text-white"
              >
                Select all
              </button>
            </div>
            <div className="mt-4 space-y-2">
              {revisionStudents.map((student) => {
                const active = selectedStudents.includes(student.id)
                return (
                  <button
                    key={student.id}
                    type="button"
                    onClick={() => toggleStudent(student.id)}
                    className={cn('flex w-full items-start gap-3 rounded-[20px] border p-3 text-left transition', active ? 'border-[#2563eb] bg-[#eff6ff] dark:border-[#7dd3fc] dark:bg-[#112135]' : 'border-black/5 bg-white dark:border-white/10 dark:bg-[#171a20]')}
                  >
                    <div className={cn('mt-0.5 flex h-5 w-5 items-center justify-center rounded-md border', active ? 'border-[#2563eb] bg-[#2563eb] text-white' : 'border-[#cbd5e1] dark:border-white/20')}>
                      {active ? <Check className="h-3.5 w-3.5" /> : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[13px] font-semibold">{student.name}</span>
                        <span className="text-[12px] font-medium text-[#667085] dark:text-white/60">{student.score}</span>
                      </div>
                      <div className="mt-1 text-[12px] text-[#667085] dark:text-white/60">{student.status}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          </Surface>
          <Surface className="bg-[#f8fafc] dark:bg-[#171a20]">
            <div className="flex items-center justify-between gap-3 text-[12px]">
              <span className="text-[#667085] dark:text-white/60">Pack contents</span>
              <span className="font-semibold">3 practice tasks + mini recheck</span>
            </div>
            <div className="mt-2 text-[12px] leading-5 text-[#667085] dark:text-white/60">Selected: {selectedCount} students. Delivery: in-app + WhatsApp parent prompt for students below 5/10.</div>
          </Surface>
          <ActionButton onClick={() => setScreen('confirmation')} disabled={selectedCount === 0}><Users className="mr-2 inline h-4 w-4" /> Send Revision Pack</ActionButton>
        </div>
      )}

      {screen === 'confirmation' && (
        <div className="space-y-4">
          <Surface className="bg-[#eefbf3] text-center dark:bg-[#0f2a1c]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#039855] text-white shadow-[0_12px_24px_rgba(3,152,85,0.28)]">
              <Check className="h-7 w-7" />
            </div>
            <div className="mt-4 text-[18px] font-semibold">Revision pack sent</div>
            <div className="mt-2 text-[13px] leading-6 text-[#166534] dark:text-[#d1fae5]">{selectedCount} below-average students now have a targeted follow-up task. Tomorrow&apos;s reteach can start from the exact concepts they missed today.</div>
          </Surface>
          <Surface>
            <div className="text-[13px] font-semibold">Loop closure</div>
            <div className="mt-2 text-[12px] leading-5 text-[#667085] dark:text-white/60">Quiz creation led to delivery, completion, marking, parent communication, class diagnosis, and targeted revision without the teacher leaving the flow.</div>
          </Surface>
          <div className="grid grid-cols-2 gap-3">
            <ActionButton variant="secondary" onClick={() => setScreen('insights')}>Back to Summary</ActionButton>
            <ActionButton onClick={() => setScreen('setup')}>Restart Loop</ActionButton>
          </div>
        </div>
      )}
    </IOSPhoneFrame>
  )
}
