import { useState } from 'react'
import Campo from './Campo'
import { useFeedback } from './Feedback'
import { errosPorCampo, mensagemDeErro } from '../services/api'

export default function PratoForm({ inicial, categorias, onSalvar, onCancelar }) {
  const { erro } = useFeedback()
  const [nome, setNome] = useState(inicial?.nome ?? '')
  const [descricao, setDescricao] = useState(inicial?.descricao ?? '')
  const [preco, setPreco] = useState(inicial?.preco ?? '')
  const [categoriaId, setCategoriaId] = useState(inicial?.categoriaId ?? '')
  const [disponivel, setDisponivel] = useState(inicial?.disponivel ?? true)
  const [erros, setErros] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | error

  function validar() {
    const e = {}
    const n = nome.trim()
    if (!n) e.nome = 'O nome é obrigatório.'
    else if (n.length < 2) e.nome = 'O nome deve ter ao menos 2 caracteres.'
    else if (n.length > 80) e.nome = 'O nome deve ter no máximo 80 caracteres.'
    if (descricao.trim().length > 300) e.descricao = 'A descrição deve ter no máximo 300 caracteres.'
    if (preco === '' || Number.isNaN(Number(preco))) e.preco = 'O preço é obrigatório.'
    else if (Number(preco) <= 0) e.preco = 'O preço deve ser maior que zero.'
    if (!categoriaId) e.categoriaId = 'A categoria é obrigatória.'
    return e
  }

  async function enviar(ev) {
    ev.preventDefault()
    const novos = validar()
    setErros(novos)
    if (Object.keys(novos).length) return

    setStatus('loading')
    try {
      await onSalvar({
        nome: nome.trim(),
        descricao: descricao.trim(),
        preco: Number(preco),
        categoriaId,              // string do ObjectId, sem conversão
        disponivel,
      })
    } catch (err) {
      setErros(errosPorCampo(err))
      erro(mensagemDeErro(err))
      setStatus('error')
    }
  }

  return (
    <form onSubmit={enviar} noValidate>
      <Campo id="prato-nome" rotulo="Nome *" erro={erros.nome}>
        <input id="prato-nome" value={nome} onChange={(e) => setNome(e.target.value)} />
      </Campo>
      <Campo id="prato-desc" rotulo="Descrição" erro={erros.descricao}>
        <textarea id="prato-desc" rows="3" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
      </Campo>
      <Campo id="prato-preco" rotulo="Preço (R$) *" erro={erros.preco}>
        <input
          id="prato-preco"
          type="number"
          step="0.01"
          min="0"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
        />
      </Campo>
      <Campo id="prato-cat" rotulo="Categoria *" erro={erros.categoriaId}>
        <select id="prato-cat" value={categoriaId} onChange={(e) => setCategoriaId(e.target.value)}>
          <option value="">Selecione...</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>{c.nome}</option>
          ))}
        </select>
      </Campo>
      <Campo id="prato-disp" rotulo="Disponível" className="check" erro={erros.disponivel}>
        <input
          id="prato-disp"
          type="checkbox"
          checked={disponivel}
          onChange={(e) => setDisponivel(e.target.checked)}
        />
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