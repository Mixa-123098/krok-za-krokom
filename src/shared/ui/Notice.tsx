import { CircleAlert, CircleCheck, Info } from 'lucide-react'
import type { ReactNode } from 'react'
import './Notice.scss'

type NoticeProps = { title?: string; tone?: 'info' | 'success' | 'error'; children: ReactNode }

/** Hlásenie s ikonou a farebným pruhom vľavo (informačné modré, úspech zelený, varovanie pred nevratnou akciou červené); voliteľne s tučným nadpisom. */
export function Notice({ title, tone = 'info', children }: NoticeProps) {
  const Icon = { info: Info, success: CircleCheck, error: CircleAlert }[tone]
  return (
    <div className={`notice notice--${tone}`}>
      <Icon className="notice__icon" size={24} aria-hidden="true" />
      <div className="notice__text">
        {title && <p className="notice__title">{title}</p>}
        <p>{children}</p>
      </div>
    </div>
  )
}
