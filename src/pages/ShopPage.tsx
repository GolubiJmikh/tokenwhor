import { useState } from 'react'
import type { ShopItem } from '../types/token'
import { shopItems } from '../mocks/shopItems'
import { formatTokens } from '../utils/format'

type ShopPageProps = {
  balance: number
  purchased: string[]
  onBuy: (item: ShopItem) => string
}

export function ShopPage({ balance, purchased, onBuy }: ShopPageProps) {
  const [message, setMessage] = useState('')

  return (
    <section className="page-section">
      <p className="eyebrow">Магазин</p>
      <h1>Предметы за токены</h1>
      <p className="page-description">
        Баланс: <strong>{formatTokens(balance)}</strong>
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
                onClick={() => setMessage(onBuy(item))}
              >
                {isPurchased ? 'Куплено' : 'Купить'}
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}
