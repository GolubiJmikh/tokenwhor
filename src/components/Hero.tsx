import { Link } from 'react-router-dom'
import heroImage from '../assets/hero.png'

type HeroProps = {
  canClaimBonus: boolean
  onClaimBonus: () => void
  message: string
}

export function Hero({ canClaimBonus, onClaimBonus, message }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">Аркадный центр</p>
        <h1>Играй. Выигрывай. Собирай.</h1>
        <p className="hero-text">
          Токенвхор — браузерная аркада с виртуальными токенами. Зарабатывай их
          в мини-играх и заданиях, трать в магазине и поднимайся в рейтинге.
        </p>

        <div className="actions">
          <Link to="/games" className="button primary">
            🎰 Начать игру
          </Link>
          <button className="button secondary" disabled={!canClaimBonus} onClick={onClaimBonus}>
            🎁 {canClaimBonus ? 'Получить бонус' : 'Бонус получен'}
          </button>
        </div>

        {message && <p className="message">{message}</p>}
      </div>

      <img className="hero-image" src={heroImage} alt="Монета Токенвхор" />
    </section>
  )
}
