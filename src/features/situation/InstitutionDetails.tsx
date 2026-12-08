import { cities, foreignPoliceSource, setCity, useCity } from '@/data/foreignPolice'
import type { Institution, Source } from '@/data/situationDetail'
import { useTexts } from '@/shared/i18n'
import { DetailList } from './DetailList'
import { ExternalLinkText } from './ExternalLinkText'
import { SourceLine } from './SourceLine'
import { situationTexts } from './texts'

type InstitutionDetailsProps = {
  institution: Institution
  /** Cudzinecká polícia: oddelenie sa dá prepnúť podľa mesta. */
  police: boolean
  sources?: Source[]
}

/** Údaje o inštitúcii: kde je, kedy je otvorená a ako ju kontaktovať. */
export function InstitutionDetails({ institution, police, sources }: InstitutionDetailsProps) {
  const t = useTexts(situationTexts)
  const city = useCity()
  return (
    <>
      {police && (
        <fieldset className="city-switch">
          <legend className="city-switch__legend">{t.cityLegend}</legend>
          <div className="city-switch__options">
            {cities.map((value) => (
              <label key={value} className="city-switch__option">
                <input
                  type="radio"
                  name="mesto"
                  className="city-switch__input"
                  checked={city === value}
                  onChange={() => setCity(value)}
                />
                <span className="city-switch__label">{t.cityNames[value]}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <p className="situation-section__lead" aria-live="polite">{institution.name}</p>
      <DetailList
        items={institution.details}
        links={institution.mapUrl ? { [t.address]: <ExternalLinkText href={institution.mapUrl}>{t.showOnMap}</ExternalLinkText> } : undefined}
      />
      <p className="body-small">{institution.note}</p>
      {police && <ExternalLinkText href={foreignPoliceSource.url}>{t.otherCity}</ExternalLinkText>}
      <SourceLine sources={sources} />
    </>
  )
}
