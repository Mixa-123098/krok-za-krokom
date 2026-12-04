import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminHeader } from './AdminHeader'
import { AdminOverview } from './AdminOverview'
import { MessagesPage } from './MessagesPage'
import { ReviewPage } from './ReviewPage'
import { SituationEditor } from './SituationEditor'
import { SituationList } from './SituationList'

/** Správa obsahu: prehľad, úprava postupov, kontrola správnosti a správy z podpory. */
export function AdminApp() {
  return (
    <>
      <AdminHeader />
      <Routes>
        <Route index element={<AdminOverview />} />
        <Route path="postupy" element={<SituationList />} />
        <Route path="postupy/:slug" element={<SituationEditor />} />
        <Route path="kontrola" element={<ReviewPage />} />
        <Route path="spravy" element={<MessagesPage />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </>
  )
}
