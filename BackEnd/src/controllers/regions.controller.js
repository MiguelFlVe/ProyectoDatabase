import * as model from '../models/regions.models.js';

export const getRegions = async (req, res, next) => {
  try {
    const items = await model.getAllRegions();
    res.json(items);
  } catch (error) {
    next(error);
  }
};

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

export const createRegion = async (req, res, next) => {
  try {
    const item = await model.createRegion(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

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
