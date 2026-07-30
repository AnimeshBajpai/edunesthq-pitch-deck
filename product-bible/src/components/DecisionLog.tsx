import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

export interface DecisionEntry {
  decision: string
  status: 'Accepted' | 'Rejected' | 'Superseded'
  reason: string
  date: string
}

const variantMap = {
  Accepted: 'success',
  Rejected: 'warning',
  Superseded: 'secondary',
} as const

export function DecisionLog({ entries }: { entries: DecisionEntry[] }) {
  return (
    <div className="my-8 space-y-4">
      {entries.map((entry) => (
        <Card key={entry.decision}>
          <CardContent className="grid gap-4 p-6 md:grid-cols-[1.2fr_140px_1fr_120px]">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Decision</div>
              <div className="mt-2 text-base font-semibold">{entry.decision}</div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Status</div>
              <Badge className="mt-2" variant={variantMap[entry.status] as any}>{entry.status}</Badge>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Reason</div>
              <div className="mt-2 text-sm leading-7 text-muted-foreground">{entry.reason}</div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Date</div>
              <div className="mt-2 text-sm text-muted-foreground">{entry.date}</div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
