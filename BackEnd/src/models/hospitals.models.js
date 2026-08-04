import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

// Define la tabla y el identificador principal para los hospitales.
const tableName = 'hospitales';
const idField = 'idHospital';

// Obtiene todos los hospitales ordenados por nombre.
export const getAllHospitals = () => queryAll(tableName, 'nombre');
// Busca un hospital específico por su id.
export const getHospitalById = (id) => queryById(tableName, idField, id);
// Inserta un hospital nuevo.
export const createHospital = (data) => insertOne(tableName, data, [idField]);
// Actualiza un hospital existente.
export const updateHospital = (id, data) => updateOne(tableName, idField, id, data, [idField]);
// Elimina un hospital según su id.
export const deleteHospital = (id) => deleteOne(tableName, idField, id);
