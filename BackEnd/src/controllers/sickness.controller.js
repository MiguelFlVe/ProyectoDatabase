import * as model from '../models/sickness.models.js';

// Controlador para gestionar las peticiones relacionadas con enfermedades.
export const getSickness = async (req, res, next) => {
  try {
    const items = await model.getAllSickness();
    res.json(items);
  } catch (error) {
    next(error);
  }
};

// Obtiene una enfermedad por su id.
export const getSicknessById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await model.getSicknessById(id);
    if (!item) {
      return res.status(404).json({ message: 'Sickness no encontrado' });
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

// Crea una enfermedad nueva a partir del cuerpo de la solicitud.
export const createSickness = async (req, res, next) => {
  try {
    const item = await model.createSickness(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

// Actualiza una enfermedad existente y devuelve el recurso actualizado.
export const updateSickness = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await model.updateSickness(id, req.body);
    if (!affectedRows) {
      return res.status(404).json({ message: 'Sickness no encontrado' });
    }
    const updated = await model.getSicknessById(id);
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// Elimina una enfermedad si existe.
export const deleteSickness = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedRows = await model.deleteSickness(id);
    if (!deletedRows) {
      return res.status(404).json({ message: 'Sickness no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
