import * as model from '../models/sickness.models.js';

export const getSickness = async (req, res, next) => {
  try {
    const items = await model.getAllSickness();
    res.json(items);
  } catch (error) {
    next(error);
  }
};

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

export const createSickness = async (req, res, next) => {
  try {
    const item = await model.createSickness(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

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
