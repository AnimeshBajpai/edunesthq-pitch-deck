import mermaid from 'mermaid'
import { Copy, Eye, FileCode2 } from 'lucide-react'
import { useEffect, useId, useState } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export function MermaidDiagram({ title, description, code }: { title: string; description?: string; code: string }) {
  const id = useId().replace(/:/g, '')
  const [svg, setSvg] = useState('')
  const [tab, setTab] = useState<'diagram' | 'source'>('diagram')
  const dark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark')

  useEffect(() => {
    mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'neutral', securityLevel: 'loose', fontFamily: 'Inter' })
    mermaid.render(`mermaid-${id}`, code).then(({ svg }) => setSvg(svg))
  }, [code, dark, id])

  const copy = async () => {
    await navigator.clipboard.writeText(code)
  }

  return (
    <Card className="my-8 overflow-hidden">
      <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <CardTitle>{title}</CardTitle>
          {description ? <CardDescription>{description}</CardDescription> : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Tabs value={tab} onValueChange={(value) => setTab(value as 'diagram' | 'source')}>
            <TabsList>
              <TabsTrigger value="diagram"><Eye className="h-4 w-4" /> View Diagram</TabsTrigger>
              <TabsTrigger value="source"><FileCode2 className="h-4 w-4" /> View Source</TabsTrigger>
            </TabsList>
          </Tabs>
          <Button variant="outline" size="sm" onClick={copy}><Copy className="h-4 w-4" /> Copy Mermaid</Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={tab} onValueChange={(value) => setTab(value as 'diagram' | 'source')}>
          <TabsContent value="diagram">
            <div className="overflow-x-auto rounded-3xl border border-border bg-slate-50/70 p-4 dark:bg-slate-950/40" dangerouslySetInnerHTML={{ __html: svg }} />
          </TabsContent>
          <TabsContent value="source">
            <pre className="overflow-x-auto rounded-3xl border border-border bg-slate-950 p-4 text-sm text-slate-100"><code>{code}</code></pre>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
