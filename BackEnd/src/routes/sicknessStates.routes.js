import express from 'express';
import * as controller from '../controllers/sicknessStates.controller.js';

const router = express.Router();

router.get('/', controller.getSicknessStates);
router.get('/:id', controller.getSicknessStateById);
router.post('/', controller.createSicknessState);
router.put('/:id', controller.updateSicknessState);
router.delete('/:id', controller.deleteSicknessState);

export const sicknessStatesRoutes = router;
