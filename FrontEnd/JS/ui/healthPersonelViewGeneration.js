import { buildBrotesRows, createField, createHeader, createSelect } from './viewHelpers.js';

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

const createFormSection = (container, title, body) => {
    const section = document.createElement('section');
    section.className = 'action-card';

    const heading = document.createElement('h3');
    heading.textContent = title;

    section.append(heading, body);
    container.appendChild(section);
};

export const renderHealthPersonnelView = async (container, user, roleName, onBack) => {
    container.innerHTML = '';
    container.classList.add('user-view-card');

    const header = createHeader('Brotes recientes', 'Vista de personal de salud con gestión de brotes y casos.');
    container.appendChild(header);

    const subtitle = document.createElement('p');
    subtitle.className = 'role-description';
    subtitle.textContent = `Rol detectado: ${roleName || 'Médico'}`;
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

    const hospitalId = user?.idHospital ?? user?.hospitalId ?? user?.hospital?.idHospital ?? user?.hospital?.id;
    const hospitalName = user?.hospital?.nombre || user?.hospitalName || 'Hospital asignado';

    const actionButtons = document.createElement('div');
    actionButtons.className = 'user-view-actions';

    const createOutbreakButton = document.createElement('button');
    createOutbreakButton.type = 'button';
    createOutbreakButton.className = 'secondary-button';
    createOutbreakButton.textContent = 'Crear nuevo Brote';

    const addCasesButton = document.createElement('button');
    addCasesButton.type = 'button';
    addCasesButton.className = 'secondary-button';
    addCasesButton.textContent = 'Agregar casos a un Brote';

    actionButtons.append(createOutbreakButton, addCasesButton);
    container.appendChild(actionButtons);

    const formsContainer = document.createElement('div');
    formsContainer.className = 'forms-container';
    container.appendChild(formsContainer);

    createOutbreakButton.addEventListener('click', () => {
        formsContainer.innerHTML = '';
        const form = document.createElement('form');
        form.className = 'action-form';

        const nameField = createField({ labelText: 'Nombre del brote', id: 'outbreakName', placeholder: 'Ej. Brote de influenza' });
        const agentField = createField({ labelText: 'Agente patógeno', id: 'outbreakAgent', placeholder: 'Ej. Virus H1N1' });
        const stateField = createField({ labelText: 'Estado del brote', id: 'outbreakState', placeholder: 'Ej. Activo' });
        const startDateField = createField({ labelText: 'Fecha de inicio', id: 'outbreakStartDate', type: 'date' });
        const descriptionField = createField({ labelText: 'Descripción', id: 'outbreakDescription', placeholder: 'Detalles del brote' });

        const submitButton = document.createElement('button');
        submitButton.type = 'submit';
        submitButton.className = 'primary-button';
        submitButton.textContent = 'Guardar brote';

        const infoText = document.createElement('p');
        infoText.className = 'role-description';
        infoText.textContent = `Se asociará al hospital ${hospitalName}${hospitalId ? ` (id ${hospitalId})` : ''}.`;

        form.append(nameField.wrapper, agentField.wrapper, stateField.wrapper, startDateField.wrapper, descriptionField.wrapper, submitButton, infoText);
        createFormSection(formsContainer, 'Crear nuevo brote', form);
    });

    addCasesButton.addEventListener('click', () => {
        formsContainer.innerHTML = '';
        const form = document.createElement('form');
        form.className = 'action-form';

        const outbreakOptions = rows
            .filter((row) => row.hospital && String(row.hospital.idHospital) === String(hospitalId))
            .map((row) => ({ value: String(row.id), label: row.name }));

        const outbreakSelect = createSelect({ labelText: 'Selecciona un brote', id: 'caseOutbreak', options: outbreakOptions });
        const confirmedField = createField({ labelText: 'Casos confirmados', id: 'caseConfirmed', type: 'number', value: '0' });
        const suspectedField = createField({ labelText: 'Casos sospechosos', id: 'caseSuspected', type: 'number', value: '0' });
        const deathsField = createField({ labelText: 'Fallecidos', id: 'caseDeaths', type: 'number', value: '0' });
        const recoveredField = createField({ labelText: 'Recuperados', id: 'caseRecovered', type: 'number', value: '0' });
        const confirmedDeductionField = createField({ labelText: '¿Casos sospechosos confirmados?', id: 'caseConfirmedDeduction', type: 'number', value: '0' });
        const confirmationQuestion = document.createElement('div');
        confirmationQuestion.className = 'field-group';
        const confirmationLabel = document.createElement('label');
        confirmationLabel.textContent = '¿Desea confirmar los casos sospechosos?';
        const confirmationCheckbox = document.createElement('input');
        confirmationCheckbox.type = 'checkbox';
        confirmationCheckbox.id = 'confirmSuspectedCases';
        confirmationQuestion.append(confirmationLabel, confirmationCheckbox);

        const submitButton = document.createElement('button');
        submitButton.type = 'submit';
        submitButton.className = 'primary-button';
        submitButton.textContent = 'Guardar casos';

        form.append(outbreakSelect.wrapper, confirmedField.wrapper, suspectedField.wrapper, deathsField.wrapper, recoveredField.wrapper, confirmedDeductionField.wrapper, confirmationQuestion, submitButton);
        createFormSection(formsContainer, 'Agregar casos a un brote', form);
    });
};
