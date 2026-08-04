import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

// Define la tabla y el identificador principal para los casos reportados.
const tableName = 'casosReportados';
const idField = 'idCaso';

// Obtiene todos los casos reportados ordenados por fecha.
export const getAllSicknessCases = () => queryAll(tableName, 'fechaReporte');
// Busca un caso específico por su id.
export const getSicknessCaseById = (id) => queryById(tableName, idField, id);
// Inserta un caso nuevo.
export const createSicknessCase = (data) => insertOne(tableName, data, [idField]);
// Actualiza un caso existente.
export const updateSicknessCase = (id, data) => updateOne(tableName, idField, id, data, [idField]);
// Elimina un caso según su id.
export const deleteSicknessCase = (id) => deleteOne(tableName, idField, id);
