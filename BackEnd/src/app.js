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

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendPath = path.resolve(__dirname, '../../FrontEnd');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(frontendPath));

app.get('/', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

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

app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ message: 'Error interno del servidor' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('Servidor corriendo en http://localhost:' + PORT);
});
