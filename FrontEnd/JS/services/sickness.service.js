import { request } from '../api/api.js';

// Service layer for sickness-related CRUD requests against the backend.
const endpoint = '/sickness';

export const getSickness = () => request(endpoint);
export const getSicknessById = (id) => request(`${endpoint}/${id}`);
export const createSickness = (data) => request(endpoint, { method: 'POST', body: data });
export const updateSickness = (id, data) => request(`${endpoint}/${id}`, { method: 'PUT', body: data });
export const deleteSickness = (id) => request(`${endpoint}/${id}`, { method: 'DELETE' });
