import * as model from '../models/hospitals.models.js';

export const getHospitals = async (req, res, next) => {
  try {
    const items = await model.getAllHospitals();
    res.json(items);
  } catch (error) {
    next(error);
  }
};

export const getHospitalById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await model.getHospitalById(id);
    if (!item) {
      return res.status(404).json({ message: 'Hospital no encontrado' });
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

export const createHospital = async (req, res, next) => {
  try {
    const item = await model.createHospital(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

export const updateHospital = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await model.updateHospital(id, req.body);
    if (!affectedRows) {
      return res.status(404).json({ message: 'Hospital no encontrado' });
    }
    const updated = await model.getHospitalById(id);
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteHospital = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedRows = await model.deleteHospital(id);
    if (!deletedRows) {
      return res.status(404).json({ message: 'Hospital no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
