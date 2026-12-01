import { StatCard } from './StatCard'
import { formatTokens } from '../utils/format'

type StatsGridProps = {
  balance: number
  level: number
  progress: number
  operationsCount: number
}

export function StatsGrid({ balance, level, progress, operationsCount }: StatsGridProps) {
  return (
    <section className="stats-grid">
      <StatCard label="Текущий баланс" value={formatTokens(balance)} hint="виртуальных токенов" />
      <StatCard
        label="Текущий уровень"
        value={`Уровень ${level}`}
        progress={progress}
        hint={`${Math.round(progress)}% до следующего уровня`}
      />
      <StatCard label="Активность" value={operationsCount} hint="операций в истории" />
    </section>
  )
}
