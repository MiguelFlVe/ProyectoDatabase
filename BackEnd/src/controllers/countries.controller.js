import * as model from '../models/countries.models.js';

// Controlador para gestionar las peticiones relacionadas con países.
export const getCountries = async (req, res, next) => {
  try {
    const items = await model.getAllCountries();
    res.json(items);
  } catch (error) {
    next(error);
  }
};

// Obtiene un país por su id.
export const getCountryById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await model.getCountryById(id);
    if (!item) {
      return res.status(404).json({ message: 'Country no encontrado' });
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

// Crea un país nuevo a partir del cuerpo de la solicitud.
export const createCountry = async (req, res, next) => {
  try {
    const item = await model.createCountry(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

// Actualiza un país existente y devuelve el recurso actualizado.
export const updateCountry = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await model.updateCountry(id, req.body);
    if (!affectedRows) {
      return res.status(404).json({ message: 'Country no encontrado' });
    }
    const updated = await model.getCountryById(id);
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// Elimina un país si existe.
export const deleteCountry = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedRows = await model.deleteCountry(id);
    if (!deletedRows) {
      return res.status(404).json({ message: 'Country no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
