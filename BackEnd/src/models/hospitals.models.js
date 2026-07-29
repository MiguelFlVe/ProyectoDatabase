import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

const tableName = 'hospitales';
const idField = 'idHospital';

export const getAllHospitals = () => queryAll(tableName, 'nombre');
export const getHospitalById = (id) => queryById(tableName, idField, id);
export const createHospital = (data) => insertOne(tableName, data, [idField]);
export const updateHospital = (id, data) => updateOne(tableName, idField, id, data, [idField]);
export const deleteHospital = (id) => deleteOne(tableName, idField, id);
