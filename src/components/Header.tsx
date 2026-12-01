import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { formatTokens } from '../utils/format'

type HeaderProps = {
  balance: number
  isLoading: boolean
}

const links = [
  { to: '/', label: 'Лобби', end: true },
  { to: '/game', label: 'Играть' },
  { to: '/shop', label: 'Магазин' },
  { to: '/profile', label: 'Профиль' },
  { to: '/history', label: 'История' },
  { to: '/leaderboard', label: 'Лидерборд' },
]

export function Header({ balance, isLoading }: HeaderProps) {
  // useState: открыто ли мобильное меню
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="topbar">
      <Link to="/" className="brand" onClick={() => setIsMenuOpen(false)}>
        <span className="brand-mark">₮</span>
        <span>Токенвхор</span>
      </Link>

      <nav
        id="main-nav"
        className={`nav ${isMenuOpen ? 'nav-open' : ''}`}
        aria-label="Основная навигация"
      >
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            onClick={() => setIsMenuOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="balance" title="Текущий баланс">
        <span>Баланс</span>
        <strong>{isLoading ? '…' : formatTokens(balance)}</strong>
      </div>

      <button
        type="button"
        className={`burger ${isMenuOpen ? 'burger-open' : ''}`}
        aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
        aria-expanded={isMenuOpen}
        aria-controls="main-nav"
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  )
}