import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useWalletContext } from '../hooks/useWalletContext'
import { StatCard } from '../components/StatCard'
import { shopItems } from '../mocks/shopItems'
import { formatTokens } from '../utils/format'

export function ProfilePage() {
  const { balance, level, transactions, purchased } = useWalletContext()

  const stats = useMemo(() => {
    const gameTx = transactions.filter((tx) => tx.category === 'game')
    return {
      games: gameTx.length,
      wins: gameTx.filter((tx) => tx.amount > 0).length,
      earned: transactions
        .filter((tx) => tx.amount > 0)
        .reduce((sum, tx) => sum + tx.amount, 0),
    }
  }, [transactions])

  const achievements = [
    { icon: '🎯', title: 'Первый шаг', text: 'Совершить первую операцию', done: transactions.length > 0 },
    { icon: '🏆', title: 'Азартный игрок', text: 'Сыграть пять игр', done: stats.games >= 5 },
    { icon: '💎', title: 'Богач', text: 'Накопить 2000 токенов', done: balance >= 2000 },
    { icon: '🛍️', title: 'Коллекционер', text: 'Купить любой предмет', done: purchased.length > 0 },
  ]

  const ownedItems = shopItems.filter((item) => purchased.includes(item.id))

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

      <div className="panel">
        <h2>Купленные предметы</h2>
        {ownedItems.length === 0 ? (
          <p className="muted">
            Пока ничего не куплено.{' '}
            <Link to="/shop" className="text-link">Перейти в магазин →</Link>
          </p>
        ) : (
          <div className="achievement-list">
            {ownedItems.map((item) => (
              <div key={item.id} className="achievement achievement-done">
                <span>{item.emoji}</span>
                <div>
                  <strong>{item.name}</strong>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <nav className="page-links" aria-label="Связанные разделы">
        <Link to="/history" className="text-link">Полная история операций →</Link>
        <Link to="/leaderboard" className="text-link">Сравнить с другими игроками →</Link>
      </nav>
    </section>
  )
}