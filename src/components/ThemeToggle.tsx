import type React from 'react'
import { useTheme } from '../hooks/useTheme'
import { MoonIcon, SunIcon } from './Icons'

export const ThemeToggle: React.FC = () => {
  const { theme, toggle } = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      className="btn btn-icon d-inline-grid"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}
