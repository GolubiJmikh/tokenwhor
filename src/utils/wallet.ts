import type { Quest, TokenTransaction } from '../types/token'

export const LEVEL_STEP = 500
export const GAME_COST = 50
export const DAILY_BONUS = 100

export function getBalance(transactions: TokenTransaction[]) {
  return transactions[0]?.balanceAfter ?? 0
}

export function getLevel(balance: number) {
  return Math.floor(balance / LEVEL_STEP) + 1
}

export function getLevelProgress(balance: number) {
  return ((balance % LEVEL_STEP) / LEVEL_STEP) * 100
}

/** Сколько выполнено по заданию, исходя из истории операций */
export function getQuestProgress(quest: Quest, transactions: TokenTransaction[]) {
  const done = transactions.filter((tx) => {
    switch (quest.kind) {
      case 'games':
        return tx.category === 'game'
      case 'wins':
        return tx.category === 'game' && tx.amount > 0
      case 'bonus':
        return tx.category === 'bonus' && !tx.description.startsWith('Стартовый')
      case 'purchase':
        return tx.category === 'purchase'
    }
  }).length
  return Math.min(done, quest.target)
}
