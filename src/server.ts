import { app } from './app.js';
import { pool } from './db/postgres.js';
const PORT = 3000;

// Comprobamos si la base de datos esta lista
try {
  await pool.query('SELECT 1')
  console.log('Conexión con postgres establecida correctamente');
} catch (error) {
  const msg = error instanceof Error ? error.message : 'Error desconocido';
  console.error('Error al conectar con postgres', msg); 
  await pool.end(); // Cerramos la conexión con la base de datos si algo fue mal
  process.exit(1); // Salimos del proceso 
}

app.listen(PORT, () => {
  console.log('El servidor está encendido en el puerto ' + PORT);
});