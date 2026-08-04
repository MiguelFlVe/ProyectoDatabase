import { request } from '../api/api.js';

// Service layer for hospital-related CRUD requests against the backend.
const endpoint = '/hospitals';

export const getHospitals = () => request(endpoint);
export const getHospitalById = (id) => request(`${endpoint}/${id}`);
export const createHospital = (data) => request(endpoint, { method: 'POST', body: data });
export const updateHospital = (id, data) => request(`${endpoint}/${id}`, { method: 'PUT', body: data });
export const deleteHospital = (id) => request(`${endpoint}/${id}`, { method: 'DELETE' });
