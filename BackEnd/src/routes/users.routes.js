import express from 'express';
import * as controller from '../controllers/users.controller.js';

const router = express.Router();

// Define las rutas CRUD para usuarios y las enlaza con sus controladores.
router.get('/', controller.getUsers);
router.get('/:id', controller.getUserById);
router.post('/', controller.createUser);
router.put('/:id', controller.updateUser);
router.delete('/:id', controller.deleteUser);

export const usersRoutes = router;
