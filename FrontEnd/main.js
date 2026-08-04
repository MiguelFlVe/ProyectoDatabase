import { getUsers, getCities, getHospitals, getRoles, createUser, validateSignInFields, showMessage, renderSignInView, renderSignUpView, renderUserRoleView } from './index.js';

// This is the main entry point for the authentication experience.
// It connects the form views with the service layer and decides which role-based screen to show after login.
const mainContainer = document.querySelector('.form-card');

// Starts the sign-in flow by rendering the login form.
const initializeSignIn = () => {
    renderSignInView(mainContainer, handleSignIn, showSignUpView);
};

// Maps the authenticated user to a role name by matching the role id from the backend payload.
const resolveRoleName = (authenticatedUser, roles) => {
    const roleId = authenticatedUser.idRol ?? authenticatedUser.roleId ?? authenticatedUser.idRole;
    const matchedRole = Array.isArray(roles)
        ? roles.find((role) => (role.idRol ?? role.id ?? role.roleId) == roleId)
        : null;

    return matchedRole ? (matchedRole.nombre || matchedRole.name || 'User') : 'User';
};

// Validates the credentials entered by the user and then searches the users list for a matching account.
const handleSignIn = async ({ user, password, messageElement }) => {
    const validation = validateSignInFields(user, password);

    if (!validation.valid) {
        showMessage(messageElement, validation.message, true);
        return;
    }

    try {
        const users = await getUsers();
        const normalizedInput = typeof user === 'string' ? user.trim().toLowerCase() : '';
        const normalizedPassword = typeof password === 'string' ? password.trim() : '';

        const matchedUser = Array.isArray(users)
            ? users.find((foundUser) => {
                const possibleValues = [foundUser.correo, foundUser.email, foundUser.username, foundUser.user, foundUser.nombre, foundUser.name]
                    .filter((value) => typeof value === 'string' && value.trim().length > 0);

                const matchesIdentifier = possibleValues.some((value) => value.trim().toLowerCase() === normalizedInput);
                const storedPassword = foundUser.contraseña ?? foundUser.password;
                const matchesPassword = String(storedPassword ?? '').trim() === normalizedPassword;

                return matchesIdentifier && matchesPassword;
            })
            : null;

        if (matchedUser) {
            const roles = await getRoles();
            const roleName = resolveRoleName(matchedUser, roles);
            renderUserRoleView(mainContainer, matchedUser, roleName, initializeSignIn);
        } else {
            showMessage(messageElement, 'Credentials not recognized. Please check and try again.', true);
        }
    } catch (error) {
        showMessage(messageElement, error.message || 'Error connecting to the backend.', true);
    }
};

// Creates a new user account by collecting the form values and sending them to the backend.
const handleSignUp = async ({ firstName, lastName, city, email, password, messageElement }) => {
    if (!firstName || !lastName || !city || !email || !password) {
        showMessage(messageElement, 'Please fill in every field to create your account.', true);
        return;
    }

    try {
        // Resolve role id for 'Usuario' so new accounts are assigned the default user role.
        const roles = await getRoles();
        const usuarioRole = Array.isArray(roles) ? roles.find(r => (r.nombre || r.name) === 'Usuario') : null;
        const idRol = usuarioRole ? (usuarioRole.idRol ?? usuarioRole.id) : null;

        // Resolve hospital for selected city by matching the city id from the hospital records.
        const hospitals = await getHospitals();
        const matchedHospital = Array.isArray(hospitals)
            ? hospitals.find(h => (h.idCiudad ?? h.cityId ?? h.city) == city)
            : null;
        const idHospital = matchedHospital ? (matchedHospital.idHospital ?? matchedHospital.id) : null;

        const payload = {
            idRol,
            idHospital,
            nombre: firstName,
            apellido: lastName,
            correo: email,
            contraseña: password,
            estado: 'Activo'
        };

        await createUser(payload);

        showMessage(messageElement, 'Account created successfully! Redirecting to sign in...', false);

        setTimeout(() => {
            initializeSignIn();
        }, 1200);
    } catch (error) {
        showMessage(messageElement, error.message || 'Error creating your account.', true);
        setTimeout(() => {
            initializeSignIn();
        }, 1200);
    }
};

// Loads the available cities from the backend and passes them to the sign-up form.
const showSignUpView = async () => {
    try {
        const cities = await getCities();
        const cityOptions = Array.isArray(cities)
            ? cities.map((city) => ({
                value: city.idCiudad ?? city.id,
                label: city.nombre ?? city.name
            }))
            : [];

        renderSignUpView(mainContainer, handleSignUp, initializeSignIn, cityOptions);
    } catch (error) {
        console.error('Failed to load cities:', error);
        renderSignUpView(mainContainer, handleSignUp, initializeSignIn, []);
    }
};

initializeSignIn();

