import type { TokenTransaction } from '../types/token'
import { categoryLabels, formatDate, formatTokens } from '../utils/format'

type TransactionListProps = {
  transactions: TokenTransaction[]
}

export function TransactionList({ transactions }: TransactionListProps) {
  if (transactions.length === 0) {
    return <p className="muted">Операций пока нет.</p>
  }

  return (
    <ul className="transactions">
      {transactions.map((tx) => (
        <li className="transaction" key={tx.id}>
          <div>
            <strong>{tx.description}</strong>
            <span>
              {formatDate(tx.createdAt)} · <em className={`tag tag-${tx.category}`}>{categoryLabels[tx.category]}</em>
            </span>
          </div>
          <strong className={tx.amount >= 0 ? 'positive' : 'negative'}>
            {formatTokens(tx.amount, true)}
          </strong>
        </li>
      ))}
    </ul>
  )
}
