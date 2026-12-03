import { useState } from 'react'
import {
  listarCategorias, criarCategoria, atualizarCategoria, excluirCategoria,
} from '../services/categorias'
import { mensagemDeErro } from '../services/api'
import useApi from '../hooks/useApi'
import Estado from '../components/Estado'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import CategoriaForm from '../components/CategoriaForm'
import { useFeedback } from '../components/Feedback'

export default function Categorias() {
  const { sucesso, erro } = useFeedback()
  const { dados: resposta, status, erro: falha, recarregar } = useApi(listarCategorias)
  const categorias = resposta?.data

  const [formAberto, setFormAberto] = useState(false)
  const [editando, setEditando] = useState(null)
  const [excluindo, setExcluindo] = useState(null)

  const abrirNovo = () => { setEditando(null); setFormAberto(true) }
  const abrirEdicao = (c) => { setEditando(c); setFormAberto(true) }
  const fechar = () => setFormAberto(false)

  async function salvar(dados) {
    if (editando) {
      await atualizarCategoria(editando.id, dados)
      sucesso('Categoria atualizada com sucesso.')
    } else {
      await criarCategoria(dados)
      sucesso('Categoria cadastrada com sucesso.')
    }
    fechar()
    recarregar()
  }

  async function confirmarExclusao() {
    try {
      await excluirCategoria(excluindo.id)
      sucesso('Categoria excluída com sucesso.')
      recarregar()
    } catch (e) {
      erro(mensagemDeErro(e)) // ex.: 409 quando há pratos vinculados
    } finally {
      setExcluindo(null)
    }
  }

  return (
    <>
      <div className="cabecalho-pagina">
        <h1>Categorias</h1>
        <button className="btn primario" onClick={abrirNovo}>+ Nova categoria</button>
      </div>

      <Estado
        status={status}
        erro={falha}
        vazio="Nenhuma categoria cadastrada."
        onTentarNovamente={recarregar}
      >
        <div className="tabela-wrap">
          <table>
            <thead>
              <tr><th>Nome</th><th>Descrição</th><th aria-label="Ações" /></tr>
            </thead>
            <tbody>
              {categorias?.map((c) => (
                <tr key={c.id}>
                  <td>{c.nome}</td>
                  <td>{c.descricao || '—'}</td>
                  <td>
                    <div className="acoes">
                      <button className="btn" onClick={() => abrirEdicao(c)}>Editar</button>
                      <button className="btn perigo" onClick={() => setExcluindo(c)}>Excluir</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Estado>

      {formAberto && (
        <Modal titulo={editando ? 'Editar categoria' : 'Nova categoria'} onFechar={fechar}>
          <CategoriaForm inicial={editando} onSalvar={salvar} onCancelar={fechar} />
        </Modal>
      )}

      {excluindo && (
        <ConfirmDialog
          titulo="Excluir categoria"
          mensagem={`Deseja realmente excluir a categoria "${excluindo.nome}"?`}
          onConfirmar={confirmarExclusao}
          onCancelar={() => setExcluindo(null)}
        />
      )}
    </>
  )
}