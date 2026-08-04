import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { citiesRoutes } from './routes/cities.routes.js';
import { countriesRoutes } from './routes/countries.routes.js';
import { regionsRoutes } from './routes/regions.routes.js';
import { hospitalsRoutes } from './routes/hospitals.routes.js';
import { usersRoutes } from './routes/users.routes.js';
import { rolesRoutes } from './routes/roles.routes.js';
import { inventoryRoutes } from './routes/inventories.routes.js';
import { resourcesRoutes } from './routes/resources.routes.js';
import { sicknessStatesRoutes } from './routes/sicknessStates.routes.js';
import { sicknessRoutes } from './routes/sickness.routes.js';
import { sicknessCasesRoutes } from './routes/sicknessCases.routes.js';

// Carga las variables del archivo .env para usar configuración sensible.
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Ruta del frontend que se desea servir desde este backend.
const frontendPath = path.resolve(__dirname, '../../FrontEnd');

// Crea la instancia principal de Express para manejar las peticiones HTTP.
const app = express();
const PORT = process.env.PORT || 3000;

// Habilita CORS para permitir peticiones desde otros dominios.
app.use(cors());
// Permite leer datos JSON enviados en el cuerpo de las solicitudes.
app.use(express.json());

// Sirve archivos estáticos del frontend si existen en la carpeta indicada.
app.use(express.static(frontendPath));

// Ruta raíz que devuelve la página principal del frontend.
app.get('/', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Monta cada conjunto de rutas según el recurso que gestiona.
app.use('/cities', citiesRoutes);
app.use('/countries', countriesRoutes);
app.use('/regions', regionsRoutes);
app.use('/hospitals', hospitalsRoutes);
app.use('/users', usersRoutes);
app.use('/roles', rolesRoutes);
app.use('/inventory', inventoryRoutes);
app.use('/resources', resourcesRoutes);
app.use('/sicknessStates', sicknessStatesRoutes);
app.use('/sickness', sicknessRoutes);
app.use('/sicknessCases', sicknessCasesRoutes);

// Middleware global para capturar errores no manejados.
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ message: 'Error interno del servidor' });
});

// Inicia el servidor en el puerto configurado y expone la API localmente.
app.listen(PORT, '0.0.0.0', () => {
  console.log('Servidor corriendo en http://localhost:' + PORT);
});
