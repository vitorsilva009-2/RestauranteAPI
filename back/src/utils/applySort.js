export default function aplicarOrdenacao(itens, sort) {
  if (!sort) return itens                          
  const desc = sort.startsWith('-')               
  const campo = desc ? sort.slice(1) : sort        
  return [...itens].sort((a, b) => {               
    if (a[campo] > b[campo]) return desc ? -1 : 1
    if (a[campo] < b[campo]) return desc ? 1 : -1
    return 0
  })
}