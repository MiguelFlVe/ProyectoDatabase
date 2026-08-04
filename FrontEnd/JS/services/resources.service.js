import { request } from '../api/api.js';

// Service layer for resource-related CRUD requests against the backend.
const endpoint = '/resources';

export const getResources = () => request(endpoint);
export const getResourceById = (id) => request(`${endpoint}/${id}`);
export const createResource = (data) => request(endpoint, { method: 'POST', body: data });
export const updateResource = (id, data) => request(`${endpoint}/${id}`, { method: 'PUT', body: data });
export const deleteResource = (id) => request(`${endpoint}/${id}`, { method: 'DELETE' });
