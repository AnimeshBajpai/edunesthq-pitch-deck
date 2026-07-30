import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { AppShell } from '@/components/AppShell'
import { ContentPage } from '@/pages/ContentPage'
import { pages } from '@/contentRegistry'

const THEME_KEY = 'product-bible-theme'

export default function App() {
  const location = useLocation()
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    return (localStorage.getItem(THEME_KEY) as 'light' | 'dark') ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme == 'dark')
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <AppShell pages={pages} theme={theme} toggleTheme={() => setTheme((current) => current == 'dark' ? 'light' : 'dark')}>
      <Routes>
        {pages.map((page) => <Route key={page.path} path={page.path} element={<ContentPage page={page} />} />)}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  )
}
