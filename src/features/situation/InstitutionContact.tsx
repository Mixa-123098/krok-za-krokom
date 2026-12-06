import { MapPin, Phone } from 'lucide-react'
import type { Institution } from '@/data/situationDetail'
import { useTexts } from '@/shared/i18n'
import { Hint } from '@/shared/ui'
import { situationTexts } from './texts'
import './InstitutionContact.scss'

/** Telefónne číslo v údajoch inštitúcie (riadok, ktorý je len číslo, napr. „+421 9610 36999“). */
const phonePattern = /^\+?[\d ]{6,}$/

/**
 * Kontakt na začiatku stránky situácie: kam ísť, s tlačidlami na zavolanie a mapu.
 * Údaje berie z časti Inštitúcia (adresa je prvý riadok, telefón riadok s číslom);
 * ak inštitúcia číslo nemá (napr. poisťovňa podľa karty), kontakt sa nezobrazí.
 */
export function InstitutionContact({ institution }: { institution: Institution }) {
  const t = useTexts(situationTexts)
  const values = institution.details.flatMap((detail) => detail.value)
  const phone = values.find((value) => phonePattern.test(value))
  if (!phone) return null
  // Len ulica: mesto je už v názve (napr. „Račianska 62, 812 72 Bratislava“ → „Račianska 62“).
  const address = institution.details[0]?.value[0]?.split(',')[0]

  return (
    <div className="institution-contact">
      <div className="institution-contact__text">
        <p className="institution-contact__name">{institution.shortName ?? institution.name}</p>
        {address && <p className="institution-contact__address">{address}</p>}
      </div>
      <div className="institution-contact__actions">
        <Hint text={t.call(phone)}>
          <a className="institution-contact__action" href={`tel:${phone.replace(/ /g, '')}`} aria-label={t.call(phone)}>
            <Phone size={22} aria-hidden="true" />
          </a>
        </Hint>
        {institution.mapUrl && (
          <Hint text={t.showOnMap}>
            <a
              className="institution-contact__action"
              href={institution.mapUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={t.showOnMap + t.newWindow}
            >
              <MapPin size={22} aria-hidden="true" />
            </a>
          </Hint>
        )}
      </div>
    </div>
  )
}
