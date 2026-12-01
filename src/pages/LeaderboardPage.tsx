import { useEffect, useMemo, useState } from 'react'
import type { LeaderboardPlayer } from '../types/token'
import { fetchLeaderboardMock } from '../mocks/api'
import { Loader } from '../components/Loader'
import { formatTokens } from '../utils/format'

type LeaderboardPageProps = { balance: number }

export function LeaderboardPage({ balance }: LeaderboardPageProps) {
  const [players, setPlayers] = useState<LeaderboardPlayer[]>([])
  const [isLoading, setIsLoading] = useState(true)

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

  const ranked = useMemo(
    () => [...players, { id: 'me', name: 'Вы', score: balance }].sort((a, b) => b.score - a.score),
    [players, balance],
  )

  return (
    <section className="page-section">
      <p className="eyebrow">Соперничество</p>
      <h1>Лидерборд</h1>
      <p className="page-description">Рейтинг игроков по количеству токенов.</p>

      <div className="panel leaderboard">
        {isLoading ? (
          <Loader text="Загрузка рейтинга..." />
        ) : (
          ranked.map((player, index) => (
            <div className={`leader-row ${player.id === 'me' ? 'leader-me' : ''}`} key={player.id}>
              <span className="leader-place">#{index + 1}</span>
              <span className="leader-name">{player.name}</span>
              <strong>{formatTokens(player.score)}</strong>
            </div>
          ))
        )}
      </div>
    </section>
  )
}
