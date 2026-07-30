import { CheckCircle2 } from 'lucide-react'
import { MermaidDiagram } from '@/components/MermaidDiagram'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

export function LoopDiagram({ title, description, code, steps, metric }: { title: string; description: string; code: string; steps: string[]; metric: string }) {
  return (
    <div className="my-8 space-y-6">
      <MermaidDiagram title={title} description={description} code={code} />
      <Card>
        <CardContent className="grid gap-6 p-6 lg:grid-cols-[1.3fr_260px]">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Step-by-step narrative</div>
            <ol className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
              {steps.map((step, index) => <li key={step}><span className="font-semibold text-foreground">{index + 1}.</span> {step}</li>)}
            </ol>
          </div>
          <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/8 p-5">
            <Badge variant="success"><CheckCircle2 className="mr-1 h-4 w-4" /> Loop Closed</Badge>
            <div className="mt-4 text-sm text-emerald-900 dark:text-emerald-100">Measurable improvement metric</div>
            <div className="mt-2 text-xl font-semibold text-emerald-700 dark:text-emerald-300">{metric}</div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
