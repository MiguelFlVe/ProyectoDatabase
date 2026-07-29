import express from 'express';
import * as controller from '../controllers/hospitals.controller.js';

const router = express.Router();

router.get('/', controller.getHospitals);
router.get('/:id', controller.getHospitalById);
router.post('/', controller.createHospital);
router.put('/:id', controller.updateHospital);
router.delete('/:id', controller.deleteHospital);

export const hospitalsRoutes = router;
