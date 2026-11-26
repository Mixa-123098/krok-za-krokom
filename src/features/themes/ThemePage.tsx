import { useNavigate, useParams } from 'react-router-dom'
import { ChatLauncher } from '@/features/chat'
import { ResultList } from '@/features/search'
import { situations } from '@/data/situations'
import { themes } from '@/data/themes'
import './ThemePage.css'

export function ThemePage() {
  const { theme } = useParams()
  const navigate = useNavigate()
  const current = themes.find((item) => item.slug === theme) || themes[0]
  const results = theme === 'strata-dokladov'
    ? situations
    : theme === 'pobyt'
      ? [
          { title: 'Predĺženie pobytu', description: 'Čo urobiť pred skončením pobytu.', slug: 'predlzenie-pobytu' },
          { title: 'Prerušenie štúdia', description: 'Ako prerušenie ovplyvní váš pobyt.', slug: 'prerusenie-studia' },
          situations[3],
        ]
      : situations.slice(1, 3)

  return (
    <main className="theme-page">
      <h1>{current.name}</h1>
      <ResultList
        items={results}
        label={`Situácie v téme ${current.name}`}
        onSelect={(item) => navigate(`/pripravujeme/${item.slug}`)}
      />
      <ChatLauncher />
    </main>
  )
}
