import { Link } from 'react-router-dom'
import { editDate, getSituations, useContent } from '@/data/contentStore'
import { themes } from '@/data/themes'
import { Hint, Page, Tag } from '@/shared/ui'
import { formatDate, reviewLabels } from './labels'
import './AdminTable.scss'

/** Zoznam postupov: názov vedie na úpravu, pri každom téma, stav kontroly a dátum poslednej zmeny. */
export function SituationList() {
  const content = useContent()

  return (
    <Page title="Postupy – Správa obsahu" className="admin-page">
      <h1>Postupy</h1>
      <p className="admin-page__lead">Vyberte postup, ktorý chcete upraviť.</p>
      <table className="admin-table">
        <thead>
          <tr>
            <th scope="col">Postup</th>
            <th scope="col">Téma</th>
            <th scope="col">Kontrola</th>
            <th scope="col">Posledná zmena</th>
          </tr>
        </thead>
        <tbody>
          {getSituations(content).map((situation) => {
            const review = content.reviews[situation.slug]
            const edited = editDate(situation.slug, content)
            const theme = themes.find((item) => item.slug === situation.themes[0])
            return (
              <tr key={situation.slug}>
                <td data-label="Postup">
                  <Hint text="Upraviť tento postup">
                    <Link to={`/admin/postupy/${situation.slug}`} className="admin-table__title">{situation.title}</Link>
                  </Hint>
                  <span className="admin-table__secondary">{situation.description}</span>
                </td>
                <td data-label="Téma">{theme?.name}</td>
                <td data-label="Kontrola">
                  {review && <Tag tone={reviewLabels[review.status].tone}>{reviewLabels[review.status].label}</Tag>}
                </td>
                <td data-label="Posledná zmena">{edited ? formatDate(edited) : 'Pôvodné znenie'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </Page>
  )
}
