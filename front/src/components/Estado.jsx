export default function Estado({ status, erro, vazio = 'Nenhum registro encontrado.', onTentarNovamente, children }) {
  if (status === 'idle') return null

  if (status === 'loading') {
    return <p className="carregando" role="status">Carregando...</p>
  }

  if (status === 'error') {
    return (
      <div className="aviso-erro" role="alert">
        <p>{erro}</p>
        {onTentarNovamente && (
          <button className="btn" onClick={onTentarNovamente}>Tentar novamente</button>
        )}
      </div>
    )
  }

  if (status === 'empty') return <p className="muted">{vazio}</p>

  return children
}