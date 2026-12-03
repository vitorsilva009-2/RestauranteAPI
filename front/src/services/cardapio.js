// src/services/cardapio.js
import { apiGet } from './api'

export const obterCardapio = (options) => apiGet('/cardapio', options)