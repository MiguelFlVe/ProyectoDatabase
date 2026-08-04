import { createMessageElement } from '../utilities/ui.util.js';

// This fallback view is shown when the user role does not match one of the specialized dashboards.
const renderUserView = (container, user, roleName, onBack) => {
    container.innerHTML = '';
    container.appendChild(createHeader('Access granted', 'You are signed in with your assigned role.'));

    const summary = document.createElement('div');
    summary.className = 'role-summary';

    const displayName = user.nombre || user.name || user.fullName || user.email || user.correo || 'User';

    summary.innerHTML = `
        <p class="role-label">Signed in as</p>
        <h3>${displayName}</h3>
        <div class="role-badge">${roleName}</div>
        <p class="role-description">This view shows the role assigned to the user.</p>
    `;

    const backButton = document.createElement('button');
    backButton.type = 'button';
    backButton.className = 'primary-button';
    backButton.textContent = 'Back to sign in';

    container.appendChild(summary);
    container.appendChild(backButton);

    backButton.addEventListener('click', (event) => {
        event.preventDefault();
        onBack();
    });
};

// Reusable factory for creating labeled input controls in the forms.
const createInputField = ({ labelText, id, type = 'text', placeholder }) => {
    const label = document.createElement('label');
    label.htmlFor = id;
    label.textContent = labelText;

    const input = document.createElement('input');
    input.type = type;
    input.id = id;
    input.placeholder = placeholder;

    const wrapper = document.createElement('div');
    wrapper.className = 'field-group';
    wrapper.append(label, input);

    return { wrapper, input };
};

// Reusable factory for creating labeled select controls with a default placeholder option.
const createSelectField = ({ labelText, id, options }) => {
    const label = document.createElement('label');
    label.htmlFor = id;
    label.textContent = labelText;

    const select = document.createElement('select');
    select.id = id;

    const placeholderOption = document.createElement('option');
    placeholderOption.value = '';
    placeholderOption.textContent = options.length ? 'Select a city' : 'No cities available';
    placeholderOption.disabled = true;
    placeholderOption.selected = true;
    select.appendChild(placeholderOption);

    options.forEach((option) => {
        const optionElement = document.createElement('option');
        optionElement.value = option.value;
        optionElement.textContent = option.label;
        select.appendChild(optionElement);
    });

    const wrapper = document.createElement('div');
    wrapper.className = 'field-group';
    wrapper.append(label, select);

    return { wrapper, select };
};

// Creates the common page header used by the sign-in and sign-up screens.
const createHeader = (title, subtitle) => {
    const header = document.createElement('div');
    header.className = 'form-header';
    header.innerHTML = `
    <div class="form-icon">+</div>
    <div>
        <h2>${title}</h2>
        <p>${subtitle}</p>
    </div>
    `;
    return header;
};

// Renders the sign-in screen and wires it to the authentication callback.
export const renderSignInView = (container, onSubmit, onCreateAccount) => {
    container.innerHTML = '';
    container.appendChild(createHeader('Sign In', 'Welcome back to your healthcare dashboard.'));

    const form = document.createElement('form');
    const userField = createInputField({ labelText: 'Email or Username', id: 'user', type: 'text', placeholder: 'example@health.com' });
    const passwordField = createInputField({ labelText: 'Password', id: 'password', type: 'password', placeholder: 'Enter your password' });
    const button = document.createElement('button');
    button.type = 'submit';
    button.className = 'primary-button';
    button.textContent = 'Sign In';

    const actions = document.createElement('div');
    actions.className = 'create-account';
    actions.innerHTML = 'Not a member yet? ';

    const createAccountButton = document.createElement('button');
    createAccountButton.type = 'button';
    createAccountButton.className = 'text-button';
    createAccountButton.textContent = 'Create account';
    actions.appendChild(createAccountButton);

    form.append(userField.wrapper, passwordField.wrapper, button);
    container.appendChild(form);
    container.appendChild(actions);

    const messageElement = createMessageElement(form);

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        onSubmit({
            user: userField.input.value,
            password: passwordField.input.value,
            messageElement
        });
    });

    createAccountButton.addEventListener('click', (event) => {
        event.preventDefault();
        onCreateAccount();
    });
};

// Chooses the correct role-specific dashboard based on the detected user role.
export const renderUserRoleView = (container, user, roleName, onBack) => {
    const normalizedRole = typeof roleName === 'string' ? roleName.trim().toLowerCase() : '';

    if (normalizedRole === 'usuario') {
        import('./userViewGeneration.js').then(({ renderUserView }) => {
            renderUserView(container, user, roleName, onBack);
        });
        return;
    }

    if (normalizedRole === 'investigador') {
        import('./investigatorViewGeneration.js').then(({ renderInvestigatorView }) => {
            renderInvestigatorView(container, user, roleName, onBack);
        });
        return;
    }

    if (normalizedRole === 'médico' || normalizedRole === 'medico') {
        import('./healthPersonelViewGeneration.js').then(({ renderHealthPersonnelView }) => {
            renderHealthPersonnelView(container, user, roleName, onBack);
        });
        return;
    }

    if (normalizedRole === 'administrador' || normalizedRole === 'admin') {
        import('./administratorViewGeneration.js').then(({ renderAdministratorView }) => {
            renderAdministratorView(container, user, roleName, onBack);
        });
        return;
    }

    renderUserView(container, user, roleName, onBack);
};

// Renders the account creation form and sends the submitted data to the sign-up handler.
export const renderSignUpView = (container, onSubmit, onBack, cities = []) => {
    container.innerHTML = '';
    container.appendChild(createHeader('Create account', 'Register a new healthcare user.'));

    const form = document.createElement('form');
    const firstNameField = createInputField({ labelText: 'First Name', id: 'firstName', type: 'text', placeholder: 'Enter your first name' });
    const lastNameField = createInputField({ labelText: 'Last Name', id: 'lastName', type: 'text', placeholder: 'Enter your last name' });
    const cityField = createSelectField({ labelText: 'City', id: 'city', options: cities });
    const emailField = createInputField({ labelText: 'Email', id: 'email', type: 'email', placeholder: 'example@health.com' });
    const passwordField = createInputField({ labelText: 'Password', id: 'password', type: 'password', placeholder: 'Create a password' });

    const button = document.createElement('button');
    button.type = 'submit';
    button.className = 'primary-button';
    button.textContent = 'Register account';

    const backButton = document.createElement('button');
    backButton.type = 'button';
    backButton.className = 'text-button back-button';
    backButton.textContent = 'Back to sign in';

    form.append(firstNameField.wrapper, lastNameField.wrapper, cityField.wrapper, emailField.wrapper, passwordField.wrapper, button);
    container.appendChild(form);
    container.appendChild(backButton);

    const messageElement = createMessageElement(form);

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        onSubmit({
            firstName: firstNameField.input.value,
            lastName: lastNameField.input.value,
            city: cityField.select.value,
            email: emailField.input.value,
            password: passwordField.input.value,
            messageElement
        });
    });

    backButton.addEventListener('click', (event) => {
        event.preventDefault();
        onBack();
    });
};
