import * as model from '../models/users.models.js';

// Controlador para gestionar las peticiones relacionadas con usuarios.
export const getUsers = async (req, res, next) => {
  try {
    const items = await model.getAllUsers();
    res.json(items);
  } catch (error) {
    next(error);
  }
};

// Obtiene un usuario por su id.
export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await model.getUserById(id);
    if (!item) {
      return res.status(404).json({ message: 'User no encontrado' });
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

// Crea un usuario nuevo a partir del cuerpo de la solicitud.
export const createUser = async (req, res, next) => {
  try {
    const item = await model.createUser(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

// Actualiza un usuario existente y devuelve el recurso actualizado.
export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await model.updateUser(id, req.body);
    if (!affectedRows) {
      return res.status(404).json({ message: 'User no encontrado' });
    }
    const updated = await model.getUserById(id);
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// Elimina un usuario si existe.
export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedRows = await model.deleteUser(id);
    if (!deletedRows) {
      return res.status(404).json({ message: 'User no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
