import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export interface DashboardMetric {
  metric: string
  detail: string
  source: string
}

export function DashboardMetricTable({
  title,
  description,
  metrics,
}: {
  title: string
  description: string
  metrics: DashboardMetric[]
}) {
  return (
    <Card className="my-8 overflow-hidden">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-100/80 dark:bg-slate-900/80">
              <tr>
                <th className="px-6 py-3 text-left font-semibold">Dashboard tile</th>
                <th className="px-6 py-3 text-left font-semibold">What the persona sees</th>
                <th className="px-6 py-3 text-left font-semibold">Derived from</th>
              </tr>
            </thead>
            <tbody>
              {metrics.map((item) => (
                <tr key={item.metric} className="border-t border-border align-top">
                  <td className="px-6 py-4 font-medium text-foreground">{item.metric}</td>
                  <td className="px-6 py-4 leading-7 text-muted-foreground">{item.detail}</td>
                  <td className="px-6 py-4">
                    <Badge variant="secondary">Derived from: {item.source}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
