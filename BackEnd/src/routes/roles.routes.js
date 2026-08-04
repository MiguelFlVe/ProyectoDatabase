import express from 'express';
import * as controller from '../controllers/roles.controller.js';

const router = express.Router();

// Define las rutas CRUD para roles y las enlaza con sus controladores.
router.get('/', controller.getRoles);
router.get('/:id', controller.getRoleById);
router.post('/', controller.createRole);
router.put('/:id', controller.updateRole);
router.delete('/:id', controller.deleteRole);

export const rolesRoutes = router;
