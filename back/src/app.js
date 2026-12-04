import express from 'express'
import cors from 'cors'
import logger from './middlewares/logger.js'
import notFound from './middlewares/notFound.js'
import errorHandler from './middlewares/errorHandler.js'
import routes from './routes/index.js'

const app = express()

app.use(logger)
app.use(cors())
app.use(express.json())
app.use('/api', routes)
app.use(notFound)
app.use(errorHandler) 
app.get('/favicon.ico', (_req, res) => res.status(204).end())
export default app