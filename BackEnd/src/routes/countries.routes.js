import express from 'express';
import * as controller from '../controllers/countries.controller.js';

const router = express.Router();

router.get('/', controller.getCountries);
router.get('/:id', controller.getCountryById);
router.post('/', controller.createCountry);
router.put('/:id', controller.updateCountry);
router.delete('/:id', controller.deleteCountry);

export const countriesRoutes = router;
