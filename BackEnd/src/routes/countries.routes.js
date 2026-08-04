import express from 'express';
import * as controller from '../controllers/countries.controller.js';

const router = express.Router();

// Define las rutas CRUD para países y las enlaza con sus controladores.
router.get('/', controller.getCountries);
router.get('/:id', controller.getCountryById);
router.post('/', controller.createCountry);
router.put('/:id', controller.updateCountry);
router.delete('/:id', controller.deleteCountry);

export const countriesRoutes = router;
