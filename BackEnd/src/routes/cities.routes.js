import express from 'express';
import * as controller from '../controllers/cities.controller.js';

const router = express.Router();

// Define las rutas CRUD para ciudades y las enlaza con sus controladores.
router.get('/', controller.getCities);
router.get('/:id', controller.getCityById);
router.post('/', controller.createCity);
router.put('/:id', controller.updateCity);
router.delete('/:id', controller.deleteCity);

export const citiesRoutes = router;
