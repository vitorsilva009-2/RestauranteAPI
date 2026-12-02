import Modal from './Modal'

export default function ConfirmDialog({ titulo, mensagem, onConfirmar, onCancelar }) {
  return (
    <Modal titulo={titulo} onFechar={onCancelar}>
      <p>{mensagem}</p>
      <div className="acoes">
        <button className="btn" onClick={onCancelar}>Cancelar</button>
        <button className="btn perigo" onClick={onConfirmar}>Excluir</button>
      </div>
    </Modal>
  )
}