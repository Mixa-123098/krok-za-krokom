import sample from './doklad-o-pobyte-vzor.png'
import './DocumentPhoto.scss'

/** Vzor dokladu o pobyte (specimen MV SR), aby študent spoznal, o aký doklad ide. */
export function DocumentPhoto() {
  return (
    <img
      className="document-photo"
      src={sample}
      width={343}
      height={218}
      alt="Vzor slovenského dokladu o pobyte s fotografiou a adresou"
    />
  )
}
