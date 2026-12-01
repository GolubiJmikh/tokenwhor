import type { LeaderboardPlayer, Quest, WalletSnapshot } from '../types/token'
import { initialTransactions } from './transactions'
import { dailyQuests } from './quests'
import { leaderboardPlayers } from './leaderboard'
import { loadWallet } from '../utils/storage'

/** Имитация сетевой задержки */
function delay<T>(value: T, ms = 700): Promise<T> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(value), ms)
  })
}

/**
 * «Запрос» кошелька игрока.
 * Если игрок уже играл — берём сохранённое состояние из localStorage,
 * иначе возвращаем стартовые mock-транзакции.
 */
export function fetchWalletMock(): Promise<WalletSnapshot> {
  const saved = loadWallet()
  const snapshot: WalletSnapshot = saved ?? {
    transactions: initialTransactions.map((tx) => ({ ...tx })),
    purchased: [],
    lastBonus: null,
  }
  return delay(snapshot)
}

/** «Запрос» списка заданий дня */
export function fetchQuestsMock(): Promise<Quest[]> {
  return delay(dailyQuests.map((quest) => ({ ...quest })), 500)
}

/** «Запрос» рейтинга игроков */
export function fetchLeaderboardMock(): Promise<LeaderboardPlayer[]> {
  return delay(leaderboardPlayers.map((player) => ({ ...player })), 600)
}
