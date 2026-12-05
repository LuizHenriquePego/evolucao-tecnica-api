const express = require('express');
const cors = require('cors');
const prisma = require('./config/database');
const AppError = require('./errors/AppError');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middlewares globais
app.use(cors());
app.use(express.json());

// Rota de verificação (testa API + conexão com o banco)
app.get('/health', async (req, res, next) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return res.status(200).json({
      status: 'ok',
      message: 'API de Evolução Técnica rodando!',
      database: 'connected',
    });
  } catch (error) {
    return next(error);
  }
});

// Aqui vão entrar as rotas dos módulos conforme os PRs forem chegando:
// app.use('/users', userRoutes);
// app.use('/projects', projectRoutes);
// app.use('/tasks', taskRoutes);
// app.use('/skills', skillRoutes);
// app.use('/evaluations', evaluationRoutes);
// app.use('/uploads', uploadRoutes);

// Rota não encontrada (404)
app.use((req, res, next) => {
  return next(new AppError('Rota não encontrada', 404));
});

// Middleware global de tratamento de erros (sempre por último)
app.use(errorHandler);

module.exports = app;