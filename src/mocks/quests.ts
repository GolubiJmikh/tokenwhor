import type { Quest } from '../types/token'

export const dailyQuests: Quest[] = [
  { id: 'q-games', title: 'Разогрев', description: 'Сыграть 3 раунда рулетки', kind: 'games', target: 3, reward: 60 },
  { id: 'q-wins', title: 'Везунчик', description: 'Выиграть 2 раза', kind: 'wins', target: 2, reward: 120 },
  { id: 'q-bonus', title: 'Ранняя пташка', description: 'Забрать ежедневный бонус', kind: 'bonus', target: 1, reward: 30 },
  { id: 'q-shop', title: 'Коллекционер', description: 'Купить любой предмет', kind: 'purchase', target: 1, reward: 80 },
]
