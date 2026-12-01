type LoaderProps = { text?: string }

export function Loader({ text = 'Загрузка...' }: LoaderProps) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader-spinner" />
      <span>{text}</span>
    </div>
  )
}
