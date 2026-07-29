import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

const tableName = 'recursoMedicos';
const idField = 'idRecurso';

export const getAllResources = () => queryAll(tableName, 'nombre');
export const getResourceById = (id) => queryById(tableName, idField, id);
export const createResource = (data) => insertOne(tableName, data, [idField]);
export const updateResource = (id, data) => updateOne(tableName, idField, id, data, [idField]);
export const deleteResource = (id) => deleteOne(tableName, idField, id);
