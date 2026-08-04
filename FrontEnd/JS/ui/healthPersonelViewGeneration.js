import { buildBrotesRows, createField, createHeader, createSelect } from './viewHelpers.js';
import { createMessageElement, showMessage } from '../utilities/ui.util.js';
import { createSickness, deleteSickness, getSickness, updateSickness } from '../services/sickness.service.js';

// Recupera las filas de brotes que deben mostrarse en la vista del personal de salud.
// Se reutiliza la misma función de construcción de filas que emplean las demás vistas para mantener consistencia.
const buildTableRows = async (user) => buildBrotesRows(user);

// Renderiza la tabla de brotes para el personal médico con las mismas columnas y formato que otras vistas del sistema.
// Recibe el contenedor donde se insertará la tabla y la lista de registros ya preparada.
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

// Crea un bloque visual reutilizable para agrupar un formulario dentro de la vista.
// El título del bloque y el contenido del formulario se insertan dentro de una tarjeta con estilo uniforme.
const createFormSection = (container, title, body) => {
    const section = document.createElement('section');
    section.className = 'action-card';

    const heading = document.createElement('h3');
    heading.textContent = title;

    section.append(heading, body);
    container.appendChild(section);
};

// Renderiza la vista completa del personal de salud con la tabla de brotes y un formulario para gestionar brotes.
// También recibe la función para volver al inicio y el rol detectado para mostrar información contextual.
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

    const manageOutbreaksButton = document.createElement('button');
    manageOutbreaksButton.type = 'button';
    manageOutbreaksButton.className = 'secondary-button';
    manageOutbreaksButton.textContent = 'Gestionar brotes';

    actionButtons.append(manageOutbreaksButton);
    container.appendChild(actionButtons);

    const formsContainer = document.createElement('div');
    formsContainer.className = 'forms-container';
    container.appendChild(formsContainer);

    manageOutbreaksButton.addEventListener('click', async () => {
        formsContainer.innerHTML = '';
        const form = document.createElement('form');
        form.className = 'action-form';

        const actionSelect = createSelect({
            labelText: 'Acción',
            id: 'health-brote-action',
            options: [
                { value: 'create', label: 'Crear' },
                { value: 'update', label: 'Actualizar' },
                { value: 'delete', label: 'Eliminar' }
            ]
        });

        const outbreakSelect = createSelect({
            labelText: 'Seleccionar brote',
            id: 'health-brote-select',
            options: [{ value: '', label: 'Seleccione un brote' }]
        });
        outbreakSelect.wrapper.style.display = 'none';

        const detailFields = [
            createField({ labelText: 'Nombre del brote', id: 'health-brote-name', placeholder: 'Ej. Brote de influenza' }),
            createField({ labelText: 'Agente patógeno', id: 'health-brote-agent', placeholder: 'Ej. Virus H1N1' }),
            createField({ labelText: 'Estado del brote', id: 'health-brote-state', placeholder: 'Ej. Activo' }),
            createField({ labelText: 'Fecha de inicio', id: 'health-brote-start-date', type: 'date' }),
            createField({ labelText: 'Descripción', id: 'health-brote-description', placeholder: 'Detalles del brote' })
        ];

        const populateOutbreakFields = (outbreak) => {
            const fieldMap = [
                { input: document.getElementById('health-brote-name'), value: outbreak?.nombre || outbreak?.name || '' },
                { input: document.getElementById('health-brote-agent'), value: outbreak?.agentePatogeno || outbreak?.agent || '' },
                { input: document.getElementById('health-brote-state'), value: outbreak?.estado || outbreak?.state || '' },
                { input: document.getElementById('health-brote-start-date'), value: outbreak?.fechaInicio || outbreak?.startDate || '' },
                { input: document.getElementById('health-brote-description'), value: outbreak?.descripcion || outbreak?.description || '' }
            ];

            fieldMap.forEach(({ input, value }) => {
                if (input) {
                    input.value = value;
                }
            });
        };

        const submitButton = document.createElement('button');
        submitButton.type = 'submit';
        submitButton.className = 'primary-button';
        submitButton.textContent = 'Guardar';

        const messageElement = createMessageElement(form);

        const refreshOutbreakOptions = async () => {
            const selectedAction = actionSelect.select.value;
            const showSelection = selectedAction === 'update' || selectedAction === 'delete';
            outbreakSelect.wrapper.style.display = showSelection ? '' : 'none';
            const showDetails = selectedAction === 'create' || selectedAction === 'update';
            detailFields.forEach(({ wrapper }) => {
                wrapper.style.display = showDetails ? '' : 'none';
            });

            if (!showSelection) {
                detailFields.forEach(({ field }) => {
                    field.input.value = '';
                });
                return;
            }

            const availableOutbreaks = await getSickness();
            outbreakSelect.select.innerHTML = '';
            const placeholderOption = document.createElement('option');
            placeholderOption.value = '';
            placeholderOption.textContent = Array.isArray(availableOutbreaks) && availableOutbreaks.length
                ? 'Seleccione un brote'
                : 'No hay brotes disponibles';
            outbreakSelect.select.appendChild(placeholderOption);

            if (Array.isArray(availableOutbreaks)) {
                availableOutbreaks.forEach((outbreak) => {
                    const optionElement = document.createElement('option');
                    optionElement.value = String(outbreak.idBrote ?? outbreak.id ?? '');
                    optionElement.textContent = outbreak.nombre || outbreak.name || 'Sin nombre';
                    outbreakSelect.select.appendChild(optionElement);
                });
            }

            detailFields.forEach(({ field }) => {
                field.input.value = '';
            });
        };

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const selectedAction = actionSelect.select.value;
            const selectedId = outbreakSelect.select.value;

            if ((selectedAction === 'update' || selectedAction === 'delete') && !selectedId) {
                showMessage(messageElement, 'Debe seleccionar un brote para continuar.', true);
                return;
            }

            try {
                if (selectedAction === 'delete') {
                    await deleteSickness(selectedId);
                    showMessage(messageElement, 'El brote ha sido eliminado correctamente.', false);
                    return;
                }

                const payload = {
                    nombre: document.getElementById('health-brote-name').value,
                    agentePatogeno: document.getElementById('health-brote-agent').value,
                    estado: document.getElementById('health-brote-state').value,
                    fechaInicio: document.getElementById('health-brote-start-date').value,
                    descripcion: document.getElementById('health-brote-description').value
                };

                if (selectedAction === 'create') {
                    await createSickness(payload);
                    showMessage(messageElement, 'El brote ha sido creado correctamente.', false);
                } else if (selectedAction === 'update') {
                    await updateSickness(selectedId, payload);
                    showMessage(messageElement, 'El brote ha sido actualizado correctamente.', false);
                }
            } catch (error) {
                showMessage(messageElement, error.message || 'No se pudo completar la operación.', true);
            }
        });

        actionSelect.select.addEventListener('change', () => {
            refreshOutbreakOptions();
        });

        outbreakSelect.select.addEventListener('change', async () => {
            if (actionSelect.select.value !== 'update') {
                return;
            }

            const selectedId = outbreakSelect.select.value;
            if (!selectedId) {
                detailFields.forEach(({ field }) => {
                    field.input.value = '';
                });
                return;
            }

            const availableOutbreaks = await getSickness();
            const selectedOutbreak = Array.isArray(availableOutbreaks)
                ? availableOutbreaks.find((outbreak) => String(outbreak.idBrote ?? outbreak.id ?? '') === selectedId)
                : null;

            if (selectedOutbreak) {
                populateOutbreakFields(selectedOutbreak);
            }
        });

        form.append(actionSelect.wrapper, outbreakSelect.wrapper, ...detailFields.map(({ wrapper }) => wrapper), submitButton, messageElement);
        createFormSection(formsContainer, 'Gestionar brotes', form);
        await refreshOutbreakOptions();
    });
};
