import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { SituationDetail } from '@/data/situationDetail'
import { useTexts } from '@/shared/i18n'
import { questionTexts } from './questionTexts'
import './BackButton.scss'

/** O krok späť v histórii; pri priamom otvorení stránky (bez histórie) na tému situácie. */
export function BackButton({ situation }: { situation: SituationDetail }) {
  const t = useTexts(questionTexts)
  const navigate = useNavigate()
  const goBack = () => {
    const historyIndex = (window.history.state as { idx?: number } | null)?.idx ?? 0
    if (historyIndex > 0) navigate(-1)
    else navigate(`/tema/${situation.theme.slug}`)
  }

  return (
    <button type="button" className="back-button" onClick={goBack}>
      <ArrowLeft size={20} aria-hidden="true" />
      <span>{t.back}</span>
    </button>
  )
}
