import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

// Define la tabla y el identificador principal para los usuarios.
const tableName = 'usuarios';
const idField = 'idUsuario';

// Obtiene todos los usuarios ordenados por su id.
export const getAllUsers = () => queryAll(tableName, 'idUsuario');
// Busca un usuario específico por su id.
export const getUserById = (id) => queryById(tableName, idField, id);
// Inserta un usuario nuevo.
export const createUser = (data) => insertOne(tableName, data, [idField]);
// Actualiza un usuario existente.
export const updateUser = (id, data) => updateOne(tableName, idField, id, data, [idField]);
// Elimina un usuario según su id.
export const deleteUser = (id) => deleteOne(tableName, idField, id);
