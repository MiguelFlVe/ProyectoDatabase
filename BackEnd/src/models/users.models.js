import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

const tableName = 'usuarios';
const idField = 'idUsuario';

export const getAllUsers = () => queryAll(tableName, 'nombre');
export const getUserById = (id) => queryById(tableName, idField, id);
export const createUser = (data) => insertOne(tableName, data, [idField]);
export const updateUser = (id, data) => updateOne(tableName, idField, id, data, [idField]);
export const deleteUser = (id) => deleteOne(tableName, idField, id);
