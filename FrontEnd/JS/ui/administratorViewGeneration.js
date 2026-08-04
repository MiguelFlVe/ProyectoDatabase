import { buildBrotesRows, createField, createFormSection, createHeader, createSelect } from './viewHelpers.js';
import { createMessageElement, showMessage } from '../utilities/ui.util.js';
import { createCity, deleteCity, getCities, updateCity } from '../services/cities.service.js';
import { createCountry, deleteCountry, getCountries, updateCountry } from '../services/countries.service.js';
import { createHospital, deleteHospital, getHospitals, updateHospital } from '../services/hospitals.service.js';
import { createRegion, deleteRegion, getRegions, updateRegion } from '../services/regions.service.js';
import { createSickness, deleteSickness, getSickness, updateSickness } from '../services/sickness.service.js';
import { createUser, deleteUser, getUsers, updateUser } from '../services/users.service.js';

// Obtiene los registros de brotes que se mostrarán en la tabla del panel administrativo.
// El parámetro user permite reutilizar la misma lógica de construcción de filas que usan otras vistas.
const buildTableRows = async (user) => buildBrotesRows(user);

// Traduce el nombre técnico de una entidad a una etiqueta amigable en español.
// Esto mejora la experiencia del usuario al mostrar títulos y mensajes en la interfaz.
const getEntityLabel = (entityType) => {
    switch (entityType) {
        case 'user': return 'usuario';
        case 'country': return 'país';
        case 'region': return 'región';
        case 'city': return 'ciudad';
        case 'hospital': return 'hospital';
        case 'brote': return 'brote';
        default: return entityType;
    }
};

// Genera un nombre visible para una entidad a partir de los campos disponibles en la respuesta del backend.
// Por ejemplo, para usuarios intenta unir nombre y apellido, mientras que para otros casos usa el nombre principal.
const getEntityDisplayName = (entity, entityType) => {
    if (!entity) {
        return '';
    }

    if (entityType === 'user') {
        const fullName = [entity.nombre, entity.apellido, entity.name, entity.lastName]
            .filter((value) => typeof value === 'string' && value.trim().length > 0)
            .join(' ');

        return fullName || entity.correo || entity.email || '';
    }

    return entity.nombre || entity.name || '';
};

// Devuelve el identificador real de un registro según el tipo de entidad que se esté gestionando.
// Esta función centraliza la lógica para obtener IDs que pueden venir con nombres distintos en cada API.
const getRecordId = (record, entityType) => {
    switch (entityType) {
        case 'user':
            return String(record.idUsuario ?? record.id ?? '');
        case 'country':
            return String(record.idPais ?? record.id ?? '');
        case 'region':
            return String(record.idRegion ?? record.id ?? '');
        case 'city':
            return String(record.idCiudad ?? record.id ?? '');
        case 'hospital':
            return String(record.idHospital ?? record.id ?? '');
        case 'brote':
            return String(record.idBrote ?? record.id ?? '');
        default:
            return '';
    }
};

// Solicita los registros completos de una entidad concreta al servicio correspondiente.
// Se usa como base para poblar los selectores y para recuperar datos de un elemento al editarlo.
const getEntityRecords = async (entityType) => {
    try {
        switch (entityType) {
            case 'user':
                return await getUsers();
            case 'country':
                return await getCountries();
            case 'region':
                return await getRegions();
            case 'city':
                return await getCities();
            case 'hospital':
                return await getHospitals();
            case 'brote':
                return await getSickness();
            default:
                return [];
        }
    } catch (error) {
        console.error(`Failed to load ${entityType} records:`, error);
        return [];
    }
};

// Convierte la lista de registros de una entidad en opciones listas para mostrar en un selector HTML.
// Cada opción contiene un valor identificador y una etiqueta legible para el usuario.
const getEntityOptions = async (entityType) => {
    try {
        const records = await getEntityRecords(entityType);
        return Array.isArray(records)
            ? records.map((record) => ({
                value: getRecordId(record, entityType),
                label: getEntityDisplayName(record, entityType) || 'Sin nombre'
            }))
            : [];
    } catch (error) {
        console.error(`Failed to load ${entityType} options:`, error);
        return [];
    }
};

// Extrae de un objeto de entidad los valores que deben colocarse en los campos del formulario de edición.
// La función adapta la estructura de los datos a las claves usadas por los inputs del formulario.
const getEntityFieldValues = (entityType, entity) => {
    if (!entity) {
        return {};
    }

    switch (entityType) {
        case 'user':
            return {
                firstName: entity.nombre || '',
                lastName: entity.apellido || '',
                email: entity.correo || '',
                password: ''
            };
        case 'country':
            return {
                name: entity.nombre || entity.name || '',
                iso: entity.iso || ''
            };
        case 'region':
            return {
                name: entity.nombre || entity.name || '',
                type: entity.tipo || entity.type || '',
                countryId: entity.idPais || entity.countryId || ''
            };
        case 'city':
            return {
                name: entity.nombre || entity.name || '',
                regionId: entity.idRegion || entity.regionId || ''
            };
        case 'hospital':
            return {
                name: entity.nombre || entity.name || '',
                address: entity.direccion || entity.address || '',
                cityId: entity.idCiudad || entity.cityId || ''
            };
        case 'brote':
            return {
                name: entity.nombre || entity.name || '',
                agent: entity.agentePatogeno || entity.agent || '',
                state: entity.estado || entity.state || '',
                startDate: entity.fechaInicio || entity.startDate || '',
                description: entity.descripcion || entity.description || ''
            };
        default:
            return {};
    }
};

// Construye el payload que se enviará al backend al crear o actualizar una entidad.
// Se encarga de transformar los valores del formulario al formato esperado por la API.
const buildEntityPayload = (entityType, values) => {
    switch (entityType) {
        case 'user':
            return {
                nombre: values.firstName || values.name || '',
                apellido: values.lastName || '',
                correo: values.email || '',
                contraseña: values.password || '',
                estado: 'Activo'
            };
        case 'country':
            return {
                nombre: values.name || '',
                iso: values.iso || ''
            };
        case 'region':
            return {
                nombre: values.name || '',
                tipo: values.type || '',
                idPais: values.countryId || null
            };
        case 'city':
            return {
                nombre: values.name || '',
                idRegion: values.regionId || null
            };
        case 'hospital':
            return {
                nombre: values.name || '',
                direccion: values.address || '',
                idCiudad: values.cityId || null
            };
        case 'brote':
            return {
                nombre: values.name || '',
                agentePatogeno: values.agent || '',
                estado: values.state || '',
                fechaInicio: values.startDate || '',
                descripcion: values.description || ''
            };
        default:
            return values;
    }
};

// Renderiza la tabla resumen de brotes que se presenta en la vista administrativa.
// Recibe el contenedor donde debe insertarse y las filas ya preparadas con la información relevante.
const renderTable = (container, rows) => {
    const tableWrapper = document.createElement('div');
    tableWrapper.className = 'table-wrapper';

    if (!rows.length) {
        const emptyState = document.createElement('p');
        emptyState.className = 'empty-state';
        emptyState.textContent = 'No hay brotes disponibles para mostrar.';
        tableWrapper.appendChild(emptyState);
        container.appendChild(tableWrapper);
        return;
    }

    const table = document.createElement('table');
    table.className = 'user-data-table';

    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    ['Country', 'Region', 'City', 'Hospital', "Brote's name", "Brote's pathologic agent", "Brote's confirmed cases", "Brote's suspected cases", "Brote's deaths", "Brote's recovered people", "Brote's state"].forEach((columnName) => {
        const headerCell = document.createElement('th');
        headerCell.textContent = columnName;
        headerRow.appendChild(headerCell);
    });
    thead.appendChild(headerRow);

    const tbody = document.createElement('tbody');
    rows.forEach((row) => {
        const bodyRow = document.createElement('tr');
        const cells = [
            row.country?.nombre || 'Sin país',
            row.region?.nombre || 'Sin región',
            row.city?.nombre || 'Sin ciudad',
            row.hospital?.nombre || 'Sin hospital',
            row.name,
            row.agent,
            String(row.confirmedCases),
            String(row.suspectedCases),
            String(row.deaths),
            String(row.recovered),
            row.state
        ];

        cells.forEach((value) => {
            const cell = document.createElement('td');
            cell.textContent = value;
            bodyRow.appendChild(cell);
        });

        tbody.appendChild(bodyRow);
    });

    table.append(thead, tbody);
    tableWrapper.appendChild(table);
    container.appendChild(tableWrapper);
};

// Crea un formulario CRUD dinámico para gestionar una entidad específica desde la vista administrativa.
// Dependiendo de la acción seleccionada (crear, actualizar o eliminar), muestra u oculta campos y envía la petición apropiada.
const renderEntityForm = async (container, entityType) => {
    const form = document.createElement('form');
    form.className = 'action-form';

    const actionSelect = createSelect({
        labelText: 'Acción',
        id: `${entityType}-action`,
        options: [
            { value: 'create', label: 'Crear' },
            { value: 'update', label: 'Actualizar' },
            { value: 'delete', label: 'Eliminar' }
        ]
    });

    const entitySelect = createSelect({
        labelText: `Seleccionar ${getEntityLabel(entityType)}`,
        id: `${entityType}-select`,
        options: [{ value: '', label: 'Seleccione un elemento' }]
    });
    entitySelect.wrapper.style.display = 'none';

    const extraFields = [];
    if (entityType === 'user') {
        extraFields.push({ key: 'firstName', field: createField({ labelText: 'Nombre', id: `${entityType}-first-name`, placeholder: 'Nombre' }) });
        extraFields.push({ key: 'lastName', field: createField({ labelText: 'Apellido', id: `${entityType}-last-name`, placeholder: 'Apellido' }) });
        extraFields.push({ key: 'email', field: createField({ labelText: 'Correo', id: `${entityType}-email`, placeholder: 'Correo electrónico' }) });
        extraFields.push({ key: 'password', field: createField({ labelText: 'Contraseña', id: `${entityType}-password`, type: 'password', placeholder: 'Contraseña' }) });
    }

    if (entityType === 'country') {
        extraFields.push({ key: 'name', field: createField({ labelText: 'Nombre', id: `${entityType}-name`, placeholder: 'Nombre del país' }) });
        extraFields.push({ key: 'iso', field: createField({ labelText: 'ISO', id: `${entityType}-iso`, placeholder: 'ISO' }) });
    }

    if (entityType === 'region') {
        extraFields.push({ key: 'name', field: createField({ labelText: 'Nombre', id: `${entityType}-name`, placeholder: 'Nombre de la región' }) });
        extraFields.push({ key: 'type', field: createField({ labelText: 'Tipo', id: `${entityType}-type`, placeholder: 'Departamento/Estado' }) });
        extraFields.push({ key: 'countryId', field: createField({ labelText: 'ID País', id: `${entityType}-countryId`, placeholder: 'idPais' }) });
    }

    if (entityType === 'city') {
        extraFields.push({ key: 'name', field: createField({ labelText: 'Nombre', id: `${entityType}-name`, placeholder: 'Nombre de la ciudad' }) });
        extraFields.push({ key: 'regionId', field: createField({ labelText: 'ID Región', id: `${entityType}-regionId`, placeholder: 'idRegion' }) });
    }

    if (entityType === 'hospital') {
        extraFields.push({ key: 'name', field: createField({ labelText: 'Nombre', id: `${entityType}-name`, placeholder: 'Nombre del hospital' }) });
        extraFields.push({ key: 'address', field: createField({ labelText: 'Dirección', id: `${entityType}-address`, placeholder: 'Dirección' }) });
        extraFields.push({ key: 'cityId', field: createField({ labelText: 'ID Ciudad', id: `${entityType}-cityId`, placeholder: 'idCiudad' }) });
    }

    if (entityType === 'brote') {
        extraFields.push({ key: 'name', field: createField({ labelText: 'Nombre del brote', id: `${entityType}-name`, placeholder: 'Nombre del brote' }) });
        extraFields.push({ key: 'agent', field: createField({ labelText: 'Agente patógeno', id: `${entityType}-agent`, placeholder: 'Agente patógeno' }) });
        extraFields.push({ key: 'state', field: createField({ labelText: 'Estado', id: `${entityType}-state`, placeholder: 'Estado' }) });
        extraFields.push({ key: 'startDate', field: createField({ labelText: 'Fecha de inicio', id: `${entityType}-start-date`, type: 'date' }) });
        extraFields.push({ key: 'description', field: createField({ labelText: 'Descripción', id: `${entityType}-description`, placeholder: 'Descripción' }) });
    }

    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.className = 'primary-button';
    submitButton.textContent = 'Guardar';

    const messageElement = createMessageElement(form);

    const fieldWrappers = extraFields.map(({ field }) => field.wrapper);
    const entityRecords = [];

    const clearFieldValues = () => {
        extraFields.forEach(({ field }) => {
            field.input.value = '';
        });
    };

    const populateEntityFields = (record) => {
        const values = getEntityFieldValues(entityType, record);
        extraFields.forEach(({ key, field }) => {
            field.input.value = values[key] ?? '';
        });
    };

    const refreshEntityOptions = async () => {
        const selectedAction = actionSelect.select.value;
        const showSelection = selectedAction === 'update' || selectedAction === 'delete';
        entitySelect.wrapper.style.display = showSelection ? '' : 'none';

        if (showSelection) {
            const options = await getEntityOptions(entityType);
            const records = await getEntityRecords(entityType);
            entityRecords.splice(0, entityRecords.length, ...(Array.isArray(records) ? records : []));
            entitySelect.select.innerHTML = '';
            const placeholderOption = document.createElement('option');
            placeholderOption.value = '';
            placeholderOption.textContent = options.length ? 'Seleccione un elemento' : 'No hay elementos disponibles';
            entitySelect.select.appendChild(placeholderOption);
            options.forEach((option) => {
                const optionElement = document.createElement('option');
                optionElement.value = option.value;
                optionElement.textContent = option.label;
                entitySelect.select.appendChild(optionElement);
            });
        } else {
            entitySelect.select.innerHTML = '';
            const placeholderOption = document.createElement('option');
            placeholderOption.value = '';
            placeholderOption.textContent = 'Seleccione un elemento';
            entitySelect.select.appendChild(placeholderOption);
            entityRecords.splice(0, entityRecords.length);
        }

        const showDetails = selectedAction === 'create' || selectedAction === 'update';
        fieldWrappers.forEach((wrapper) => {
            wrapper.style.display = showDetails ? '' : 'none';
        });

        if (selectedAction === 'create') {
            clearFieldValues();
        } else if (selectedAction === 'delete') {
            clearFieldValues();
        }
    };

    actionSelect.select.addEventListener('change', () => {
        refreshEntityOptions();
    });

    entitySelect.select.addEventListener('change', () => {
        if (actionSelect.select.value !== 'update') {
            return;
        }

        const selectedRecord = entityRecords.find((record) => getRecordId(record, entityType) === entitySelect.select.value);
        if (selectedRecord) {
            populateEntityFields(selectedRecord);
        }
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const selectedAction = actionSelect.select.value;
        const selectedId = entitySelect.select.value;

        if ((selectedAction === 'update' || selectedAction === 'delete') && !selectedId) {
            showMessage(messageElement, 'Debe seleccionar un elemento para continuar.', true);
            return;
        }

        const values = Object.fromEntries(extraFields.map(({ key, field }) => [key, field.input.value]));

        try {
            if (selectedAction === 'delete') {
                switch (entityType) {
                    case 'user':
                        await deleteUser(selectedId);
                        break;
                    case 'country':
                        await deleteCountry(selectedId);
                        break;
                    case 'region':
                        await deleteRegion(selectedId);
                        break;
                    case 'city':
                        await deleteCity(selectedId);
                        break;
                    case 'hospital':
                        await deleteHospital(selectedId);
                        break;
                    case 'brote':
                        await deleteSickness(selectedId);
                        break;
                }
                showMessage(messageElement, 'El elemento ha sido eliminado correctamente.', false);
                return;
            }

            const payload = buildEntityPayload(entityType, values);

            if (selectedAction === 'create') {
                switch (entityType) {
                    case 'user':
                        await createUser(payload);
                        break;
                    case 'country':
                        await createCountry(payload);
                        break;
                    case 'region':
                        await createRegion(payload);
                        break;
                    case 'city':
                        await createCity(payload);
                        break;
                    case 'hospital':
                        await createHospital(payload);
                        break;
                    case 'brote':
                        await createSickness(payload);
                        break;
                }
                showMessage(messageElement, 'El elemento ha sido creado correctamente.', false);
            } else if (selectedAction === 'update') {
                switch (entityType) {
                    case 'user':
                        await updateUser(selectedId, payload);
                        break;
                    case 'country':
                        await updateCountry(selectedId, payload);
                        break;
                    case 'region':
                        await updateRegion(selectedId, payload);
                        break;
                    case 'city':
                        await updateCity(selectedId, payload);
                        break;
                    case 'hospital':
                        await updateHospital(selectedId, payload);
                        break;
                    case 'brote':
                        await updateSickness(selectedId, payload);
                        break;
                }
                showMessage(messageElement, 'El elemento ha sido actualizado correctamente.', false);
            }
        } catch (error) {
            showMessage(messageElement, error.message || 'No se pudo completar la operación.', true);
        }
    });

    form.append(actionSelect.wrapper, entitySelect.wrapper, ...extraFields.map(({ field }) => field.wrapper), submitButton);
    createFormSection(container, `Gestionar ${entityType}`, form);
    await refreshEntityOptions();
};

// Renderiza la vista completa del administrador con la tabla de brotes y los botones para gestionar entidades del sistema.
// Recibe el contenedor de la vista, el usuario actual, el nombre del rol y la función para volver al inicio.
export const renderAdministratorView = async (container, user, roleName, onBack) => {
    container.innerHTML = '';
    container.classList.add('user-view-card');

    const header = createHeader('Brotes recientes', 'Vista administrativa para crear, actualizar o eliminar datos del sistema.');
    container.appendChild(header);

    const subtitle = document.createElement('p');
    subtitle.className = 'role-description';
    subtitle.textContent = `Rol detectado: ${roleName || 'Administrador'}`;
    container.appendChild(subtitle);

    const actions = document.createElement('div');
    actions.className = 'user-view-actions';

    const backButton = document.createElement('button');
    backButton.type = 'button';
    backButton.className = 'primary-button';
    backButton.textContent = 'Volver al inicio';
    actions.appendChild(backButton);
    container.appendChild(actions);

    backButton.addEventListener('click', (event) => {
        event.preventDefault();
        onBack();
    });

    let rows = [];
    try {
        rows = await buildTableRows(user);
        renderTable(container, rows);
    } catch (error) {
        const emptyState = document.createElement('p');
        emptyState.className = 'empty-state';
        emptyState.textContent = 'No se pudo cargar la información de brotes.';
        container.appendChild(emptyState);
    }

    const buttonsContainer = document.createElement('div');
    buttonsContainer.className = 'user-view-actions';

    const entityButtons = [
        { label: 'Gestionar usuarios', entityType: 'user' },
        { label: 'Gestionar países', entityType: 'country' },
        { label: 'Gestionar regiones', entityType: 'region' },
        { label: 'Gestionar ciudades', entityType: 'city' },
        { label: 'Gestionar hospitales', entityType: 'hospital' }
    ];

    const formsContainer = document.createElement('div');
    formsContainer.className = 'forms-container';
    container.appendChild(buttonsContainer);
    container.appendChild(formsContainer);

    entityButtons.forEach(({ label, entityType }) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'secondary-button';
        button.textContent = label;
        button.addEventListener('click', () => {
            formsContainer.innerHTML = '';
            renderEntityForm(formsContainer, entityType);
        });
        buttonsContainer.appendChild(button);
    });
};
