import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

const tableName = 'paises';
const idField = 'idPais';

export const getAllCountries = () => queryAll(tableName, 'nombre');
export const getCountryById = (id) => queryById(tableName, idField, id);
export const createCountry = (data) => insertOne(tableName, data, [idField]);
export const updateCountry = (id, data) => updateOne(tableName, idField, id, data, [idField]);
export const deleteCountry = (id) => deleteOne(tableName, idField, id);
