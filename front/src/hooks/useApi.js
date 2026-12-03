import { useCallback, useEffect, useState } from 'react'
import { mensagemDeErro } from '../services/api'

// status: 'idle' | 'loading' | 'error' | 'empty' | 'success'
export default function useApi(buscar, deps = []) {
  const [dados, setDados] = useState(null)
  const [status, setStatus] = useState('idle')
  const [erro, setErro] = useState(null)
  const [versao, setVersao] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function carregar() {
      setStatus('loading')
      try {
        const resultado = await buscar({ signal: controller.signal })
        setDados(resultado)
        const lista = Array.isArray(resultado) ? resultado : resultado?.data
        setStatus(Array.isArray(lista) && lista.length === 0 ? 'empty' : 'success')
      } catch (err) {
        if (err.name === 'AbortError') return // componente desmontado ou filtro mudou
        setErro(mensagemDeErro(err))
        setStatus('error')
      }
    }

    carregar()
    return () => controller.abort() // cleanup
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, versao])

  // refaz a busca (usado após criar, editar ou excluir)
  const recarregar = useCallback(() => setVersao((v) => v + 1), [])

  return { dados, status, erro, recarregar }
}