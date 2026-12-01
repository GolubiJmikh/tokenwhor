import { useState } from 'react'
import { formatTokens } from '../utils/format'
import { GAME_COST } from '../utils/wallet'

type GamePageProps = { balance: number; onPlay: () => string }

export function GamePage({ balance, onPlay }: GamePageProps) {
  const [result, setResult] = useState('Сделай ставку и испытай удачу!')

  return (
    <section className="page-section">
      <p className="eyebrow">Мини-игра</p>
      <h1>Рулетка удачи</h1>
      <p className="page-description">
        Стоимость одной попытки — {GAME_COST} токенов. Победа принесёт от 100 до 300 токенов.
      </p>

      <div className="game-card">
        <div className="roulette">🎰</div>
        <h2>{result}</h2>
        <p className="muted">Ваш баланс: {formatTokens(balance)}</p>
        <button className="button primary large" onClick={() => setResult(onPlay())}>
          Крутить за {GAME_COST} токенов
        </button>
      </div>
    </section>
  )
}
