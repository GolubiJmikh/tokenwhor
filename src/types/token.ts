export type TransactionCategory = 'game' | 'bonus' | 'purchase' | 'quest'
export type TransactionStatus = 'completed' | 'cancelled'

export interface TokenTransaction {
  id: string
  description: string
  amount: number
  category: TransactionCategory
  status: TransactionStatus
  createdAt: string
  isBonus: boolean
  balanceAfter: number
  source?: string
}

export interface ShopItem {
  id: string
  name: string
  description: string
  price: number
  emoji: string
}
export type GameId = 'roulette' | 'dice' | 'coinflip' | 'limbo' | 'wheel' | 'mines'
export interface Game {
  id: GameId
  name: string
  tagline: string
  description: string
  emoji: string
  minBet: number
  maxBet: number
  defaultBet: number
  maxMultiplier: string
}

export type QuestKind = 'games' | 'wins' | 'bonus' | 'purchase'

export interface Quest {
  id: string
  title: string
  description: string
  kind: QuestKind
  target: number
  reward: number
}

export interface LeaderboardPlayer {
  id: string
  name: string
  score: number
  byGame: Partial<Record<GameId, number>>
}

/** Снимок кошелька игрока — то, что «отдаёт сервер» */
export interface WalletSnapshot {
  transactions: TokenTransaction[]
  purchased: string[]
  lastBonus: string | null
}