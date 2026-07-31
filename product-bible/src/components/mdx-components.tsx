import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Callout } from '@/components/Callout'
import { MermaidDiagram } from '@/components/MermaidDiagram'
import { LoopDiagram } from '@/components/LoopDiagram'
import { PersonaCard } from '@/components/PersonaCard'
import { JourneyMap } from '@/components/JourneyMap'
import { FeatureCard } from '@/components/FeatureCard'
import { DecisionLog } from '@/components/DecisionLog'
import { KPICard } from '@/components/KPICard'
import { ArchitectureBlock } from '@/components/ArchitectureBlock'
import { Changelog } from '@/components/Changelog'
import { DashboardMetricTable } from '@/components/DashboardMetricTable'
import { ParentDigestMockup, PrincipalDashboardMockup, PaperCaptureMockup, RevisionPackMockup, AssessmentWorkspaceMockup, WorkflowStrip, CollaborationMockup } from '@/components/mockups/ProductMockups'
import { QuizJourneyWireframe } from '@/components/wireframes/QuizJourneyWireframe'
import { AiAssistantJourneyWireframe } from '@/components/wireframes/AiAssistantJourneyWireframe'
import { StageCarousel } from '@/components/StageCarousel'
import { usePageContent } from '@/components/page-context'
import { slugify } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'

function nodeText(children: ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') return String(children)
  if (Array.isArray(children)) return children.map(nodeText).join(' ')
  if (children && typeof children === 'object' && 'props' in children) return nodeText((children as any).props.children)
  return ''
}

function HeadingWithComments({ as: Tag, children, ...props }: { as: 'h2' | 'h3'; children?: ReactNode } & ComponentPropsWithoutRef<'h2'>) {
  const { commentCountFor, setActiveAnchor } = usePageContent()
  const label = nodeText(children)
  const id = slugify(label)
  const count = commentCountFor(id)
  return (
    <Tag id={id} {...props}>
      <span className="inline-flex items-center gap-3">
        {children}
        <button type="button" className="no-print inline-flex items-center gap-1 rounded-full border border-border px-2 py-1 text-xs font-medium text-muted-foreground transition hover:border-primary hover:text-primary" onClick={() => setActiveAnchor(id)}>
          <Badge variant="outline">{count}</Badge>
          Comment
        </button>
      </span>
    </Tag>
  )
}

export const mdxComponents = {
  h2: (props: ComponentPropsWithoutRef<'h2'>) => <HeadingWithComments as="h2" {...props} />,
  h3: (props: ComponentPropsWithoutRef<'h3'>) => <HeadingWithComments as="h3" {...props} />,
  a: (props: ComponentPropsWithoutRef<'a'>) => {
    if (props.href?.startsWith('/')) return <Link {...(props as any)} to={props.href}>{props.children}</Link>
    return <a target="_blank" rel="noreferrer" {...props} />
  },
  Callout,
  MermaidDiagram,
  LoopDiagram,
  PersonaCard,
  JourneyMap,
  FeatureCard,
  DecisionLog,
  KPICard,
  ArchitectureBlock,
  Changelog,
  DashboardMetricTable,
  ParentDigestMockup,
  PrincipalDashboardMockup,
  PaperCaptureMockup,
  RevisionPackMockup,
  AssessmentWorkspaceMockup,
  WorkflowStrip,
  CollaborationMockup,
  QuizJourneyWireframe,
  AiAssistantJourneyWireframe,
  StageCarousel,
  Badge,
  Panel: ({ children }: { children: ReactNode }) => <Card className="my-6 p-6">{children}</Card>,
}
