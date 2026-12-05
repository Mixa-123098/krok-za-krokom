import { type AccountStatus, type Role, roleLabels } from '@/data/accountStore'
import type { TagTone } from '@/shared/ui'

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const minPasswordLength = 8
export const roleOptions = (Object.keys(roleLabels) as Role[]).map((role) => ({ value: role, label: roleLabels[role] }))

export const statusLabels: Record<AccountStatus, { label: string; tone: TagTone }> = {
  pending: { label: 'Čaká na potvrdenie', tone: 'warning' },
  active: { label: 'Aktívny', tone: 'success' },
  blocked: { label: 'Zablokovaný', tone: 'error' },
}
