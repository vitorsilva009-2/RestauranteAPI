import { useState } from 'react'
import { listarCategorias } from '../services/categorias'
import {
  listarPratos, criarPrato, atualizarPrato, alterarDisponibilidade, excluirPrato,
} from '../services/pratos'
import { mensagemDeErro } from '../services/api'
import useApi from '../hooks/useApi'
import useDebounce from '../hooks/useDebounce'
import Estado from '../components/Estado'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import PratoForm from '../components/PratoForm'
import { useFeedback } from '../components/Feedback'
import { moeda } from '../utils/formatar'

export default function Pratos() {
  const { sucesso, erro } = useFeedback()
  const [filtros, setFiltros] = useState({ categoriaId: '', busca: '' })
  const buscaAtrasada = useDebounce(filtros.busca, 300)

  // lista de pratos: refaz a busca quando o filtro ou a busca mudam
  const { dados: resposta, status, erro: falha, recarregar } = useApi(
  (opts) => listarPratos({ categoriaId: filtros.categoriaId, busca: buscaAtrasada, limit: 100 }, opts),
  [filtros.categoriaId, buscaAtrasada],
  )
  const pratos = resposta?.data

  // categorias para o filtro e para o formulário
  const { dados: categoriasDados, status: statusCategorias } = useApi(listarCategorias)
  const categorias = categoriasDados?.data ?? []

  const [formAberto, setFormAberto] = useState(false)
  const [editando, setEditando] = useState(null)
  const [excluindo, setExcluindo] = useState(null)

  const abrirNovo = () => { setEditando(null); setFormAberto(true) }
  const abrirEdicao = (p) => { setEditando(p); setFormAberto(true) }
  const fechar = () => setFormAberto(false)

  async function salvar(dados) {
    if (editando) {
      await atualizarPrato(editando.id, dados)
      sucesso('Prato atualizado com sucesso.')
    } else {
      await criarPrato(dados)
      sucesso('Prato cadastrado com sucesso.')
    }
    fechar()
    recarregar()
  }

  async function alternar(prato) {
    try {
      await alterarDisponibilidade(prato.id, !prato.disponivel)
      sucesso(`"${prato.nome}" agora está ${prato.disponivel ? 'indisponível' : 'disponível'}.`)
      recarregar()
    } catch (e) {
      erro(mensagemDeErro(e))
    }
  }

  async function confirmarExclusao() {
    try {
      await excluirPrato(excluindo.id)
      sucesso('Prato excluído com sucesso.')
      recarregar()
    } catch (e) {
      erro(mensagemDeErro(e))
    } finally {
      setExcluindo(null)
    }
  }

  return (
    <>
      <div className="cabecalho-pagina">
        <h1>Pratos</h1>
        <button className="btn primario" onClick={abrirNovo} disabled={categorias.length === 0}>
          + Novo prato
        </button>
      </div>

      {statusCategorias === 'empty' && (
        <p className="muted">Cadastre ao menos uma categoria antes de criar pratos.</p>
      )}

      <div className="filtros">
        <input
          type="search"
          aria-label="Buscar prato pelo nome"
          placeholder="Buscar pelo nome..."
          value={filtros.busca}
          onChange={(e) => setFiltros({ ...filtros, busca: e.target.value })}
        />
        <select
          aria-label="Filtrar por categoria"
          value={filtros.categoriaId}
          onChange={(e) => setFiltros({ ...filtros, categoriaId: e.target.value })}
        >
          <option value="">Todas as categorias</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>{c.nome}</option>
          ))}
        </select>
      </div>

      <Estado
        status={status}
        erro={falha}
        vazio="Nenhum prato encontrado."
        onTentarNovamente={recarregar}
      >
        <div className="tabela-wrap">
          <table>
            <thead>
              <tr>
                <th>Nome</th><th>Categoria</th><th>Preço</th><th>Disponibilidade</th>
                <th aria-label="Ações" />
              </tr>
            </thead>
            <tbody>
              {pratos?.map((p) => (
                <tr key={p.id}>
                  <td>
                    <strong>{p.nome}</strong>
                    {p.descricao && <p className="muted">{p.descricao}</p>}
                  </td>
                  <td>{p.categoria?.nome ?? '—'}</td>
                  <td>{moeda(p.preco)}</td>
                  <td>
                    <button
                      className={`chip ${p.disponivel ? 'on' : 'off'}`}
                      onClick={() => alternar(p)}
                      aria-pressed={p.disponivel}
                      title="Clique para alternar"
                    >
                      {p.disponivel ? 'Disponível' : 'Indisponível'}
                    </button>
                  </td>
                  <td>
                    <div className="acoes">
                      <button className="btn" onClick={() => abrirEdicao(p)}>Editar</button>
                      <button className="btn perigo" onClick={() => setExcluindo(p)}>Excluir</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Estado>

      {formAberto && (
        <Modal titulo={editando ? 'Editar prato' : 'Novo prato'} onFechar={fechar}>
          <PratoForm inicial={editando} categorias={categorias} onSalvar={salvar} onCancelar={fechar} />
        </Modal>
      )}

      {excluindo && (
        <ConfirmDialog
          titulo="Excluir prato"
          mensagem={`Deseja realmente excluir o prato "${excluindo.nome}"?`}
          onConfirmar={confirmarExclusao}
          onCancelar={() => setExcluindo(null)}
        />
      )}
    </>
  )
}