require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const path = require('path');

const animaisRoutes = require('./routes/animais');
const adotantesRoutes = require('./routes/adotantes');
const adocoesRoutes = require('./routes/adocoes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
}));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Rotas
app.use('/api/animais', animaisRoutes);
app.use('/api/adotantes', adotantesRoutes);
app.use('/api/adocoes', adocoesRoutes);

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Middleware de erro
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => console.log(`🚀 Servidor a correr na porta ${PORT}`));

// Fecha prisma corretamente ao sair
process.on('SIGINT', async () => {
  console.log('A encerrar servidor...');
  await require('./prisma/client').$disconnect();
  server.close(() => process.exit(0));
});
