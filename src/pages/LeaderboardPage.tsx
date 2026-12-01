import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { GameId, LeaderboardPlayer } from '../types/token'
import { useWalletContext } from '../hooks/useWalletContext'
import { fetchLeaderboardMock } from '../mocks/api'
import { games, gamesById } from '../mocks/games'
import { Loader } from '../components/Loader'
import { formatTokens } from '../utils/format'

type Board = 'overall' | GameId

export function LeaderboardPage() {
  const { balance, transactions } = useWalletContext()
  const [players, setPlayers] = useState<LeaderboardPlayer[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // выбранный рейтинг хранится в URL: /leaderboard?game=dice
  const [searchParams, setSearchParams] = useSearchParams()
  const param = searchParams.get('game')
  const board: Board = param && param in gamesById ? (param as GameId) : 'overall'

  useEffect(() => {
    let isActive = true
    fetchLeaderboardMock().then((data) => {
      if (!isActive) return
      setPlayers(data)
      setIsLoading(false)
    })
    return () => {
      isActive = false
    }
  }, [])

  // мой чистый результат по каждой игре — из истории операций
  const myByGame = useMemo(() => {
    const result: Partial<Record<GameId, number>> = {}
    for (const tx of transactions) {
      if (tx.category === 'game' && tx.source) {
        const id = tx.source as GameId
        result[id] = (result[id] ?? 0) + tx.amount
      }
    }
    return result
  }, [transactions])

  const ranked = useMemo(() => {
    const me: LeaderboardPlayer = { id: 'me', name: 'Вы', score: balance, byGame: myByGame }
    const all = [...players, me]
    const value = (p: LeaderboardPlayer) =>
      board === 'overall' ? p.score : (p.byGame[board] ?? 0)
    return all
      .map((p) => ({ ...p, value: value(p) }))
      .sort((a, b) => b.value - a.value)
  }, [players, balance, myByGame, board])

  const myPlace = ranked.findIndex((p) => p.id === 'me') + 1
  const title = board === 'overall' ? 'Общий рейтинг' : gamesById[board].name

  function selectBoard(next: Board) {
    setSearchParams(next === 'overall' ? {} : { game: next })
  }

  return (
    <section className="page-section">
      <p className="eyebrow">Соперничество</p>
      <h1>Лидерборд</h1>
      <p className="page-description">
        {board === 'overall'
          ? 'Рейтинг игроков по количеству токенов.'
          : `Чистый выигрыш игроков в игре «${title}».`}
        {!isLoading && <> Ваше место: <strong>#{myPlace}</strong>.</>}
      </p>

      <div className="filters" role="tablist" aria-label="Выбор рейтинга">
        <button
          type="button"
          role="tab"
          aria-selected={board === 'overall'}
          className={`chip ${board === 'overall' ? 'chip-active' : ''}`}
          onClick={() => selectBoard('overall')}
        >
          🏆 Общий
        </button>
        {games.map((game) => (
          <button
            key={game.id}
            type="button"
            role="tab"
            aria-selected={board === game.id}
            className={`chip ${board === game.id ? 'chip-active' : ''}`}
            onClick={() => selectBoard(game.id)}
          >
            {game.emoji} {game.name}
          </button>
        ))}
      </div>

      <div className="panel leaderboard">
        <h2 className="leaderboard-title">{title}</h2>
        {isLoading ? (
          <Loader text="Загрузка рейтинга..." />
        ) : (
          ranked.map((player, index) => (
            <div className={`leader-row ${player.id === 'me' ? 'leader-me' : ''}`} key={player.id}>
              <span className="leader-place">#{index + 1}</span>
              <span className="leader-name">{player.name}</span>
              <strong className={board !== 'overall' && player.value < 0 ? 'negative' : ''}>
                {formatTokens(player.value, board !== 'overall')}
              </strong>
            </div>
          ))
        )}
        {!isLoading && board !== 'overall' && !(board in myByGame) && (
          <p className="muted leaderboard-hint">
            Вы ещё не играли в «{title}».{' '}
            <Link to={`/games/${board}`} className="text-link">Сыграть →</Link>
          </p>
        )}
      </div>

      <nav className="page-links" aria-label="Связанные разделы">
        <Link to={board === 'overall' ? '/games' : `/games/${board}`} className="text-link">
          Подняться в рейтинге — сыграть →
        </Link>
        <Link to="/profile" className="text-link">Мой профиль →</Link>
      </nav>
    </section>
  )
}