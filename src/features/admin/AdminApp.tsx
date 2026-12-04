import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useCurrentAccount } from '@/data/accountStore'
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
 */
export function AdminApp() {
  const account = useCurrentAccount()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/admin'

  return (
    <>
      <AdminHeader />
      {account ? (
        <Routes>
          <Route index element={<AdminOverview />} />
          <Route path="postupy" element={<SituationList />} />
          <Route path="postupy/:slug" element={<SituationEditor />} />
          <Route path="kontrola" element={<ReviewPage />} />
          <Route path="spravy" element={<MessagesPage />} />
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
    </>
  )
}
