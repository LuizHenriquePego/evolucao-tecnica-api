const { ZodError } = require('zod');
const AppError = require('../errors/AppError');

function errorHandler(err, req, res, next) {
  // 1. Erros controlados lançados com AppError (ex: 404, 401, 403, 400)
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: err.message,
      ...(err.details && { details: err.details }),
    });
  }

  // 2. Erros de validação do Zod
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: 'Erro de validação nos dados enviados',
      details: err.issues.map((issue) => ({
        campo: issue.path.join('.'),
        mensagem: issue.message,
      })),
    });
  }

  // 3. Erros comuns do Prisma (registro duplicado ou não encontrado)
  if (err.code === 'P2002') {
    return res.status(409).json({
      error: 'Já existe um registro com esses dados únicos.',
    });
  }

  if (err.code === 'P2025') {
    return res.status(404).json({
      error: 'Registro não encontrado.',
    });
  }

  // 4. Erros inesperados
  console.error(err);
  return res.status(500).json({
    error: 'Erro interno do servidor',
  });
}

module.exports = errorHandler;