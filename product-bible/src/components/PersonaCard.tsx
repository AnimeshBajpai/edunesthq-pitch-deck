import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export function PersonaCard({ name, role, goals, painPoints, metrics, illustration }: { name: string; role: string; goals: string[]; painPoints: string[]; metrics: string[]; illustration?: ReactNode }) {
  return (
    <Card className="my-8 overflow-hidden">
      <div className="grid gap-0 lg:grid-cols-[1.1fr_1.3fr]">
        <div className="grid-backdrop border-b border-border/70 p-6 lg:border-b-0 lg:border-r">
          <Badge>{role}</Badge>
          <h3 className="mt-4 font-display text-3xl font-semibold">{name}</h3>
          <div className="mt-6">{illustration}</div>
        </div>
        <div>
          <CardHeader>
            <CardTitle>What success looks like</CardTitle>
            <CardDescription>This persona buys time back, gains clarity faster, and sees learning move visibly.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-3">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Goals</h4>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">{goals.map((goal) => <li key={goal}>• {goal}</li>)}</ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Pain points</h4>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">{painPoints.map((point) => <li key={point}>• {point}</li>)}</ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Metrics</h4>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">{metrics.map((metric) => <li key={metric}>• {metric}</li>)}</ul>
            </div>
          </CardContent>
        </div>
      </div>
    </Card>
  )
}
