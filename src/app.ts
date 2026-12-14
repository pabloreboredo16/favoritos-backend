import express from 'express';

const app = express();

// endpoint --> http://localhost:3000/prueba 
app.get('/prueba', (_req, res) => {
    res.status(200).send('el servidor funciona');
});

// endpoint --> http://localhost:3000/api/health
app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});

export default app;