import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import type { WalletState } from '../hooks/useWallet'

type LayoutProps = { wallet: WalletState }

const titles: Record<string, string> = {
  '/': 'Лобби',
  '/games': 'Игровой зал',
  '/shop': 'Магазин',
  '/profile': 'Профиль',
  '/history': 'История операций',
  '/leaderboard': 'Лидерборд',
}

export function Layout({ wallet }: LayoutProps) {
  const { pathname } = useLocation()

  // При смене маршрута: прокрутка вверх и заголовок вкладки
  useEffect(() => {
    window.scrollTo({ top: 0 })
    const title = titles[pathname] ?? (pathname.startsWith('/games/') ? 'Игра' : 'Страница не найдена')
    document.title = `${title} — Токенвхор`
  }, [pathname])

  return (
    <div className="app">
      <Header balance={wallet.balance} isLoading={wallet.isLoading} />
      <main className="container">
        <Outlet context={wallet} />
      </main>
      <Footer />
    </div>
  )
}