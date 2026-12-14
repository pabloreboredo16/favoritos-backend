import app from './app.js';

const port = 3000;

app.listen(port, () => {
    console.log(`El servidor se encendió en el puerto ${port}`);
});