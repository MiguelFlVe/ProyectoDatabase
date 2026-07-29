import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

const tableName = 'estadoBrotes';
const idField = 'idEstado';

export const getAllSicknessStates = () => queryAll(tableName, 'nombre');
export const getSicknessStateById = (id) => queryById(tableName, idField, id);
export const createSicknessState = (data) => insertOne(tableName, data, [idField]);
export const updateSicknessState = (id, data) => updateOne(tableName, idField, id, data, [idField]);
export const deleteSicknessState = (id) => deleteOne(tableName, idField, id);
