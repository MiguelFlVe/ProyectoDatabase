import { request } from '../api/api.js';

// Service layer for role-related CRUD requests against the backend.
const endpoint = '/roles';

export const getRoles = () => request(endpoint);
export const getRoleById = (id) => request(`${endpoint}/${id}`);
export const createRole = (data) => request(endpoint, { method: 'POST', body: data });
export const updateRole = (id, data) => request(`${endpoint}/${id}`, { method: 'PUT', body: data });
export const deleteRole = (id) => request(`${endpoint}/${id}`, { method: 'DELETE' });
