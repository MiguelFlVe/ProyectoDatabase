import express from 'express';
import * as controller from '../controllers/sicknessCases.controller.js';

const router = express.Router();

router.get('/', controller.getSicknessCases);
router.get('/:id', controller.getSicknessCaseById);
router.post('/', controller.createSicknessCase);
router.put('/:id', controller.updateSicknessCase);
router.delete('/:id', controller.deleteSicknessCase);

export const sicknessCasesRoutes = router;
