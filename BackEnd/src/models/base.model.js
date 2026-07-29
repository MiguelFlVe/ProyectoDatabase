import { pool } from '../../db.js';

const filterData = (data) => {
  if (!data || typeof data !== 'object') return {};
  return Object.fromEntries(Object.entries(data).filter(([, value]) => value !== undefined));
};

export const queryAll = async (table, orderBy = '') => {
  const sql = orderBy
    ? 'SELECT * FROM ' + table + ' ORDER BY ' + orderBy
    : 'SELECT * FROM ' + table;
  const [rows] = await pool.query(sql);
  return rows;
};

export const queryById = async (table, idField, id) => {
  const [rows] = await pool.query('SELECT * FROM ' + table + ' WHERE ' + idField + ' = ?', [id]);
  return rows[0];
};

export const insertOne = async (table, data, excludedFields = []) => {
  const clean = filterData(data);
  excludedFields.forEach((field) => delete clean[field]);
  const [result] = await pool.query('INSERT INTO ' + table + ' SET ?', [clean]);
  return { ...clean, [excludedFields[0] || 'id']: result.insertId };
};

export const updateOne = async (table, idField, id, data, excludedFields = []) => {
  const clean = filterData(data);
  excludedFields.forEach((field) => delete clean[field]);
  if (Object.keys(clean).length === 0) return 0;
  const [result] = await pool.query('UPDATE ' + table + ' SET ? WHERE ' + idField + ' = ?', [clean, id]);
  return result.affectedRows;
};

export const deleteOne = async (table, idField, id) => {
  const [result] = await pool.query('DELETE FROM ' + table + ' WHERE ' + idField + ' = ?', [id]);
  return result.affectedRows;
};
