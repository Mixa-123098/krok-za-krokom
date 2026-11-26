import { Button } from '@id-sk/react'
import { useNavigate } from 'react-router-dom'
import { themes } from '@/data/themes'
import './ThemeTiles.css'

export function ThemeTiles() {
  const navigate = useNavigate()
  return (
    <nav className="theme-tiles" aria-label="Témy">
      {themes.map((theme) => (
        <Button
          key={theme.slug}
          variant="tertiary"
          leftIcon={<span>{theme.icon}</span>}
          rightIcon={<span className="mobile-chevron">›</span>}
          onClick={() => navigate(`/tema/${theme.slug}`)}
        >
          {theme.name}
        </Button>
      ))}
    </nav>
  )
}
