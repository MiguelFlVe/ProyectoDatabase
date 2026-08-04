import * as model from '../models/cities.models.js';

// Controlador para gestionar las peticiones relacionadas con ciudades.
export const getCities = async (req, res, next) => {
  try {
    // Solicita todas las ciudades al modelo.
    const items = await model.getAllCities();
    // Devuelve las ciudades como respuesta JSON.
    res.json(items);
  } catch (error) {
    next(error);
  }
};

// Obtiene una ciudad específica usando el id recibido en la URL.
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

// Crea una nueva ciudad con los datos enviados en el cuerpo de la petición.
export const createCity = async (req, res, next) => {
  try {
    const item = await model.createCity(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

// Actualiza una ciudad existente y devuelve la versión nueva.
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

// Elimina una ciudad y responde con un estado vacío si fue exitosa.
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
