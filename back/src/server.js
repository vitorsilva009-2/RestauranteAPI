import fs from 'node:fs'
import path from 'node:path'
import dotenv from 'dotenv'

const envPath = path.resolve(import.meta.dirname, '../.env')

console.log('Pasta atual (cwd):', process.cwd())
console.log('Procurando em:', envPath)
console.log('Arquivo existe?', fs.existsSync(envPath))
console.log('Arquivos em back:', fs.readdirSync(path.resolve(import.meta.dirname, '..')))

dotenv.config({ path: envPath })
console.log('Variáveis com MONGO:', Object.keys(process.env).filter((k) => k.includes('MONGO')))

const { default: app } = await import('./app.js')
const { connectDB } = await import('./db.js')

const PORT = process.env.PORT ?? 3001

await connectDB()

app.listen(PORT, () => console.log(`Servidor em http://localhost:${PORT}/api`))