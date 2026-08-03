import { getCities } from '../services/cities.service.js';
import { getCountries } from '../services/countries.service.js';
import { getHospitals } from '../services/hospitals.service.js';
import { getRegions } from '../services/regions.service.js';
import { getSickness } from '../services/sickness.service.js';
import { getSicknessCases } from '../services/sicknessCases.service.js';
import { getSicknessStates } from '../services/sicknessStates.service.js';

const toNumber = (value) => {
    const numericValue = Number(value);
    return Number.isNaN(numericValue) ? null : numericValue;
};

const getMostRecentDate = (values = []) => {
    let highest = 0;

    values.forEach((value) => {
        const timestamp = new Date(value).getTime();
        if (!Number.isNaN(timestamp) && timestamp > highest) {
            highest = timestamp;
        }
    });

    return highest;
};

const getPriority = (row, userHospitalData, userCityId, userRegionId, userCountryId) => {
    const hospitalId = toNumber(row.hospital?.idHospital ?? row.hospitalId);
    const cityId = toNumber(row.city?.idCiudad ?? row.cityId);
    const regionId = toNumber(row.region?.idRegion ?? row.regionId);
    const countryId = toNumber(row.country?.idPais ?? row.countryId);

    const currentHospitalId = toNumber(userHospitalData?.idHospital ?? userHospitalData?.id);
    const currentCityId = toNumber(userHospitalData?.idCiudad ?? userCityId);
    const currentRegionId = toNumber(userHospitalData?.idRegion ?? userRegionId);
    const currentCountryId = toNumber(userHospitalData?.idPais ?? userCountryId);

    if (hospitalId != null && currentHospitalId != null && hospitalId === currentHospitalId) {
        return 0;
    }

    if (cityId != null && currentCityId != null && cityId === currentCityId) {
        return 1;
    }

    if (regionId != null && currentRegionId != null && regionId === currentRegionId) {
        return 2;
    }

    if (countryId != null && currentCountryId != null && countryId === currentCountryId) {
        return 3;
    }

    return 4;
};

const createHeader = (title, subtitle) => {
    const header = document.createElement('div');
    header.className = 'user-view-header';

    const titleElement = document.createElement('h2');
    titleElement.textContent = title;

    const subtitleElement = document.createElement('p');
    subtitleElement.textContent = subtitle;

    header.append(titleElement, subtitleElement);
    return header;
};

const createField = ({ labelText, id, type = 'text', placeholder, value = '' }) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'field-group';

    const label = document.createElement('label');
    label.htmlFor = id;
    label.textContent = labelText;

    const input = document.createElement('input');
    input.type = type;
    input.id = id;
    input.placeholder = placeholder;
    input.value = value;

    wrapper.append(label, input);
    return { wrapper, input };
};

const createSelect = ({ labelText, id, options = [], defaultValue = '' }) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'field-group';

    const label = document.createElement('label');
    label.htmlFor = id;
    label.textContent = labelText;

    const select = document.createElement('select');
    select.id = id;

    options.forEach((option) => {
        const optionElement = document.createElement('option');
        optionElement.value = option.value;
        optionElement.textContent = option.label;
        if (option.value === defaultValue) {
            optionElement.selected = true;
        }
        select.appendChild(optionElement);
    });

    wrapper.append(label, select);
    return { wrapper, select };
};

const buildTableRows = async (user) => {
    const [brotes, cases, states, hospitals, cities, regions, countries] = await Promise.all([
        getSickness(),
        getSicknessCases(),
        getSicknessStates(),
        getHospitals(),
        getCities(),
        getRegions(),
        getCountries()
    ]);

    const stateMap = new Map((Array.isArray(states) ? states : []).map((state) => [toNumber(state.idEstado), state]));
    const hospitalMap = new Map((Array.isArray(hospitals) ? hospitals : []).map((hospital) => [toNumber(hospital.idHospital), hospital]));
    const cityMap = new Map((Array.isArray(cities) ? cities : []).map((city) => [toNumber(city.idCiudad), city]));
    const regionMap = new Map((Array.isArray(regions) ? regions : []).map((region) => [toNumber(region.idRegion), region]));
    const countryMap = new Map((Array.isArray(countries) ? countries : []).map((country) => [toNumber(country.idPais), country]));

    const casesByBrote = new Map();
    (Array.isArray(cases) ? cases : []).forEach((caseRecord) => {
        const key = toNumber(caseRecord.idBrote);
        if (key == null) {
            return;
        }

        const currentValues = casesByBrote.get(key) || [];
        currentValues.push(caseRecord);
        casesByBrote.set(key, currentValues);
    });

    const userHospitalId = toNumber(user?.idHospital ?? user?.hospitalId ?? user?.hospital?.idHospital ?? user?.hospital?.id);
    const userHospital = userHospitalId != null ? hospitalMap.get(userHospitalId) : null;
    const userCityId = toNumber(userHospital?.idCiudad ?? userHospital?.cityId ?? userHospital?.city);
    const userRegionId = userCityId != null ? toNumber(cityMap.get(userCityId)?.idRegion) : null;
    const userCountryId = userRegionId != null ? toNumber(regionMap.get(userRegionId)?.idPais) : null;

    const rows = (Array.isArray(brotes) ? brotes : []).map((brote) => {
        const city = cityMap.get(toNumber(brote.idCiudad)) || null;
        const region = city ? regionMap.get(toNumber(city.idRegion)) || null : null;
        const country = region ? countryMap.get(toNumber(region.idPais)) || null : null;
        const hospital = Array.isArray(hospitals)
            ? (hospitals.find((item) => toNumber(item.idCiudad) === toNumber(brote.idCiudad)) || null)
            : null;

        const sortedCases = (casesByBrote.get(toNumber(brote.idBrote)) || []).slice().sort((first, second) => {
            const firstDate = getMostRecentDate([first?.fechaReporte, first?.fechaInicio]);
            const secondDate = getMostRecentDate([second?.fechaReporte, second?.fechaInicio]);
            return secondDate - firstDate;
        });

        const latestCase = sortedCases[0] || null;
        const stateName = stateMap.get(toNumber(brote.idEstado))?.nombre || 'Sin estado';

        return {
            id: toNumber(brote.idBrote),
            name: brote.nombre || 'Sin nombre',
            agent: brote.agentePatogeno || 'Sin agente',
            confirmedCases: latestCase?.casosConfirmados ?? 0,
            suspectedCases: latestCase?.casosSospechosos ?? 0,
            deaths: latestCase?.fallecidos ?? 0,
            recovered: latestCase?.recuperados ?? 0,
            state: stateName,
            hospital,
            city,
            region,
            country,
            latestDate: getMostRecentDate([latestCase?.fechaReporte, latestCase?.fechaInicio, brote.fechaInicio, brote.fechaFin]),
            createdAt: new Date(brote.fechaInicio || 0).getTime()
        };
    });

    return rows
        .map((row) => ({
            ...row,
            priority: getPriority(row, userHospital, userCityId, userRegionId, userCountryId)
        }))
        .sort((first, second) => {
            if (first.priority !== second.priority) {
                return first.priority - second.priority;
            }

            if (second.latestDate !== first.latestDate) {
                return second.latestDate - first.latestDate;
            }

            return second.createdAt - first.createdAt;
        });
};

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
