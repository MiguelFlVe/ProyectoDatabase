import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

const tableName = 'regiones';
const idField = 'idRegion';

export const getAllRegions = () => queryAll(tableName, 'nombre');
export const getRegionById = (id) => queryById(tableName, idField, id);
export const createRegion = (data) => insertOne(tableName, data, [idField]);
export const updateRegion = (id, data) => updateOne(tableName, idField, id, data, [idField]);
export const deleteRegion = (id) => deleteOne(tableName, idField, id);
