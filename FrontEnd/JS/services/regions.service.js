import { request } from '../api/api.js';

const endpoint = '/regions';

export const getRegions = () => request(endpoint);
export const getRegionById = (id) => request(`${endpoint}/${id}`);
export const createRegion = (data) => request(endpoint, { method: 'POST', body: data });
export const updateRegion = (id, data) => request(`${endpoint}/${id}`, { method: 'PUT', body: data });
export const deleteRegion = (id) => request(`${endpoint}/${id}`, { method: 'DELETE' });
