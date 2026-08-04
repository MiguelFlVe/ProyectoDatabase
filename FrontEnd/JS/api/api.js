import { IP, PORT } from './ip.js';

// The API base URL is built from the host and port defined in the configuration module.
export const API_BASE = `http://${IP}:${PORT}`;

const defaultHeaders = {
    'Content-Type': 'application/json'
};

// This shared helper centralizes HTTP requests so the service modules do not need to repeat fetch logic.
export const request = async (endpoint, options = {}) => {
    const init = {
        headers: {
            ...defaultHeaders,
            ...(options.headers || {})
        },
        ...options
    };

    // Convert plain objects into JSON strings before sending them to the backend.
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
