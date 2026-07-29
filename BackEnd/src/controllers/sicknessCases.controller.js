import * as model from '../models/sicknessCases.models.js';

export const getSicknessCases = async (req, res, next) => {
  try {
    const items = await model.getAllSicknessCases();
    res.json(items);
  } catch (error) {
    next(error);
  }
};

export const getSicknessCaseById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await model.getSicknessCaseById(id);
    if (!item) {
      return res.status(404).json({ message: 'SicknessCase no encontrado' });
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

export const createSicknessCase = async (req, res, next) => {
  try {
    const item = await model.createSicknessCase(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

export const updateSicknessCase = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await model.updateSicknessCase(id, req.body);
    if (!affectedRows) {
      return res.status(404).json({ message: 'SicknessCase no encontrado' });
    }
    const updated = await model.getSicknessCaseById(id);
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteSicknessCase = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedRows = await model.deleteSicknessCase(id);
    if (!deletedRows) {
      return res.status(404).json({ message: 'SicknessCase no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
