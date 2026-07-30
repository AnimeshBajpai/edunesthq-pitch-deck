import { Suspense } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PageRecord } from '@/contentRegistry'
import { pages } from '@/contentRegistry'
import { ExportButton } from '@/components/ExportButton'
import { PageContentProvider } from '@/components/page-context'
import { CommentThread } from '@/components/CommentThread'
import { GiscusComments } from '@/components/GiscusComments'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function ContentPage({ page }: { page: PageRecord }) {
  const Component = page.Component
  const index = pages.findIndex((item) => item.path == page.path)
  const previous = index > 0 ? pages[index - 1] : null
  const next = index < pages.length - 1 ? pages[index + 1] : null

  return (
    <PageContentProvider page={page}>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <section className="glass-panel rounded-[32px] p-8 sm:p-10 print-area">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <Badge>{page.section}</Badge>
                <div className="mt-4 max-w-3xl">
                  <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{page.title}</h1>
                  <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground">{page.description}</p>
                </div>
              </div>
              <div className="no-print">
                <ExportButton title={page.title} source={page.rawSource} />
              </div>
            </div>
          </section>
          <article className="glass-panel content-prose rounded-[32px] p-8 sm:p-10 print-area">
            <Suspense fallback={<div className="text-sm text-muted-foreground">Loading content…</div>}>
              <Component />
            </Suspense>
          </article>
          <Card className="glass-panel rounded-[32px] p-6 no-print">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {previous ? <Button variant="outline" asChild><Link to={previous.path}><ArrowLeft className="h-4 w-4" /> {previous.title}</Link></Button> : <span />}
              {next ? <Button asChild><Link to={next.path}>{next.title} <ArrowRight className="h-4 w-4" /></Link></Button> : null}
            </div>
          </Card>
          <div className="no-print"><GiscusComments /></div>
        </div>
        <div className="no-print xl:block"><CommentThread /></div>
      </div>
    </PageContentProvider>
  )
}
