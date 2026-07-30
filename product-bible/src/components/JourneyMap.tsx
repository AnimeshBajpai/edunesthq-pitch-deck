import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export interface JourneyStep {
  title: string
  current: string
  friction: string
  future: string
}

export function JourneyMap({ title, steps }: { title: string; steps: JourneyStep[] }) {
  return (
    <Card className="my-8">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>Current-state friction versus the future-state intelligence layer.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.title} className="grid gap-4 rounded-3xl border border-border/70 p-5 md:grid-cols-[120px_1fr_1fr_1fr]">
            <div className="text-sm font-semibold text-muted-foreground">Step {index + 1}</div>
            <div>
              <div className="text-sm font-semibold">{step.title}</div>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.current}</p>
            </div>
            <div>
              <div className="text-sm font-semibold">Current friction</div>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.friction}</p>
            </div>
            <div>
              <div className="text-sm font-semibold">Future workflow</div>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.future}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
