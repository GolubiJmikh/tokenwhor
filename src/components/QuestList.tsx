import type { Quest, TokenTransaction } from '../types/token'
import { getQuestProgress } from '../utils/wallet'
import { formatTokens } from '../utils/format'

type QuestListProps = {
  quests: Quest[]
  transactions: TokenTransaction[]
}

export function QuestList({ quests, transactions }: QuestListProps) {
  return (
    <ul className="quest-list">
      {quests.map((quest) => {
        const done = getQuestProgress(quest, transactions)
        const isComplete = done >= quest.target
        return (
          <li key={quest.id} className={`quest ${isComplete ? 'quest-done' : ''}`}>
            <div className="quest-info">
              <strong>{quest.title}</strong>
              <span>{quest.description}</span>
              <div className="progress small">
                <span style={{ width: `${(done / quest.target) * 100}%` }} />
              </div>
            </div>
            <div className="quest-meta">
              <span>{done}/{quest.target}</span>
              <strong className="positive">{formatTokens(quest.reward, true)}</strong>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
