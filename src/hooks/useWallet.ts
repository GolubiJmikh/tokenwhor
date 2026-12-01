import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ShopItem, TokenTransaction, TransactionCategory } from '../types/token'
import { fetchWalletMock } from '../mocks/api'
import { saveWallet } from '../utils/storage'
import { getTodayKey } from '../utils/format'
import { DAILY_BONUS, GAME_COST, getBalance, getLevel, getLevelProgress } from '../utils/wallet'

export function useWallet() {
  // useState: данные, пришедшие из mock-источника, и флаг загрузки
  const [transactions, setTransactions] = useState<TokenTransaction[]>([])
  const [purchased, setPurchased] = useState<string[]>([])
  const [lastBonus, setLastBonus] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // useEffect: один раз при открытии приложения «запрашиваем сервер»
  useEffect(() => {
    let isActive = true

    fetchWalletMock().then((snapshot) => {
      if (!isActive) return
      setTransactions(snapshot.transactions)
      setPurchased(snapshot.purchased)
      setLastBonus(snapshot.lastBonus)
      setIsLoading(false)
    })

    return () => {
      isActive = false
    }
  }, [])

  // useEffect: сохраняем изменения, но только после завершения загрузки,
  // чтобы не затереть сохранённые данные пустым состоянием
  useEffect(() => {
    if (isLoading) return
    saveWallet({ transactions, purchased, lastBonus })
  }, [transactions, purchased, lastBonus, isLoading])

  const balance = getBalance(transactions)
  const level = getLevel(balance)
  const progress = getLevelProgress(balance)
  const canClaimBonus = lastBonus !== getTodayKey()

  const addTransaction = useCallback(
    (amount: number, description: string, category: TransactionCategory, isBonus = false) => {
      setTransactions((current) => {
        const nextBalance = getBalance(current) + amount
        const tx: TokenTransaction = {
          id: crypto.randomUUID(),
          description,
          amount,
          category,
          status: 'completed',
          createdAt: new Date().toISOString(),
          isBonus,
          balanceAfter: nextBalance,
        }
        return [tx, ...current]
      })
    },
    [],
  )

  function claimBonus() {
    if (!canClaimBonus) return 'Бонус уже получен сегодня.'
    addTransaction(DAILY_BONUS, 'Ежедневный бонус', 'bonus', true)
    setLastBonus(getTodayKey())
    return `Вы получили ${DAILY_BONUS} токенов!`
  }

  function playGame() {
    if (balance < GAME_COST) return 'Недостаточно токенов для игры.'
    const isWin = Math.random() > 0.45
    if (isWin) {
      const prize = Math.floor(Math.random() * 3 + 1) * 100
      addTransaction(prize, `Выигрыш в рулетке: ${prize} токенов`, 'game')
      return `Поздравляем! Вы выиграли ${prize} токенов!`
    }
    addTransaction(-GAME_COST, 'Проигрыш в рулетке', 'game')
    return `В этот раз не повезло. Списано ${GAME_COST} токенов.`
  }

  function buyItem(item: ShopItem) {
    if (purchased.includes(item.id)) return 'Этот предмет уже куплен.'
    if (balance < item.price) return 'Недостаточно токенов для покупки.'
    addTransaction(-item.price, `Покупка: ${item.name}`, 'purchase')
    setPurchased((current) => [...current, item.id])
    return `Предмет «${item.name}» куплен!`
  }

  return useMemo(
    () => ({
      transactions,
      purchased,
      isLoading,
      balance,
      level,
      progress,
      canClaimBonus,
      claimBonus,
      playGame,
      buyItem,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [transactions, purchased, isLoading, balance, level, progress, canClaimBonus],
  )
}
