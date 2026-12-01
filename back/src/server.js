// server.js — servidor HTTP mínimo em Express
import express from 'express'   // importa a framework

const app = express()           // cria a aplicação
const PORT = 3000               // porta onde vamos escutar

// Rota GET na raiz "/" responde com texto
app.get('/', (req, res) => {
  res.send('Hello, world!')     // envia resposta com status 200
})
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})