import * as model from '../models/users.models.js';

export const getUsers = async (req, res, next) => {
  try {
    const items = await model.getAllUsers();
    res.json(items);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await model.getUserById(id);
    if (!item) {
      return res.status(404).json({ message: 'User no encontrado' });
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const item = await model.createUser(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await model.updateUser(id, req.body);
    if (!affectedRows) {
      return res.status(404).json({ message: 'User no encontrado' });
    }
    const updated = await model.getUserById(id);
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedRows = await model.deleteUser(id);
    if (!deletedRows) {
      return res.status(404).json({ message: 'User no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
