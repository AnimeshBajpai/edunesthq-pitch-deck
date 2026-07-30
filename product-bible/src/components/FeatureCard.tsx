import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export function FeatureCard({ title, description, href, loop }: { title: string; description: string; href?: string; loop?: string }) {
  const inner = (
    <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-3">{title} {href ? <ArrowUpRight className="h-4 w-4 text-muted-foreground" /> : null}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      {loop ? <CardContent><div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Closes: {loop}</div></CardContent> : null}
    </Card>
  )

  return href ? <Link to={href}>{inner}</Link> : inner
}
