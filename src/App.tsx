import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { useWallet } from './hooks/useWallet'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { LobbyPage } from './pages/LobbyPage'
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
      <div className="app">
        <Header balance={wallet.balance} isLoading={wallet.isLoading} />

        <main className="container">
          <Routes>
            <Route
              path="/"
              element={
                <LobbyPage
                  isLoading={wallet.isLoading}
                  balance={wallet.balance}
                  level={wallet.level}
                  progress={wallet.progress}
                  transactions={wallet.transactions}
                  canClaimBonus={wallet.canClaimBonus}
                  onClaimBonus={wallet.claimBonus}
                />
              }
            />
            <Route path="/game" element={<GamePage balance={wallet.balance} onPlay={wallet.playGame} />} />
            <Route
              path="/shop"
              element={<ShopPage balance={wallet.balance} purchased={wallet.purchased} onBuy={wallet.buyItem} />}
            />
            <Route
              path="/profile"
              element={<ProfilePage balance={wallet.balance} level={wallet.level} transactions={wallet.transactions} />}
            />
            <Route path="/history" element={<HistoryPage transactions={wallet.transactions} />} />
            <Route path="/leaderboard" element={<LeaderboardPage balance={wallet.balance} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}
