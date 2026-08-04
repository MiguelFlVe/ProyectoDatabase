import * as model from '../models/regions.models.js';

// Controlador para gestionar las peticiones relacionadas con regiones.
export const getRegions = async (req, res, next) => {
  try {
    const items = await model.getAllRegions();
    res.json(items);
  } catch (error) {
    next(error);
  }
};

// Obtiene una región por su id.
export const getRegionById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await model.getRegionById(id);
    if (!item) {
      return res.status(404).json({ message: 'Region no encontrado' });
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

// Crea una región nueva a partir del cuerpo de la solicitud.
export const createRegion = async (req, res, next) => {
  try {
    const item = await model.createRegion(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

// Actualiza una región existente y devuelve el recurso actualizado.
export const updateRegion = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await model.updateRegion(id, req.body);
    if (!affectedRows) {
      return res.status(404).json({ message: 'Region no encontrado' });
    }
    const updated = await model.getRegionById(id);
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// Elimina una región si existe.
export const deleteRegion = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedRows = await model.deleteRegion(id);
    if (!deletedRows) {
      return res.status(404).json({ message: 'Region no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
