import * as model from '../models/roles.models.js';

// Controlador para gestionar las peticiones relacionadas con roles.
export const getRoles = async (req, res, next) => {
  try {
    const items = await model.getAllRoles();
    res.json(items);
  } catch (error) {
    next(error);
  }
};

// Obtiene un role por su id.
export const getRoleById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await model.getRoleById(id);
    if (!item) {
      return res.status(404).json({ message: 'Role no encontrado' });
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

// Crea un role nuevo a partir del cuerpo de la solicitud.
export const createRole = async (req, res, next) => {
  try {
    const item = await model.createRole(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

// Actualiza un role existente y devuelve el recurso actualizado.
export const updateRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await model.updateRole(id, req.body);
    if (!affectedRows) {
      return res.status(404).json({ message: 'Role no encontrado' });
    }
    const updated = await model.getRoleById(id);
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// Elimina un role si existe.
export const deleteRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedRows = await model.deleteRole(id);
    if (!deletedRows) {
      return res.status(404).json({ message: 'Role no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
