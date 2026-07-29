import express from 'express';
import * as controller from '../controllers/inventories.controller.js';

const router = express.Router();

router.get('/', controller.getInventories);
router.get('/:id', controller.getInventoryById);
router.post('/', controller.createInventory);
router.put('/:id', controller.updateInventory);
router.delete('/:id', controller.deleteInventory);

export const inventoryRoutes = router;
