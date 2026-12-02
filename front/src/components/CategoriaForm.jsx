import { useState } from 'react'
import Campo from './Campo'
import { useFeedback } from './Feedback'
import { errosPorCampo, mensagemDeErro } from '../services/api'

export default function CategoriaForm({ inicial, onSalvar, onCancelar }) {
  const { erro } = useFeedback()
  const [nome, setNome] = useState(inicial?.nome ?? '')
  const [descricao, setDescricao] = useState(inicial?.descricao ?? '')
  const [erros, setErros] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | error

  function validar() {
    const e = {}
    const n = nome.trim()
    if (!n) e.nome = 'O nome é obrigatório.'
    else if (n.length < 2) e.nome = 'O nome deve ter ao menos 2 caracteres.'
    else if (n.length > 50) e.nome = 'O nome deve ter no máximo 50 caracteres.'
    if (descricao.trim().length > 200) e.descricao = 'A descrição deve ter no máximo 200 caracteres.'
    return e
  }

  async function enviar(ev) {
    ev.preventDefault()
    const novos = validar()
    setErros(novos)
    if (Object.keys(novos).length) return

    setStatus('loading')
    try {
      await onSalvar({ nome: nome.trim(), descricao: descricao.trim() })
    } catch (err) {
      setErros(errosPorCampo(err))
      erro(mensagemDeErro(err))
      setStatus('error')
    }
  }

  return (
    <form onSubmit={enviar} noValidate>
      <Campo id="cat-nome" rotulo="Nome *" erro={erros.nome}>
        <input id="cat-nome" value={nome} onChange={(e) => setNome(e.target.value)} />
      </Campo>
      <Campo id="cat-desc" rotulo="Descrição" erro={erros.descricao}>
        <textarea id="cat-desc" rows="3" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
      </Campo>
      <div className="acoes">
        <button type="button" className="btn" onClick={onCancelar}>Cancelar</button>
        <button type="submit" className="btn primario" disabled={status === 'loading'}>
          {status === 'loading' ? 'Salvando...' : 'Salvar'}
        </button>
      </div>
    </form>
  )
}