import express from 'express';
import * as controller from '../controllers/sickness.controller.js';

const router = express.Router();

router.get('/', controller.getSickness);
router.get('/:id', controller.getSicknessById);
router.post('/', controller.createSickness);
router.put('/:id', controller.updateSickness);
router.delete('/:id', controller.deleteSickness);

export const sicknessRoutes = router;
