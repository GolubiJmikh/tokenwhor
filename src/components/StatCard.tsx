import type { ReactNode } from 'react'

type StatCardProps = {
  label: string
  value: ReactNode
  hint?: string
  progress?: number
}

export function StatCard({ label, value, hint, progress }: StatCardProps) {
  return (
    <article className="stat-card">
      <span>{label}</span>
      <strong>{value}</strong>
      {progress !== undefined && (
        <div className="progress" aria-label="Прогресс уровня">
          <span style={{ width: `${progress}%` }} />
        </div>
      )}
      {hint && <small>{hint}</small>}
    </article>
  )
}
