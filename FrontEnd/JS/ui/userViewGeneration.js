import { buildBrotesRows, createHeader } from './viewHelpers.js';

// Renders the basic outbreak dashboard for regular users.
export const renderUserView = async (container, user, roleName, onBack) => {
    container.innerHTML = '';
    container.classList.add('user-view-card');

    const header = createHeader('Brotes recientes', 'Los datos se organizan por proximidad a tu hospital y por fecha más reciente.');
    container.appendChild(header);

    const subtitle = document.createElement('p');
    subtitle.className = 'role-description';
    subtitle.textContent = `Rol detectado: ${roleName || 'Usuario'}`;
    container.appendChild(subtitle);

    const tableWrapper = document.createElement('div');
    tableWrapper.className = 'table-wrapper';

    const loadingState = document.createElement('p');
    loadingState.className = 'empty-state';
    loadingState.textContent = 'Cargando información de brotes...';
    tableWrapper.appendChild(loadingState);
    container.appendChild(tableWrapper);

    const backButton = document.createElement('button');
    backButton.type = 'button';
    backButton.className = 'primary-button';
    backButton.textContent = 'Volver al inicio';
    container.appendChild(backButton);

    backButton.addEventListener('click', (event) => {
        event.preventDefault();
        onBack();
    });

    try {
        const rows = await buildBrotesRows(user);
        tableWrapper.innerHTML = '';

        if (!rows.length) {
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
        ['Country', 'Region', 'City', 'Hospital', 'Brote\'s name', 'Brote\'s pathologic agent', 'Brote\'s confirmed cases', 'Brote\'s state'].forEach((columnName) => {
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
