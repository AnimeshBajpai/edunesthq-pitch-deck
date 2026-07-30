import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export interface ChangelogEntry {
  version: string
  date: string
  title: string
  changes: string[]
}

export function Changelog({ entries }: { entries: ChangelogEntry[] }) {
  return (
    <div className="my-8 space-y-4">
      {entries.map((entry) => (
        <Card key={entry.version}>
          <CardHeader>
            <div className="flex flex-wrap items-center gap-3">
              <Badge>{entry.version}</Badge>
              <div className="text-sm text-muted-foreground">{entry.date}</div>
            </div>
            <CardTitle>{entry.title}</CardTitle>
            <CardDescription>Seeded milestone notes for ongoing product review and decision-making.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm leading-7 text-muted-foreground">{entry.changes.map((change) => <li key={change}>• {change}</li>)}</ul>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
