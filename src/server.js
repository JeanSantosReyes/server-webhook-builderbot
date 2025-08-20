import express from 'express';
import cors from 'cors';
import { PORT } from './config/config.js';
import apiRoutes from './routes/api.routes.js';

// Crear servidor aplicacion de express
const app = express();

// Habilitar CORS para permitir solicitudes de otros dominios
app.use(cors());

// Lectura y parseo del body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Usar las rutas definidas en api.routes.js con el prefijo /api
app.use('/api', apiRoutes);

// Puerto para levantar la aplicacion
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});