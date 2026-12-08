import { useTexts } from '@/shared/i18n'
import sample from '@/shared/images/doklad-o-pobyte-vzor.png'
import { chatTexts } from './texts'
import './DocumentPhoto.scss'

/** Vzor dokladu o pobyte (specimen MV SR), aby študent spoznal, o aký doklad ide. */
export function DocumentPhoto() {
  const t = useTexts(chatTexts)
  return (
    <img
      className="document-photo"
      src={sample}
      width={343}
      height={218}
      alt={t.photoAlt}
    />
  )
}
