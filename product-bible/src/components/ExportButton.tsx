import { Download, FileDown, Printer } from 'lucide-react'
import { Button } from '@/components/ui/button'

function downloadText(name: string, content: string) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = name
  link.click()
  URL.revokeObjectURL(link.href)
}

export function ExportButton({ title, source }: { title: string; source: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" onClick={() => window.print()}><Printer className="h-4 w-4" /> Print</Button>
      <Button variant="outline" size="sm" onClick={() => window.print()}><FileDown className="h-4 w-4" /> PDF</Button>
      <Button variant="outline" size="sm" onClick={() => downloadText(`${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.mdx`, source)}><Download className="h-4 w-4" /> Markdown</Button>
    </div>
  )
}
