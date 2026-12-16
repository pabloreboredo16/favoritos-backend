import express from 'express';
import { authRouter } from './auth/auth.routes.js';
export const app = express();

app.use(express.json({limit: '16kb'}));

app.use('/api/auth', authRouter);

// Endpoint http://localhost:3000/prueba
app.get('/prueba', (_req, res) => {
  res.status(200).send('Servidor funcionando !!!');
});

// Endpoint http://localhost:3000/api/health
app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});