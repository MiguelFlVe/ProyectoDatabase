import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

// Define la tabla y el identificador principal para las regiones.
const tableName = 'regiones';
const idField = 'idRegion';

// Obtiene todas las regiones ordenadas por nombre.
export const getAllRegions = () => queryAll(tableName, 'nombre');
// Busca una región específica por su id.
export const getRegionById = (id) => queryById(tableName, idField, id);
// Inserta una región nueva.
export const createRegion = (data) => insertOne(tableName, data, [idField]);
// Actualiza una región existente.
export const updateRegion = (id, data) => updateOne(tableName, idField, id, data, [idField]);
// Elimina una región según su id.
export const deleteRegion = (id) => deleteOne(tableName, idField, id);
