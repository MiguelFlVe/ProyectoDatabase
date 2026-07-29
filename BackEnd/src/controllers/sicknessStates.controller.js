import * as model from '../models/sicknessStates.models.js';

export const getSicknessStates = async (req, res, next) => {
  try {
    const items = await model.getAllSicknessStates();
    res.json(items);
  } catch (error) {
    next(error);
  }
};

export const getSicknessStateById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await model.getSicknessStateById(id);
    if (!item) {
      return res.status(404).json({ message: 'SicknessState no encontrado' });
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

export const createSicknessState = async (req, res, next) => {
  try {
    const item = await model.createSicknessState(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

export const updateSicknessState = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await model.updateSicknessState(id, req.body);
    if (!affectedRows) {
      return res.status(404).json({ message: 'SicknessState no encontrado' });
    }
    const updated = await model.getSicknessStateById(id);
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteSicknessState = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedRows = await model.deleteSicknessState(id);
    if (!deletedRows) {
      return res.status(404).json({ message: 'SicknessState no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
