import type { ErrorRequestHandler } from 'express';

export const errorHandler: ErrorRequestHandler = (
    error: unknown,
    _req,
    res,
    next,
) => {
    if (res.headersSent) {
        next(error);
        return;
    }

    const type = typeof error === 'object' && error !== null && 'type' in error
        ? error.type
        : undefined;

    if (type === 'entity.parse.failed') {
        res.status(400).json({ error: 'El cuerpo contiene JSON inválido.' });
        return;
    }

    if (type === 'entity.too.large') {
        res.status(413).json({ error: 'El cuerpo de la petición es demasiado grande.' });
        return;
    }

    console.error('Error inesperado en la API:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
};