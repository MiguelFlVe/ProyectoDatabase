import { buildBrotesRows, createHeader } from './viewHelpers.js';

// Escapes field values so they can be safely written to CSV format.
const escapeCsvValue = (value) => {
    const stringValue = String(value ?? '');
    const escaped = stringValue.replace(/"/g, '""');
    return /[",\n]/.test(escaped) ? `"${escaped}"` : escaped;
};

// Builds and downloads a CSV file containing the outbreak rows for investigators.
const exportCsv = (rows) => {
    const headers = [
        'Country',
        'Region',
        'City',
        'Hospital',
        "Brote's name",
        "Brote's pathologic agent",
        "Brote's confirmed cases",
        "Brote's suspected cases",
        "Brote's deaths",
        "Brote's recovered people",
        "Brote's state"
    ];

    const csvRows = [headers.join(',')];
    rows.forEach((row) => {
        const values = [
            row.country?.nombre || 'Sin país',
            row.region?.nombre || 'Sin región',
            row.city?.nombre || 'Sin ciudad',
            row.hospital?.nombre || 'Sin hospital',
            row.name,
            row.agent,
            row.confirmedCases,
            row.suspectedCases,
            row.deaths,
            row.recovered,
            row.state
        ].map((value) => escapeCsvValue(value));
        csvRows.push(values.join(','));
    });

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = 'brotes-investigador.csv';
    link.click();
    URL.revokeObjectURL(url);
};

const buildTableRows = async (user) => buildBrotesRows(user);

// Renders the investigator dashboard, including the export action for epidemic data.
export const renderInvestigatorView = async (container, user, roleName, onBack) => {
    container.innerHTML = '';
    container.classList.add('user-view-card');

    const header = createHeader('Brotes recientes', 'Vista de investigador con datos epidemiológicos y exportación CSV.');
    container.appendChild(header);

    const subtitle = document.createElement('p');
    subtitle.className = 'role-description';
    subtitle.textContent = `Rol detectado: ${roleName || 'Investigador'}`;
    container.appendChild(subtitle);

    const actions = document.createElement('div');
    actions.className = 'user-view-actions';

    const exportButton = document.createElement('button');
    exportButton.type = 'button';
    exportButton.className = 'secondary-button';
    exportButton.textContent = 'Exportar CSV';

    const backButton = document.createElement('button');
    backButton.type = 'button';
    backButton.className = 'primary-button';
    backButton.textContent = 'Volver al inicio';

    actions.append(exportButton, backButton);
    container.appendChild(actions);

    const tableWrapper = document.createElement('div');
    tableWrapper.className = 'table-wrapper';

    const loadingState = document.createElement('p');
    loadingState.className = 'empty-state';
    loadingState.textContent = 'Cargando información de brotes...';
    tableWrapper.appendChild(loadingState);
    container.appendChild(tableWrapper);

    let currentRows = [];

    exportButton.addEventListener('click', (event) => {
        event.preventDefault();
        exportCsv(currentRows);
    });

    backButton.addEventListener('click', (event) => {
        event.preventDefault();
        onBack();
    });

    try {
        currentRows = await buildTableRows(user);
        tableWrapper.innerHTML = '';

        if (!currentRows.length) {
            const emptyState = document.createElement('p');
            emptyState.className = 'empty-state';
            emptyState.textContent = 'No hay brotes disponibles para mostrar.';
            tableWrapper.appendChild(emptyState);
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
        currentRows.forEach((row) => {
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
    } catch (error) {
        tableWrapper.innerHTML = '';
        const errorState = document.createElement('p');
        errorState.className = 'empty-state';
        errorState.textContent = 'No se pudo cargar la información de brotes.';
        tableWrapper.appendChild(errorState);
    }
};
