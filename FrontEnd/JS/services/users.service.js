import { request } from '../api/api.js';

// Service layer for user-related CRUD requests against the backend.
const endpoint = '/users';

export const getUsers = () => request(endpoint);
export const getUserById = (id) => request(`${endpoint}/${id}`);
export const createUser = (data) => request(endpoint, { method: 'POST', body: data });
export const updateUser = (id, data) => request(`${endpoint}/${id}`, { method: 'PUT', body: data });
export const deleteUser = (id) => request(`${endpoint}/${id}`, { method: 'DELETE' });
