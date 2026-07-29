import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

const tableName = 'ciudades';
const idField = 'idCiudad';

export const getAllCities = () => queryAll(tableName, 'nombre');
export const getCityById = (id) => queryById(tableName, idField, id);
export const createCity = (data) => insertOne(tableName, data, [idField]);
export const updateCity = (id, data) => updateOne(tableName, idField, id, data, [idField]);
export const deleteCity = (id) => deleteOne(tableName, idField, id);
