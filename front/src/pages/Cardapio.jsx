import { obterCardapio } from '../services/cardapio'
import useApi from '../hooks/useApi'
import Estado from '../components/Estado'
import { moeda } from '../utils/formatar'

export default function Cardapio() {
  const { dados: cardapio, status, erro, recarregar } = useApi(obterCardapio)

  return (
    <>
      <div className="cabecalho-pagina"><h1>Cardápio</h1></div>

      <Estado
        status={status}
        erro={erro}
        vazio="Nenhum prato disponível no momento."
        onTentarNovamente={recarregar}
      >
        {cardapio?.map((c) => (
          <section key={c.id} className="cardapio-categoria">
            <h2>{c.nome}</h2>
            {c.descricao && <p className="muted">{c.descricao}</p>}
            <ul className="itens">
              {c.pratos.map((p) => (
                <li key={p.id}>
                  <div>
                    <strong>{p.nome}</strong>
                    {p.descricao && <p className="muted">{p.descricao}</p>}
                  </div>
                  <span className="preco">{moeda(p.preco)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Estado>
    </>
  )
}