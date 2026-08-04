import { request } from '../api/api.js';

// Service layer for sickness state CRUD requests against the backend.
const endpoint = '/sicknessStates';

export const getSicknessStates = () => request(endpoint);
export const getSicknessStateById = (id) => request(`${endpoint}/${id}`);
export const createSicknessState = (data) => request(endpoint, { method: 'POST', body: data });
export const updateSicknessState = (id, data) => request(`${endpoint}/${id}`, { method: 'PUT', body: data });
export const deleteSicknessState = (id) => request(`${endpoint}/${id}`, { method: 'DELETE' });
