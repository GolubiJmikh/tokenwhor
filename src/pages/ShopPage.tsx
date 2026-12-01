import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useWalletContext } from '../hooks/useWalletContext'
import { shopItems } from '../mocks/shopItems'
import { formatTokens } from '../utils/format'

export function ShopPage() {
  const { balance, purchased, buyItem } = useWalletContext()
  const [message, setMessage] = useState('')

  return (
    <section className="page-section">
      <p className="eyebrow">Магазин</p>
      <h1>Предметы за токены</h1>
      <p className="page-description">
        Баланс: <strong>{formatTokens(balance)}</strong>. Не хватает токенов?{' '}
        <Link to="/games" className="text-link">Сыграть в рулетку</Link>
      </p>
      {message && <p className="message">{message}</p>}

      <div className="shop-grid">
        {shopItems.map((item) => {
          const isPurchased = purchased.includes(item.id)
          return (
            <article className="shop-card" key={item.id}>
              <div className="shop-emoji">{item.emoji}</div>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <strong>{formatTokens(item.price)}</strong>
              <button
                className="button secondary"
                disabled={isPurchased}
                onClick={() => setMessage(buyItem(item))}
              >
                {isPurchased ? 'Куплено' : 'Купить'}
              </button>
            </article>
          )
        })}
      </div>

      <nav className="page-links" aria-label="Связанные разделы">
        <Link to="/profile" className="text-link">Купленные предметы в профиле →</Link>
      </nav>
    </section>
  )
}