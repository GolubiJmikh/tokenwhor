import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { TransactionCategory } from '../types/token'
import { useWalletContext } from '../hooks/useWalletContext'
import { TransactionList } from '../components/TransactionList'
import { categoryLabels } from '../utils/format'

type Filter = TransactionCategory | 'all'

const filters: Filter[] = ['all', 'game', 'bonus', 'purchase', 'quest']

export function HistoryPage() {
  const { transactions } = useWalletContext()
  const [filter, setFilter] = useState<Filter>('all')

  const visible =
    filter === 'all' ? transactions : transactions.filter((tx) => tx.category === filter)

  return (
    <section className="page-section">
      <p className="eyebrow">История</p>
      <h1>История операций</h1>
      <p className="page-description">Все начисления и списания токенов.</p>

      <div className="filters" role="group" aria-label="Фильтр по категории">
        {filters.map((value) => (
          <button
            key={value}
            type="button"
            className={`chip ${filter === value ? 'chip-active' : ''}`}
            onClick={() => setFilter(value)}
          >
            {value === 'all' ? 'Все' : categoryLabels[value]}
          </button>
        ))}
      </div>

      <div className="panel">
        {visible.length === 0 && transactions.length > 0 ? (
          <p className="muted">В категории «{categoryLabels[filter as TransactionCategory]}» операций нет.</p>
        ) : (
          <TransactionList transactions={visible} />
        )}
      </div>

      <nav className="page-links" aria-label="Связанные разделы">
        <Link to="/" className="text-link">← Вернуться в лобби</Link>
        <Link to="/games" className="text-link">Сыграть ещё →</Link>
      </nav>
    </section>
  )
}