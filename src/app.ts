import express from 'express';

export const app = express();

app.use(express.json());

// Endpoint http://localhost:3000/
app.get('/', (_req, res) => {
  res.status(200).send('Servidor funcionando');
});

// Endpoint http://localhost:3000/api/health
app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});