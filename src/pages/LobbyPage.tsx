import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Quest, TokenTransaction } from '../types/token'
import { fetchQuestsMock } from '../mocks/api'
import { Hero } from '../components/Hero'
import { StatsGrid } from '../components/StatsGrid'
import { FeatureCards } from '../components/FeatureCards'
import { SectionHeading } from '../components/SectionHeading'
import { TransactionList } from '../components/TransactionList'
import { QuestList } from '../components/QuestList'
import { Loader } from '../components/Loader'

type LobbyPageProps = {
  isLoading: boolean
  balance: number
  level: number
  progress: number
  transactions: TokenTransaction[]
  canClaimBonus: boolean
  onClaimBonus: () => string
}

export function LobbyPage({
  isLoading,
  balance,
  level,
  progress,
  transactions,
  canClaimBonus,
  onClaimBonus,
}: LobbyPageProps) {
  const [message, setMessage] = useState('')

  // useState: задания дня, полученные из mock-источника
  const [quests, setQuests] = useState<Quest[]>([])
  const [isQuestsLoading, setIsQuestsLoading] = useState(true)

  // useEffect: запрашиваем задания при открытии лобби
  useEffect(() => {
    let isActive = true
    fetchQuestsMock().then((data) => {
      if (!isActive) return
      setQuests(data)
      setIsQuestsLoading(false)
    })
    return () => {
      isActive = false
    }
  }, [])

  return (
    <>
      <Hero
        canClaimBonus={canClaimBonus && !isLoading}
        onClaimBonus={() => setMessage(onClaimBonus())}
        message={message}
      />

      {isLoading ? (
        <Loader text="Загрузка данных игрока..." />
      ) : (
        <StatsGrid
          balance={balance}
          level={level}
          progress={progress}
          operationsCount={transactions.length}
        />
      )}

      <SectionHeading eyebrow="Быстрый доступ" title="Что сделать сейчас?" />
      <FeatureCards />

      <div className="two-columns">
        <section className="panel">
          <SectionHeading eyebrow="Задания дня" title="Выполняй и получай токены" />
          {isQuestsLoading || isLoading ? (
            <Loader text="Загрузка заданий..." />
          ) : (
            <QuestList quests={quests} transactions={transactions} />
          )}
        </section>

        <section className="panel">
          <SectionHeading
            eyebrow="Активность"
            title="Последние операции"
            action={
              <Link to="/history" className="text-link">
                Вся история →
              </Link>
            }
          />
          {isLoading ? (
            <Loader />
          ) : (
            <TransactionList transactions={transactions.slice(0, 4)} />
          )}
        </section>
      </div>
    </>
  )
}
