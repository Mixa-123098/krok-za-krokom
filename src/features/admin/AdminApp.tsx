import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { canAccess, useCurrentAccount } from '@/data/accountStore'
import { ForcedLang } from '@/shared/i18n'
import { AccountsPage } from './AccountsPage'
import { AdminHeader } from './AdminHeader'
import { AdminOverview } from './AdminOverview'
import { MessagesPage } from './MessagesPage'
import { RegisterPage } from './RegisterPage'
import { ReviewPage } from './ReviewPage'
import { SignInPage } from './SignInPage'
import { SituationEditor } from './SituationEditor'
import { SituationList } from './SituationList'

/**
 * Správa obsahu: prehľad, úprava postupov, kontrola správnosti a správy z podpory.
 * Bez prihlásenia sú dostupné len Prihlásenie a Registrácia; po prihlásení sa otvorí stránka, ktorú chcel používateľ vidieť.
 * Každá úloha má prístup len k svojej časti; inú adresu presmeruje na prehľad. Administrátor má prístup ku všetkému
 * a navyše k účtom (potvrdzuje žiadosti z registrácie).
 * Správa obsahu je vždy po slovensky (obsah sa upravuje v slovenčine).
 */
export function AdminApp() {
  const account = useCurrentAccount()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/admin'

  return (
    <ForcedLang.Provider value="sk">
      <AdminHeader />
      {account ? (
        <Routes>
          <Route index element={<AdminOverview />} />
          {canAccess(account, 'postupy') && <Route path="postupy" element={<SituationList />} />}
          {canAccess(account, 'postupy') && <Route path="postupy/:slug" element={<SituationEditor />} />}
          {canAccess(account, 'kontrola') && <Route path="kontrola" element={<ReviewPage />} />}
          {canAccess(account, 'spravy') && <Route path="spravy" element={<MessagesPage />} />}
          {canAccess(account, 'ucty') && <Route path="ucty" element={<AccountsPage />} />}
          <Route path="prihlasenie" element={<Navigate to={from} replace />} />
          <Route path="registracia" element={<Navigate to="/admin" replace />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      ) : (
        <Routes>
          <Route path="prihlasenie" element={<SignInPage />} />
          <Route path="registracia" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/admin/prihlasenie" replace state={{ from: location.pathname }} />} />
        </Routes>
      )}
    </ForcedLang.Provider>
  )
}
