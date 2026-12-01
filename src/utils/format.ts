import type { TransactionCategory } from '../types/token'

export const categoryLabels: Record<TransactionCategory, string> = {
  game: 'Игра',
  bonus: 'Бонус',
  purchase: 'Покупка',
  quest: 'Задание',
}

export function formatDate(value: string) {
  return new Date(value).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatTokens(amount: number, withSign = false) {
  const sign = withSign && amount > 0 ? '+' : ''
  return `${sign}${amount.toLocaleString('ru-RU')} ₮`
}

export function getTodayKey() {
  return new Date().toISOString().slice(0, 10)
}
