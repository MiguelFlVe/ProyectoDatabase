import express from 'express';
import * as controller from '../controllers/hospitals.controller.js';

const router = express.Router();

// Define las rutas CRUD para hospitales y las enlaza con sus controladores.
router.get('/', controller.getHospitals);
router.get('/:id', controller.getHospitalById);
router.post('/', controller.createHospital);
router.put('/:id', controller.updateHospital);
router.delete('/:id', controller.deleteHospital);

export const hospitalsRoutes = router;
