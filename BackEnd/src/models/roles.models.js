import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

const tableName = 'roles';
const idField = 'idRol';

export const getAllRoles = () => queryAll(tableName, 'nombre');
export const getRoleById = (id) => queryById(tableName, idField, id);
export const createRole = (data) => insertOne(tableName, data, [idField]);
export const updateRole = (id, data) => updateOne(tableName, idField, id, data, [idField]);
export const deleteRole = (id) => deleteOne(tableName, idField, id);
