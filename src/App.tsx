import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { useWallet } from './hooks/useWallet'
import { Layout } from './components/Layout'
import { LobbyPage } from './pages/LobbyPage'
import { GamesPage } from './pages/GamesPage'
import { GamePage } from './pages/GamePage'
import { ShopPage } from './pages/ShopPage'
import { ProfilePage } from './pages/ProfilePage'
import { HistoryPage } from './pages/HistoryPage'
import { LeaderboardPage } from './pages/LeaderboardPage'
import { NotFoundPage } from './pages/NotFoundPage'

const basename =
  import.meta.env.BASE_URL === '/' ? undefined : import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  const wallet = useWallet()

  return (
    <BrowserRouter basename={basename}>
      <Routes>
        {/* Общий макет: меню и подвал остаются, меняется только Outlet */}
        <Route element={<Layout wallet={wallet} />}>
          <Route index element={<LobbyPage />} />
          <Route path="games" element={<GamesPage />} />
          <Route path="games/:gameId" element={<GamePage />} />
          <Route path="game" element={<Navigate to="/games" replace />} />
          <Route path="shop" element={<ShopPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="leaderboard" element={<LeaderboardPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}