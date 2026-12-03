import { useEffect, useState } from 'react'

export default function useDebounce(valor, atraso = 300) {
  const [atrasado, setAtrasado] = useState(valor)

  useEffect(() => {
    const t = setTimeout(() => setAtrasado(valor), atraso)
    return () => clearTimeout(t)
  }, [valor, atraso])

  return atrasado
}