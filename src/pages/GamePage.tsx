import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Game, GameId } from '../types/token'
import { useWalletContext } from '../hooks/useWalletContext'
import { gamesById } from '../mocks/games'
import { formatTokens } from '../utils/format'
import { NotFoundPage } from './NotFoundPage'

/** Общие props для всех механик */
type MechanicProps = {
  game: Game
  bet: number
  /** Можно ли сейчас начать раунд на текущую ставку */
  canPlay: boolean
  /** Фиксирует результат: payout — сколько вернулось игроку */
  settle: (payout: number, detail: string) => void
}

const rnd = (n: number) => Math.floor(Math.random() * n)

/* ---------- Рулетка удачи ---------- */
function Roulette({ bet, canPlay, settle }: MechanicProps) {
  const [face, setFace] = useState('🎰')
  function spin() {
    const mult = [0, 0, 2, 0, 3, 4][rnd(6)]
    setFace(mult ? '🎉' : '💨')
    settle(bet * mult, mult ? `выпало ×${mult}` : 'пусто')
  }
  return (
    <div className="mechanic">
      <div className="big-face">{face}</div>
      <button className="button primary large" disabled={!canPlay} onClick={spin}>Крутить</button>
    </div>
  )
}

/* ---------- Кости судьбы ---------- */
function Dice({ bet, canPlay, settle }: MechanicProps) {
  const [target, setTarget] = useState(50)
  const [mode, setMode] = useState<'over' | 'under'>('over')
  const [roll, setRoll] = useState<number | null>(null)

  const chance = mode === 'over' ? 100 - target : target - 1 // в процентах
  const mult = Math.max(1.01, Math.round((99 / chance) * 100) / 100)

  function play() {
    const r = rnd(100) + 1
    setRoll(r)
    const win = mode === 'over' ? r > target : r < target
    settle(win ? Math.round(bet * mult) : 0, `выпало ${r}, ставка «${mode === 'over' ? 'больше' : 'меньше'} ${target}»`)
  }

  return (
    <div className="mechanic">
      <div className="big-face">{roll ?? '🎲'}</div>
      <label className="field">
        <span>Число: {target}</span>
        <input type="range" min={2} max={98} value={target} onChange={(e) => setTarget(Number(e.target.value))} />
      </label>
      <div className="choice-row">
        <button className={`chip ${mode === 'under' ? 'chip-active' : ''}`} onClick={() => setMode('under')}>Меньше {target}</button>
        <button className={`chip ${mode === 'over' ? 'chip-active' : ''}`} onClick={() => setMode('over')}>Больше {target}</button>
      </div>
      <p className="muted">Шанс {chance}% · множитель ×{mult}</p>
      <button className="button primary large" disabled={!canPlay} onClick={play}>Бросить</button>
    </div>
  )
}

/* ---------- Орёл и решка ---------- */
function CoinFlip({ bet, canPlay, settle }: MechanicProps) {
  const [side, setSide] = useState<'heads' | 'tails'>('heads')
  const [result, setResult] = useState<string>('🪙')
  function flip() {
    const outcome = rnd(2) === 0 ? 'heads' : 'tails'
    setResult(outcome === 'heads' ? '🦅' : '🔘')
    const win = outcome === side
    settle(win ? bet * 2 : 0, `выпал ${outcome === 'heads' ? 'орёл' : 'решка'}`)
  }
  return (
    <div className="mechanic">
      <div className="big-face">{result}</div>
      <div className="choice-row">
        <button className={`chip ${side === 'heads' ? 'chip-active' : ''}`} onClick={() => setSide('heads')}>🦅 Орёл</button>
        <button className={`chip ${side === 'tails' ? 'chip-active' : ''}`} onClick={() => setSide('tails')}>🔘 Решка</button>
      </div>
      <button className="button primary large" disabled={!canPlay} onClick={flip}>Подбросить</button>
    </div>
  )
}

/* ---------- Лимбо ---------- */
function Limbo({ bet, canPlay, settle }: MechanicProps) {
  const [target, setTarget] = useState(2)
  const [result, setResult] = useState<number | null>(null)
  const chance = Math.min(99, Math.round((99 / target) * 10) / 10)

  function play() {
    const r = Math.min(100, Math.round((0.99 / Math.max(Math.random(), 0.0099)) * 100) / 100)
    setResult(r)
    settle(r >= target ? Math.round(bet * target) : 0, `результат ×${r} при цели ×${target}`)
  }

  return (
    <div className="mechanic">
      <div className="big-face">{result !== null ? `×${result}` : '🚀'}</div>
      <label className="field">
        <span>Целевой множитель</span>
        <input
          type="number" min={1.01} max={100} step={0.01} value={target}
          onChange={(e) => setTarget(Math.min(100, Math.max(1.01, Number(e.target.value) || 1.01)))}
        />
      </label>
      <p className="muted">Шанс ≈ {chance}%</p>
      <button className="button primary large" disabled={!canPlay} onClick={play}>Запустить</button>
    </div>
  )
}

/* ---------- Колесо фортуны ---------- */
const SECTORS = [0, 1.5, 0, 2, 0, 3, 0, 1.5, 0, 5]

function Wheel({ bet, canPlay, settle }: MechanicProps) {
  const [index, setIndex] = useState<number | null>(null)
  function spin() {
    const i = rnd(SECTORS.length)
    setIndex(i)
    settle(Math.round(bet * SECTORS[i]), `сектор ×${SECTORS[i]}`)
  }
  return (
    <div className="mechanic">
      <div className="wheel">
        {SECTORS.map((m, i) => (
          <span key={i} className={`sector ${index === i ? 'sector-hit' : ''} ${m === 0 ? 'sector-zero' : ''}`}>×{m}</span>
        ))}
      </div>
      <button className="button primary large" disabled={!canPlay} onClick={spin}>Крутить колесо</button>
    </div>
  )
}

/* ---------- Минное поле ---------- */
const CELLS = 25
const MINES = 3

function Mines({ bet, canPlay, settle }: MechanicProps) {
  const [mines, setMines] = useState<Set<number>>(new Set())
  const [opened, setOpened] = useState<Set<number>>(new Set())
  const [status, setStatus] = useState<'idle' | 'playing' | 'won' | 'lost'>('idle')

  const multiplier = Math.round((1 + opened.size * 0.3) * 100) / 100

  function start() {
    const next = new Set<number>()
    while (next.size < MINES) next.add(rnd(CELLS))
    setMines(next)
    setOpened(new Set())
    setStatus('playing')
  }

  function open(i: number) {
    if (status !== 'playing' || opened.has(i)) return
    if (mines.has(i)) {
      setStatus('lost')
      settle(0, `подорвался на ${opened.size + 1}-й клетке`)
      return
    }
    const next = new Set(opened).add(i)
    setOpened(next)
    if (next.size === CELLS - MINES) cashOut(next.size)
  }

  function cashOut(count = opened.size) {
    const mult = Math.round((1 + count * 0.3) * 100) / 100
    setStatus('won')
    settle(Math.round(bet * mult), `забрал ×${mult} после ${count} клеток`)
  }

  return (
    <div className="mechanic">
      <div className="mines-grid">
        {Array.from({ length: CELLS }, (_, i) => {
          const revealed = status !== 'playing' && status !== 'idle'
          const isMine = mines.has(i)
          const isOpen = opened.has(i)
          return (
            <button
              key={i}
              className={`mine-cell ${isOpen ? 'mine-open' : ''} ${revealed && isMine ? 'mine-boom' : ''}`}
              disabled={status !== 'playing' || isOpen}
              onClick={() => open(i)}
              aria-label={`Клетка ${i + 1}`}
            >
              {isOpen ? '💎' : revealed && isMine ? '💣' : ''}
            </button>
          )
        })}
      </div>
      <p className="muted">Открыто: {opened.size} · текущий множитель ×{multiplier}</p>
      {status === 'playing' ? (
        <button className="button secondary large" disabled={opened.size === 0} onClick={() => cashOut()}>
          Забрать {Math.round(bet * multiplier)} ₮
        </button>
      ) : (
        <button className="button primary large" disabled={!canPlay} onClick={start}>
          {status === 'idle' ? 'Начать' : 'Ещё раз'}
        </button>
      )}
    </div>
  )
}

const mechanics: Record<GameId, (p: MechanicProps) => React.JSX.Element> = {
  roulette: Roulette, dice: Dice, coinflip: CoinFlip, limbo: Limbo, wheel: Wheel, mines: Mines,
}

/* ---------- Страница игры ---------- */
export function GamePage() {
  const { gameId } = useParams()
  const game = gameId && gameId in gamesById ? gamesById[gameId as GameId] : null
  const { balance, canBet, settleBet } = useWalletContext()
  const [bet, setBet] = useState(game?.defaultBet ?? 50)
  const [message, setMessage] = useState('')

  if (!game) return <NotFoundPage />

  const Mechanic = mechanics[game.id]
  const betValid = bet >= game.minBet && bet <= game.maxBet

  return (
    <section className="page-section">
      <p className="eyebrow">{game.tagline}</p>
      <h1>{game.emoji} {game.name}</h1>
      <p className="page-description">{game.description}</p>

      <div className="game-card">
        <label className="field bet-field">
          <span>Ставка ({game.minBet}–{game.maxBet} ₮)</span>
          <input
            type="number" min={game.minBet} max={game.maxBet} step={10} value={bet}
            onChange={(e) => setBet(Number(e.target.value))}
          />
          {!betValid && <small className="negative">Ставка вне диапазона</small>}
          {betValid && !canBet(bet) && <small className="negative">Недостаточно токенов</small>}
        </label>

        <Mechanic
          key={game.id}
          game={game}
          bet={bet}
          canPlay={betValid && canBet(bet)}
          settle={(payout, detail) => setMessage(settleBet(game, bet, payout, detail))}
        />

        {message && <p className="message">{message}</p>}
        <p className="muted">Баланс: {formatTokens(balance)}</p>
      </div>

      <nav className="page-links" aria-label="Связанные разделы">
        <Link to="/games" className="text-link">← Все игры</Link>
        <Link to="/history" className="text-link">История раундов →</Link>
        <Link to={`/leaderboard?game=${game.id}`} className="text-link">Рейтинг по игре →</Link>
      </nav>
    </section>
  )
}