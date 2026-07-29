import * as model from '../models/cities.models.js';

export const getCities = async (req, res, next) => {
  try {
    const items = await model.getAllCities();
    res.json(items);
  } catch (error) {
    next(error);
  }
};

export const getCityById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await model.getCityById(id);
    if (!item) {
      return res.status(404).json({ message: 'City no encontrado' });
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

export const createCity = async (req, res, next) => {
  try {
    const item = await model.createCity(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

export const updateCity = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await model.updateCity(id, req.body);
    if (!affectedRows) {
      return res.status(404).json({ message: 'City no encontrado' });
    }
    const updated = await model.getCityById(id);
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteCity = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedRows = await model.deleteCity(id);
    if (!deletedRows) {
      return res.status(404).json({ message: 'City no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
