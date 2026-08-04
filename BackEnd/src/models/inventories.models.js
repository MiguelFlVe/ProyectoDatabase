import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

// Define la tabla y el identificador principal para los inventarios.
const tableName = 'inventarioRecursos';
const idField = 'idInventario';

// Obtiene todos los inventarios ordenados por su identificador.
export const getAllInventories = () => queryAll(tableName, 'idInventario');
// Busca un inventario específico por su id.
export const getInventoryById = (id) => queryById(tableName, idField, id);
// Inserta un inventario nuevo.
export const createInventory = (data) => insertOne(tableName, data, [idField]);
// Actualiza un inventario existente.
export const updateInventory = (id, data) => updateOne(tableName, idField, id, data, [idField]);
// Elimina un inventario según su id.
export const deleteInventory = (id) => deleteOne(tableName, idField, id);
