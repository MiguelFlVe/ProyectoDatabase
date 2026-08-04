import { getCities } from '../services/cities.service.js';
import { getCountries } from '../services/countries.service.js';
import { getHospitals } from '../services/hospitals.service.js';
import { getRegions } from '../services/regions.service.js';
import { getSickness } from '../services/sickness.service.js';
import { getSicknessCases } from '../services/sicknessCases.service.js';
import { getSicknessStates } from '../services/sicknessStates.service.js';

// Converts values to numbers while safely handling null, undefined, and non-numeric strings.
export const toNumber = (value) => {
    const numericValue = Number(value);
    return Number.isNaN(numericValue) ? null : numericValue;
};

// Finds the newest timestamp from a group of date-like values.
export const getMostRecentDate = (values = []) => {
    let highest = 0;

    values.forEach((value) => {
        const timestamp = new Date(value).getTime();
        if (!Number.isNaN(timestamp) && timestamp > highest) {
            highest = timestamp;
        }
    });

    return highest;
};

// Assigns a ranking score so the outbreak list can be ordered by closeness to the logged-in hospital.
export const getPriority = (row, userHospitalData, userCityId, userRegionId, userCountryId) => {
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

// Creates the common heading block used by the role-based dashboards.
export const createHeader = (title, subtitle) => {
    const header = document.createElement('div');
    header.className = 'user-view-header';

    const titleElement = document.createElement('h2');
    titleElement.textContent = title;

    const subtitleElement = document.createElement('p');
    subtitleElement.textContent = subtitle;

    header.append(titleElement, subtitleElement);
    return header;
};

// Builds an input field wrapper with a label and the underlying input element.
export const createField = ({ labelText, id, type = 'text', placeholder, value = '' }) => {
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

// Builds a select dropdown wrapper for forms that need fixed choices.
export const createSelect = ({ labelText, id, options = [], defaultValue = '' }) => {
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

// Wraps a form body inside a labeled card section for the administrative and health personnel views.
export const createFormSection = (container, title, body) => {
    const section = document.createElement('section');
    section.className = 'action-card';

    const heading = document.createElement('h3');
    heading.textContent = title;

    section.append(heading, body);
    container.appendChild(section);
};

// Collects outbreak, case, and geographic data, then enriches each row with location and priority information.
export const buildBrotesRows = async (user) => {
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
