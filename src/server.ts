import { app } from './app';

const PORT = 3000;

app.listen(PORT, () => {
  console.log('El servidor está encendido en el puerto ' + PORT);
});