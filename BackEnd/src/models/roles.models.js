import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

// Define la tabla y el identificador principal para los roles.
const tableName = 'roles';
const idField = 'idRol';

// Obtiene todos los roles ordenados por nombre.
export const getAllRoles = () => queryAll(tableName, 'nombre');
// Busca un role específico por su id.
export const getRoleById = (id) => queryById(tableName, idField, id);
// Inserta un role nuevo.
export const createRole = (data) => insertOne(tableName, data, [idField]);
// Actualiza un role existente.
export const updateRole = (id, data) => updateOne(tableName, idField, id, data, [idField]);
// Elimina un role según su id.
export const deleteRole = (id) => deleteOne(tableName, idField, id);
