import { createContext, useContext, useMemo, useState } from 'react'

const FeedbackContext = createContext(null)

export function FeedbackProvider({ children }) {
  const [mensagens, setMensagens] = useState([])

  const api = useMemo(() => {
    const mostrar = (texto, tipo) => {
      const id = Date.now() + Math.random()
      setMensagens((m) => [...m, { id, texto, tipo }])
      setTimeout(() => setMensagens((m) => m.filter((x) => x.id !== id)), 4000)
    }
    return {
      sucesso: (texto) => mostrar(texto, 'sucesso'),
      erro: (texto) => mostrar(texto, 'erro'),
    }
  }, [])

  return (
    <FeedbackContext.Provider value={api}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {mensagens.map((m) => (
          <div key={m.id} className={`toast ${m.tipo}`}>{m.texto}</div>
        ))}
      </div>
    </FeedbackContext.Provider>
  )
}

export const useFeedback = () => useContext(FeedbackContext)