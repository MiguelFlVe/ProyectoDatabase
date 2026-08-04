import { request } from '../api/api.js';

// Service layer for sickness case CRUD requests against the backend.
const endpoint = '/sicknessCases';

export const getSicknessCases = () => request(endpoint);
export const getSicknessCaseById = (id) => request(`${endpoint}/${id}`);
export const createSicknessCase = (data) => request(endpoint, { method: 'POST', body: data });
export const updateSicknessCase = (id, data) => request(`${endpoint}/${id}`, { method: 'PUT', body: data });
export const deleteSicknessCase = (id) => request(`${endpoint}/${id}`, { method: 'DELETE' });
