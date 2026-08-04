import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

// Define la tabla y el identificador principal para los países.
const tableName = 'paises';
const idField = 'idPais';

// Obtiene todos los países ordenados por nombre.
export const getAllCountries = () => queryAll(tableName, 'nombre');
// Busca un país específico por su id.
export const getCountryById = (id) => queryById(tableName, idField, id);
// Inserta un país nuevo.
export const createCountry = (data) => insertOne(tableName, data, [idField]);
// Actualiza los datos de un país existente.
export const updateCountry = (id, data) => updateOne(tableName, idField, id, data, [idField]);
// Elimina un país según su id.
export const deleteCountry = (id) => deleteOne(tableName, idField, id);
