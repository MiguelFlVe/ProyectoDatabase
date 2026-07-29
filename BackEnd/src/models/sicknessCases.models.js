import { queryAll, queryById, insertOne, updateOne, deleteOne } from './base.model.js';

const tableName = 'casosReportados';
const idField = 'idCaso';

export const getAllSicknessCases = () => queryAll(tableName, 'fechaReporte');
export const getSicknessCaseById = (id) => queryById(tableName, idField, id);
export const createSicknessCase = (data) => insertOne(tableName, data, [idField]);
export const updateSicknessCase = (id, data) => updateOne(tableName, idField, id, data, [idField]);
export const deleteSicknessCase = (id) => deleteOne(tableName, idField, id);
