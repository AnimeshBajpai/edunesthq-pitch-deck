import MiniSearch from 'minisearch'
import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { PageRecord } from '@/contentRegistry'
import { stripMdx } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'

export function SearchBar({ pages }: { pages: PageRecord[] }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)

  const miniSearch = useMemo(() => {
    const index = new MiniSearch({ fields: ['title', 'description', 'content', 'group'], storeFields: ['title', 'path', 'description', 'group'] })
    index.addAll(pages.map((page) => ({ id: page.path, title: page.title, path: page.path, group: page.group, description: page.description, content: stripMdx(page.rawSource) })))
    return index
  }, [pages])

  const results = query ? miniSearch.search(query, { prefix: true, fuzzy: 0.15 }).slice(0, 12) : pages.slice(0, 8)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="shrink-0 rounded-full text-muted-foreground sm:h-10 sm:w-auto sm:justify-start sm:gap-2 sm:px-4 md:w-[320px]"
        >
          <Search className="h-4 w-4" />
          <span className="hidden sm:inline">Search working doc</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <div className="space-y-4">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Search</div>
            <Input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search summary and quiz journey..." className="mt-3 rounded-2xl" />
          </div>
          <div className="max-h-[60vh] space-y-3 overflow-y-auto">
            {results.map((result: any) => (
              <button
                key={result.path}
                type="button"
                className="w-full rounded-2xl border border-border p-4 text-left transition hover:bg-secondary/60"
                onClick={() => {
                  navigate(result.path)
                  setOpen(false)
                  setQuery('')
                }}
              >
                <div className="text-xs uppercase tracking-[0.18em] text-primary">{result.group}</div>
                <div className="mt-2 font-semibold">{result.title}</div>
                <div className="mt-1 text-sm leading-6 text-muted-foreground">{result.description}</div>
              </button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
