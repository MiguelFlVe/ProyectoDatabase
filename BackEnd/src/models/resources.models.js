import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

// Define la tabla y el identificador principal para los recursos médicos.
const tableName = 'recursoMedicos';
const idField = 'idRecurso';

// Obtiene todos los recursos ordenados por nombre.
export const getAllResources = () => queryAll(tableName, 'nombre');
// Busca un recurso específico por su id.
export const getResourceById = (id) => queryById(tableName, idField, id);
// Inserta un recurso nuevo.
export const createResource = (data) => insertOne(tableName, data, [idField]);
// Actualiza un recurso existente.
export const updateResource = (id, data) => updateOne(tableName, idField, id, data, [idField]);
// Elimina un recurso según su id.
export const deleteResource = (id) => deleteOne(tableName, idField, id);
