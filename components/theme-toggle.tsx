'use client'

import { useLayoutEffect } from 'react'
import { SunMoon } from 'lucide-react'
import { Button } from '@/components/ui/button'

const THEME_STORAGE_KEY = 'theme'
const DARK_MODE_QUERY = '(prefers-color-scheme: dark)'

function getPreferredTheme() {
  let savedTheme: string | null = null

  try {
    savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
  } catch (error) {
    console.error('Could not read the saved theme preference.', error)
  }

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme
  }

  return window.matchMedia(DARK_MODE_QUERY).matches ? 'dark' : 'light'
}

export function ThemeToggle() {
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', getPreferredTheme() === 'dark')
  }, [])

  function toggleTheme() {
    const theme = document.documentElement.classList.contains('dark') ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', theme === 'dark')

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch (error) {
      console.error('Could not save the theme preference.', error)
    }
  }

  return (
    <Button
      aria-label="Toggle light and dark mode"
      onClick={toggleTheme}
      size="icon"
      variant="ghost"
    >
      <SunMoon data-icon="inline-start" />
    </Button>
  )
}
