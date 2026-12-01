import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="page-section">
      <p className="eyebrow">Ошибка 404</p>
      <h1>Страница не найдена</h1>
      <Link to="/" className="button primary">
        Вернуться в лобби
      </Link>
    </section>
  )
}
