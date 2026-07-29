import { request } from '../api/api.js';

const endpoint = '/cities';

export const getCities = () => request(endpoint);
export const getCityById = (id) => request(`${endpoint}/${id}`);
export const createCity = (data) => request(endpoint, { method: 'POST', body: data });
export const updateCity = (id, data) => request(`${endpoint}/${id}`, { method: 'PUT', body: data });
export const deleteCity = (id) => request(`${endpoint}/${id}`, { method: 'DELETE' });
