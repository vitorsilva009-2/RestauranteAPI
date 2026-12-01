const AppError = require('./AppError');

module.exports = (valor) => {
  const n = Number(valor);
  if (!Number.isInteger(n) || n <= 0) throw new AppError(400, 'Id inválido.');
  return n;
};