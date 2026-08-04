// This module acts as a central barrel file for the frontend.
// It re-exports the service helpers, validation helpers, UI helpers, and auth views so the rest of the app can import them from a single entry point.
export { getCities, getCityById, createCity, updateCity, deleteCity } from './JS/services/cities.service.js';
export { getCountries, getCountryById, createCountry, updateCountry, deleteCountry } from './JS/services/countries.service.js';
export { getRegions, getRegionById, createRegion, updateRegion, deleteRegion } from './JS/services/regions.service.js';
export { getHospitals, getHospitalById, createHospital, updateHospital, deleteHospital } from './JS/services/hospitals.service.js';
export { getInventories, getInventoryById, createInventory, updateInventory, deleteInventory } from './JS/services/inventory.service.js';
export { getResources, getResourceById, createResource, updateResource, deleteResource } from './JS/services/resources.service.js';
export { getRoles, getRoleById, createRole, updateRole, deleteRole } from './JS/services/roles.service.js';
export { getSickness, getSicknessById, createSickness, updateSickness, deleteSickness } from './JS/services/sickness.service.js';
export { getSicknessCases, getSicknessCaseById, createSicknessCase, updateSicknessCase, deleteSicknessCase } from './JS/services/sicknessCases.service.js';
export { getSicknessStates, getSicknessStateById, createSicknessState, updateSicknessState, deleteSicknessState } from './JS/services/sicknessStates.service.js';
export { getUsers, getUserById, createUser, updateUser, deleteUser } from './JS/services/users.service.js';
export { isNonEmptyString, validateSignInFields } from './JS/utilities/validation.util.js';
export { createMessageElement, showMessage } from './JS/utilities/ui.util.js';
export { renderSignInView, renderSignUpView, renderUserRoleView } from './JS/ui/auth.ui.js';
