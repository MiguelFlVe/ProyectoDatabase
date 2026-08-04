import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

// Define la tabla y el identificador principal para las ciudades.
const tableName = 'ciudades';
const idField = 'idCiudad';

// Obtiene todas las ciudades ordenadas por nombre.
export const getAllCities = () => queryAll(tableName, 'nombre');
// Busca una ciudad específica por su id.
export const getCityById = (id) => queryById(tableName, idField, id);
// Inserta una nueva ciudad usando los datos recibidos.
export const createCity = (data) => insertOne(tableName, data, [idField]);
// Actualiza los datos de una ciudad existente.
export const updateCity = (id, data) => updateOne(tableName, idField, id, data, [idField]);
// Elimina una ciudad según su id.
export const deleteCity = (id) => deleteOne(tableName, idField, id);
