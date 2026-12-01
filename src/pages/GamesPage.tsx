import { Link } from 'react-router-dom'
import { useWalletContext } from '../hooks/useWalletContext'
import { games } from '../mocks/games'
import { formatTokens } from '../utils/format'

export function GamesPage() {
  const { transactions, balance } = useWalletContext()

  return (
    <section className="page-section">
      <p className="eyebrow">Игровой зал</p>
      <h1>Выбери игру</h1>
      <p className="page-description">
        Шесть мини-игр с разным риском. Ваш баланс: <strong>{formatTokens(balance)}</strong>.
      </p>

      <div className="cards-grid">
        {games.map((game) => {
          const rounds = transactions.filter((tx) => tx.source === game.id)
          const wins = rounds.filter((tx) => tx.amount > 0).length
          const net = rounds.reduce((sum, tx) => sum + tx.amount, 0)

          return (
            <Link key={game.id} to={`/games/${game.id}`} className="feature-card game-tile">
              <span className="feature-icon">{game.emoji}</span>
              <p className="eyebrow">{game.tagline}</p>
              <h3>{game.name}</h3>
              <p>{game.description}</p>
              <dl className="game-meta">
                <div><dt>Ставка</dt><dd>{game.minBet}–{game.maxBet} ₮</dd></div>
                <div><dt>Макс.</dt><dd>{game.maxMultiplier}</dd></div>
                <div><dt>Раундов</dt><dd>{rounds.length}</dd></div>
                <div><dt>Побед</dt><dd>{wins}</dd></div>
                <div><dt>Итог</dt><dd className={net >= 0 ? 'positive' : 'negative'}>{formatTokens(net, true)}</dd></div>
              </dl>
            </Link>
          )
        })}
      </div>
    </section>
  )
}