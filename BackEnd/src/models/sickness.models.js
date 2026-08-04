import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

// Define la tabla y el identificador principal para los brotes o enfermedades.
const tableName = 'brotes';
const idField = 'idBrote';

// Obtiene todos los brotes ordenados por nombre.
export const getAllSickness = () => queryAll(tableName, 'nombre');
// Busca un brote específico por su id.
export const getSicknessById = (id) => queryById(tableName, idField, id);
// Inserta un brote nuevo.
export const createSickness = (data) => insertOne(tableName, data, [idField]);
// Actualiza un brote existente.
export const updateSickness = (id, data) => updateOne(tableName, idField, id, data, [idField]);
// Elimina un brote según su id.
export const deleteSickness = (id) => deleteOne(tableName, idField, id);
