export const isNonEmptyString = (value) => typeof value === 'string' && value.trim().length > 0;

export const validateSignInFields = (username, password) => {
    const trimmedUser = typeof username === 'string' ? username.trim() : '';
    const trimmedPassword = typeof password === 'string' ? password.trim() : '';

    if (!isNonEmptyString(trimmedUser)) {
        return { valid: false, message: 'Please enter your email or username.' };
    }

    if (!isNonEmptyString(trimmedPassword)) {
        return { valid: false, message: 'Please enter your password.' };
    }

    return { valid: true, message: '' };
};
