import { request } from '../api/api.js';

// Service layer for inventory-related CRUD requests against the backend.
const endpoint = '/inventory';

export const getInventories = () => request(endpoint);
export const getInventoryById = (id) => request(`${endpoint}/${id}`);
export const createInventory = (data) => request(endpoint, { method: 'POST', body: data });
export const updateInventory = (id, data) => request(`${endpoint}/${id}`, { method: 'PUT', body: data });
export const deleteInventory = (id) => request(`${endpoint}/${id}`, { method: 'DELETE' });
