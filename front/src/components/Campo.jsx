export default function Campo({ id, rotulo, erro, className = '', children }) {
  return (
    <div className={`campo ${className}`}>
      <label htmlFor={id}>{rotulo}</label>
      {children}
      {erro && <p className="erro-campo" role="alert">{erro}</p>}
    </div>
  )
}