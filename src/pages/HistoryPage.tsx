import { useState } from 'react'
import type { TokenTransaction, TransactionCategory } from '../types/token'
import { TransactionList } from '../components/TransactionList'
import { categoryLabels } from '../utils/format'

type HistoryPageProps = { transactions: TokenTransaction[] }
type Filter = TransactionCategory | 'all'

export function HistoryPage({ transactions }: HistoryPageProps) {
  const [filter, setFilter] = useState<Filter>('all')
  const visible = filter === 'all' ? transactions : transactions.filter((tx) => tx.category === filter)

  return (
    <section className="page-section">
      <p className="eyebrow">История</p>
      <h1>История операций</h1>
      <p className="page-description">Все начисления и списания токенов.</p>

      <div className="filters">
        {(['all', 'game', 'bonus', 'purchase', 'quest'] as Filter[]).map((value) => (
          <button
            key={value}
            className={`chip ${filter === value ? 'chip-active' : ''}`}
            onClick={() => setFilter(value)}
          >
            {value === 'all' ? 'Все' : categoryLabels[value]}
          </button>
        ))}
      </div>

      <div className="panel">
        <TransactionList transactions={visible} />
      </div>
    </section>
  )
}
