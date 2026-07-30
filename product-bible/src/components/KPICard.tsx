import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export function KPICard({ name, target, definition, why }: { name: string; target: string; definition: string; why: string }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <Badge variant="secondary">Target: {target}</Badge>
        <CardTitle className="mt-3">{name}</CardTitle>
        <CardDescription>{definition}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-7 text-muted-foreground">{why}</p>
      </CardContent>
    </Card>
  )
}
