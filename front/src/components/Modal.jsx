import { useEffect } from 'react'

export default function Modal({ titulo, onFechar, children }) {
  useEffect(() => {
    const aoPressionar = (e) => e.key === 'Escape' && onFechar()
    document.addEventListener('keydown', aoPressionar)
    return () => document.removeEventListener('keydown', aoPressionar)
  }, [onFechar])

  return (
    <div className="overlay" onMouseDown={onFechar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <h2>{titulo}</h2>
        {children}
      </div>
    </div>
  )
}