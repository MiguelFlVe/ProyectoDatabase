import * as model from '../models/resources.models.js';

export const getResources = async (req, res, next) => {
  try {
    const items = await model.getAllResources();
    res.json(items);
  } catch (error) {
    next(error);
  }
};

export const getResourceById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await model.getResourceById(id);
    if (!item) {
      return res.status(404).json({ message: 'Resource no encontrado' });
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

export const createResource = async (req, res, next) => {
  try {
    const item = await model.createResource(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

export const updateResource = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await model.updateResource(id, req.body);
    if (!affectedRows) {
      return res.status(404).json({ message: 'Resource no encontrado' });
    }
    const updated = await model.getResourceById(id);
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteResource = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedRows = await model.deleteResource(id);
    if (!deletedRows) {
      return res.status(404).json({ message: 'Resource no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
