import { Breadcrumbs, Button } from '@id-sk/react'
import { useNavigate } from 'react-router-dom'
import { ChatLauncher } from '@/features/chat'
import './PreparingPage.css'

export function PreparingPage() {
  const navigate = useNavigate()
  return (
    <main className="preparing-page">
      <Breadcrumbs items={[{ label: 'Úvod', href: '/' }, { label: 'Strata dokladov', href: '/tema/strata-dokladov' }, { label: 'Pripravujeme' }]} />
      <section>
        <h1>Tento postup ešte pripravujeme.</h1>
        <p>Skúste sa vrátiť neskôr alebo sa opýtajte chatbota.</p>
        <Button onClick={() => navigate(-1)}>Späť na výsledky</Button>
      </section>
      <ChatLauncher />
    </main>
  )
}
