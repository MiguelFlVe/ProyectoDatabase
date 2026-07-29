import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

const tableName = 'brotes';
const idField = 'idBrote';

export const getAllSickness = () => queryAll(tableName, 'nombre');
export const getSicknessById = (id) => queryById(tableName, idField, id);
export const createSickness = (data) => insertOne(tableName, data, [idField]);
export const updateSickness = (id, data) => updateOne(tableName, idField, id, data, [idField]);
export const deleteSickness = (id) => deleteOne(tableName, idField, id);
