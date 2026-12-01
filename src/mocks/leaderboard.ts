import type { LeaderboardPlayer } from '../types/token'

export const leaderboardPlayers: LeaderboardPlayer[] = [
  { id: 'p1', name: 'ЛисаУдачи',     score: 4820, byGame: { roulette: 640, dice: 1210, coinflip: 300, limbo: 980, wheel: 450, mines: 1240 } },
  { id: 'p2', name: 'ПиксельКороль', score: 3650, byGame: { roulette: 820, dice: 400, coinflip: 1100, limbo: -120, wheel: 760, mines: 690 } },
  { id: 'p3', name: 'НеонКот',       score: 2990, byGame: { roulette: 210, dice: 980, coinflip: 150, limbo: 1430, wheel: -90, mines: 310 } },
  { id: 'p4', name: 'Сова_Ночная',   score: 1710, byGame: { roulette: 90, dice: -140, coinflip: 420, limbo: 260, wheel: 880, mines: 200 } },
  { id: 'p5', name: 'Везунчик77',    score: 1290, byGame: { roulette: 380, dice: 220, coinflip: -60, limbo: 70, wheel: 150, mines: 530 } },
]