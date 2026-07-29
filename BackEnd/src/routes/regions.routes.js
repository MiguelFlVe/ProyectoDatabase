import express from 'express';
import * as controller from '../controllers/regions.controller.js';

const router = express.Router();

router.get('/', controller.getRegions);
router.get('/:id', controller.getRegionById);
router.post('/', controller.createRegion);
router.put('/:id', controller.updateRegion);
router.delete('/:id', controller.deleteRegion);

export const regionsRoutes = router;
