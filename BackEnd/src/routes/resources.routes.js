import express from 'express';
import * as controller from '../controllers/resources.controller.js';

const router = express.Router();

router.get('/', controller.getResources);
router.get('/:id', controller.getResourceById);
router.post('/', controller.createResource);
router.put('/:id', controller.updateResource);
router.delete('/:id', controller.deleteResource);

export const resourcesRoutes = router;
