import type { Game } from '../types/token'

export const games: Game[] = [
  {
    id: 'roulette',
    name: 'Рулетка удачи',
    tagline: 'Классика зала',
    description: 'Одна кнопка — один шанс. Выигрыш до ×4 от ставки.',
    emoji: '🎰',
    minBet: 10, maxBet: 200, defaultBet: 50,
    maxMultiplier: '×4',
  },
  {
    id: 'dice',
    name: 'Кости судьбы',
    tagline: 'Сам выбираешь риск',
    description: 'Назови число от 2 до 98 и угадай, выпадет больше или меньше. Чем меньше шанс — тем выше множитель.',
    emoji: '🎲',
    minBet: 10, maxBet: 300, defaultBet: 50,
    maxMultiplier: '×49',
  },
  {
    id: 'coinflip',
    name: 'Орёл и решка',
    tagline: '50 на 50',
    description: 'Поставь на сторону монеты. Угадал — ставка удваивается.',
    emoji: '🪙',
    minBet: 10, maxBet: 500, defaultBet: 50,
    maxMultiplier: '×2',
  },
  {
    id: 'limbo',
    name: 'Лимбо',
    tagline: 'Поймай множитель',
    description: 'Задай целевой множитель. Если случайный результат окажется не ниже — забираешь ставку, умноженную на цель.',
    emoji: '🚀',
    minBet: 10, maxBet: 300, defaultBet: 50,
    maxMultiplier: '×100',
  },
  {
    id: 'wheel',
    name: 'Колесо фортуны',
    tagline: 'Крути и смотри',
    description: 'Десять секторов с множителями от ×0 до ×5. Куда укажет стрелка — столько и получишь.',
    emoji: '🎡',
    minBet: 10, maxBet: 200, defaultBet: 30,
    maxMultiplier: '×5',
  },
  {
    id: 'mines',
    name: 'Минное поле',
    tagline: 'Забери, пока не поздно',
    description: 'Поле 5×5, три мины. Каждая безопасная клетка увеличивает множитель. Останавливайся в любой момент.',
    emoji: '💣',
    minBet: 10, maxBet: 200, defaultBet: 30,
    maxMultiplier: '×7.6',
  },
]

export const gamesById = Object.fromEntries(games.map((g) => [g.id, g])) as Record<Game['id'], Game>