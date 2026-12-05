import { ExternalLink } from 'lucide-react'
import { Fragment } from 'react'
import type { Source } from '@/data/situationDetail'
import { useTexts } from '@/shared/i18n'
import { situationTexts } from './texts'
import './SourceLine.scss'

/** Riadok „Zdroj: …“ pod sekciou: odkaz na paragraf zákona alebo stránku úradu (otvorí sa v novom okne). */
export function SourceLine({ sources }: { sources?: Source[] }) {
  const t = useTexts(situationTexts)
  if (!sources?.length) return null
  return (
    <p className="source-line">
      {sources.length > 1 ? t.sources : t.source}:{' '}
      {sources.map((source, index) => (
        <Fragment key={`${source.label}-${source.url}`}>
          {index > 0 && ', '}
          <a href={source.url} target="_blank" rel="noreferrer">
            {source.label}
            <ExternalLink size={14} aria-hidden="true" />
            <span className="sr-only">{t.newWindow}</span>
          </a>
        </Fragment>
      ))}
    </p>
  )
}
