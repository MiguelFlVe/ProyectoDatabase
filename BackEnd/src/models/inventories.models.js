import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

const tableName = 'inventarioRecursos';
const idField = 'idInventario';

export const getAllInventories = () => queryAll(tableName, 'idInventario');
export const getInventoryById = (id) => queryById(tableName, idField, id);
export const createInventory = (data) => insertOne(tableName, data, [idField]);
export const updateInventory = (id, data) => updateOne(tableName, idField, id, data, [idField]);
export const deleteInventory = (id) => deleteOne(tableName, idField, id);
