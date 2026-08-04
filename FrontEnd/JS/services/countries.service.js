import { request } from '../api/api.js';

// Service layer for country-related CRUD requests against the backend.
const endpoint = '/countries';

export const getCountries = () => request(endpoint);
export const getCountryById = (id) => request(`${endpoint}/${id}`);
export const createCountry = (data) => request(endpoint, { method: 'POST', body: data });
export const updateCountry = (id, data) => request(`${endpoint}/${id}`, { method: 'PUT', body: data });
export const deleteCountry = (id) => request(`${endpoint}/${id}`, { method: 'DELETE' });
