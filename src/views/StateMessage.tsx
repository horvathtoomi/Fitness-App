import type { ReactNode } from 'react'

export default function StateMessage({ kind, title, description, action }: { kind: 'empty' | 'error' | 'loading'; title: string; description: string; action?: ReactNode }) {
  return (
    <div className={`state-message ${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      {kind === 'loading' && <span aria-hidden="true" className="state-spinner" />}
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  )
}
