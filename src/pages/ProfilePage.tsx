import { useMemo } from 'react'
import type { TokenTransaction } from '../types/token'
import { StatCard } from '../components/StatCard'
import { formatTokens } from '../utils/format'

type ProfilePageProps = { balance: number; level: number; transactions: TokenTransaction[] }

export function ProfilePage({ balance, level, transactions }: ProfilePageProps) {
  const stats = useMemo(() => {
    const gameTx = transactions.filter((tx) => tx.category === 'game')
    return {
      games: gameTx.length,
      wins: gameTx.filter((tx) => tx.amount > 0).length,
      earned: transactions.filter((tx) => tx.amount > 0).reduce((sum, tx) => sum + tx.amount, 0),
    }
  }, [transactions])

  const achievements = [
    { icon: '🎯', title: 'Первый шаг', text: 'Совершить первую операцию', done: transactions.length > 0 },
    { icon: '🏆', title: 'Азартный игрок', text: 'Сыграть пять игр', done: stats.games >= 5 },
    { icon: '💎', title: 'Богач', text: 'Накопить 2000 токенов', done: balance >= 2000 },
  ]

  return (
    <section className="page-section">
      <p className="eyebrow">Профиль игрока</p>
      <h1>Профиль</h1>

      <div className="profile-header panel">
        <div className="avatar">👾</div>
        <div>
          <h2>Игрок Токенвхор</h2>
          <p className="muted">Уровень {level}</p>
        </div>
      </div>

      <div className="stats-grid four">
        <StatCard label="Баланс" value={formatTokens(balance)} />
        <StatCard label="Сыграно игр" value={stats.games} />
        <StatCard label="Побед" value={stats.wins} />
        <StatCard label="Всего заработано" value={formatTokens(stats.earned)} />
      </div>

      <div className="panel">
        <h2>Достижения</h2>
        <div className="achievement-list">
          {achievements.map((a) => (
            <div key={a.title} className={`achievement ${a.done ? 'achievement-done' : ''}`}>
              <span>{a.done ? a.icon : '🔒'}</span>
              <div>
                <strong>{a.title}</strong>
                <p>{a.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
