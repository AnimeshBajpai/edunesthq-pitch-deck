import { Children, isValidElement, useState, type ReactElement, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface StepProps {
  title: string
  children: ReactNode
}

function Step({ children }: StepProps) {
  return <>{children}</>
}

interface CarouselProps {
  children: ReactNode
}

function StageCarousel({ children }: CarouselProps) {
  const steps = Children.toArray(children).filter(isValidElement) as ReactElement<StepProps>[]
  const [index, setIndex] = useState(0)
  const total = steps.length
  const current = steps[index]

  if (!current) return null

  const goPrev = () => setIndex((i) => Math.max(0, i - 1))
  const goNext = () => setIndex((i) => Math.min(total - 1, i + 1))

  return (
    <div className="not-prose my-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="whitespace-nowrap">
            Stage {index + 1} of {total}
          </Badge>
          <h3 className="text-lg font-semibold leading-snug sm:text-xl">{current.props.title}</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={index === 0}
            className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-sm font-medium transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={index === total - 1}
            className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-sm font-medium transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:text-foreground"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div key={index}>{current}</div>

      <div className="mt-6 flex items-center justify-center gap-2">
        {steps.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to stage ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? 'w-6 bg-primary' : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

StageCarousel.Step = Step

export { StageCarousel }
