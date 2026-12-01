import { Link } from 'react-router-dom'

const features = [
  { to: '/game', icon: '🎰', title: 'Крутить рулетку', text: 'Попробуй удачу и выиграй до 300 токенов.' },
  { to: '/shop', icon: '🛍️', title: 'Открыть магазин', text: 'Потрать токены на уникальные предметы.' },
  { to: '/profile', icon: '🏆', title: 'Проверить прогресс', text: 'Посмотри уровень и достижения профиля.' },
]

export function FeatureCards() {
  return (
    <section className="cards-grid">
      {features.map((feature) => (
        <Link key={feature.to} to={feature.to} className="feature-card">
          <span className="feature-icon">{feature.icon}</span>
          <h3>{feature.title}</h3>
          <p>{feature.text}</p>
        </Link>
      ))}
    </section>
  )
}
