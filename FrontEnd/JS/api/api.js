import { IP, PORT } from './ip.js';

export const API_BASE = `http://${IP}:${PORT}`;

const defaultHeaders = {
    'Content-Type': 'application/json'
};

export const request = async (endpoint, options = {}) => {
    const init = {
        headers: {
            ...defaultHeaders,
            ...(options.headers || {})
        },
        ...options
    };

    if (init.body && typeof init.body !== 'string') {
        init.body = JSON.stringify(init.body);
    }

    const response = await fetch(`${API_BASE}${endpoint}`, init);
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`${response.status} ${response.statusText}: ${errorText}`);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
};
