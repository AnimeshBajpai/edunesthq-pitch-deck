import { Moon, SunMedium } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ThemeToggle({ theme, toggleTheme }: { theme: 'light' | 'dark'; toggleTheme: () => void }) {
  return (
    <Button variant="outline" size="icon" onClick={toggleTheme} aria-label="Toggle color mode">
      {theme == 'dark' ? <SunMedium className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  )
}
