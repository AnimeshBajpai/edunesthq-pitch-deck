import { useEffect, useRef } from 'react'
import { giscusConfig } from '@/config/giscus'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const placeholders = ['OWNER/REPOSITORY', 'REPLACE_ME']

export function GiscusComments() {
  const ref = useRef<HTMLDivElement | null>(null)
  const isConfigured = !Object.values(giscusConfig).some((value) => placeholders.includes(String(value)))

  useEffect(() => {
    if (!isConfigured || !ref.current) return
    ref.current.innerHTML = ''
    const script = document.createElement('script')
    script.src = 'https://giscus.app/client.js'
    script.async = true
    script.crossOrigin = 'anonymous'
    script.setAttribute('data-repo', giscusConfig.repo)
    script.setAttribute('data-repo-id', giscusConfig.repoId)
    script.setAttribute('data-category', giscusConfig.category)
    script.setAttribute('data-category-id', giscusConfig.categoryId)
    script.setAttribute('data-mapping', giscusConfig.mapping)
    script.setAttribute('data-strict', giscusConfig.strict)
    script.setAttribute('data-reactions-enabled', giscusConfig.reactionsEnabled)
    script.setAttribute('data-emit-metadata', giscusConfig.emitMetadata)
    script.setAttribute('data-input-position', giscusConfig.inputPosition)
    script.setAttribute('data-theme', giscusConfig.theme)
    script.setAttribute('data-lang', giscusConfig.lang)
    ref.current.appendChild(script)
  }, [isConfigured])

  return (
    <Card className="my-8">
      <CardHeader>
        <CardTitle>Discussion</CardTitle>
        <CardDescription>Use Giscus for async review once the repository owner completes the one-time GitHub Discussions setup.</CardDescription>
      </CardHeader>
      <CardContent>
        {isConfigured ? <div ref={ref} /> : <div className="rounded-2xl border border-dashed border-border p-4 text-sm leading-7 text-muted-foreground">Giscus is wired, but placeholder values remain in <code>src/config/giscus.ts</code>. Replace them after installing the Giscus GitHub App and enabling Discussions for this repository.</div>}
      </CardContent>
    </Card>
  )
}
