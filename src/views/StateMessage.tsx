import type { ReactNode } from 'react'

export type StateKind = 'empty' | 'error' | 'loading'

export default function StateMessage({
  kind,
  title,
  description,
  action,
}: {
  kind: StateKind
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <div aria-live={kind === 'error' ? 'assertive' : 'polite'} className={`state-message ${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      {kind === 'loading' && <span aria-hidden="true" className="state-spinner" />}
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  )
}
