import { buildBrotesRows, createField, createFormSection, createHeader, createSelect } from './viewHelpers.js';

const buildTableRows = async (user) => buildBrotesRows(user);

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

const renderEntityForm = (container, entityType) => {
    const form = document.createElement('form');
    form.className = 'action-form';

    const actionSelect = createSelect({ labelText: 'Acción', id: `${entityType}-action`, options: [
        { value: 'create', label: 'Crear' },
        { value: 'update', label: 'Actualizar' },
        { value: 'delete', label: 'Eliminar' }
    ] });

    const entityIdField = createField({ labelText: 'ID', id: `${entityType}-id`, placeholder: 'ID del registro' });

    const extraFields = [];
    if (entityType === 'user') {
        extraFields.push(createField({ labelText: 'Nombre', id: `${entityType}-name`, placeholder: 'Nombre completo' }));
        extraFields.push(createField({ labelText: 'Correo', id: `${entityType}-email`, placeholder: 'Correo electrónico' }));
        extraFields.push(createField({ labelText: 'Contraseña', id: `${entityType}-password`, type: 'password', placeholder: 'Contraseña' }));
    }

    if (entityType === 'country') {
        extraFields.push(createField({ labelText: 'Nombre', id: `${entityType}-name`, placeholder: 'Nombre del país' }));
        extraFields.push(createField({ labelText: 'ISO', id: `${entityType}-iso`, placeholder: 'ISO' }));
    }

    if (entityType === 'region') {
        extraFields.push(createField({ labelText: 'Nombre', id: `${entityType}-name`, placeholder: 'Nombre de la región' }));
        extraFields.push(createField({ labelText: 'Tipo', id: `${entityType}-type`, placeholder: 'Departamento/Estado' }));
        extraFields.push(createField({ labelText: 'ID País', id: `${entityType}-countryId`, placeholder: 'idPais' }));
    }

    if (entityType === 'city') {
        extraFields.push(createField({ labelText: 'Nombre', id: `${entityType}-name`, placeholder: 'Nombre de la ciudad' }));
        extraFields.push(createField({ labelText: 'ID Región', id: `${entityType}-regionId`, placeholder: 'idRegion' }));
    }

    if (entityType === 'hospital') {
        extraFields.push(createField({ labelText: 'Nombre', id: `${entityType}-name`, placeholder: 'Nombre del hospital' }));
        extraFields.push(createField({ labelText: 'Dirección', id: `${entityType}-address`, placeholder: 'Dirección' }));
        extraFields.push(createField({ labelText: 'ID Ciudad', id: `${entityType}-cityId`, placeholder: 'idCiudad' }));
    }

    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.className = 'primary-button';
    submitButton.textContent = 'Guardar';

    form.append(actionSelect.wrapper, entityIdField.wrapper, ...extraFields.map((field) => field.wrapper), submitButton);
    createFormSection(container, `Gestionar ${entityType}`, form);
};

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
