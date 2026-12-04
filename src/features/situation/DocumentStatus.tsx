import { CircleCheck, TriangleAlert } from 'lucide-react'
import { useTexts } from '@/shared/i18n'
import { situationTexts } from './texts'
import './DocumentStatus.scss'

type DocumentStatusProps = {
  documents: string[]
  checked: boolean[]
}

/** Stav dokladov po prvom označení: farba aj ikona, aby význam nebol len vo farbe. */
export function DocumentStatus({ documents, checked }: DocumentStatusProps) {
  const t = useTexts(situationTexts)
  if (checked.every(Boolean)) {
    return (
      <p className="document-status document-status--ready document-status--all">
        <CircleCheck size={24} aria-hidden="true" />
        {t.allReady}
      </p>
    )
  }

  return (
    <ul className="document-status-list">
      {documents.map((document, index) => (
        <li
          key={document}
          className={checked[index] ? 'document-status document-status--ready' : 'document-status document-status--missing'}
        >
          {checked[index] ? <CircleCheck size={24} aria-hidden="true" /> : <TriangleAlert size={24} aria-hidden="true" />}
          {checked[index] ? t.ready : t.missing}: {document}
        </li>
      ))}
    </ul>
  )
}
