import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

// Define la tabla y el identificador principal para los estados de brote.
const tableName = 'estadoBrotes';
const idField = 'idEstado';

// Obtiene todos los estados ordenados por nombre.
export const getAllSicknessStates = () => queryAll(tableName, 'nombre');
// Busca un estado específico por su id.
export const getSicknessStateById = (id) => queryById(tableName, idField, id);
// Inserta un estado nuevo.
export const createSicknessState = (data) => insertOne(tableName, data, [idField]);
// Actualiza un estado existente.
export const updateSicknessState = (id, data) => updateOne(tableName, idField, id, data, [idField]);
// Elimina un estado según su id.
export const deleteSicknessState = (id) => deleteOne(tableName, idField, id);
