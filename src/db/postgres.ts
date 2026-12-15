import pg from 'pg';

// protocolo://user:pass@servidor:puerto/recurso
// postgresql://postgres:Ad1234@localhost:5433/favoritos
export const pool = new pg.Pool(
    {
        connectionString: 'postgresql://postgres:Ad1234@localhost:5433/favoritos',
        connectionTimeoutMillis: 5000
    }
)
pool.on(
    'error', 
    (error) => console.error('Error al conectar a la base de datos', error.message)
)