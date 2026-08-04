// UI helpers for small, reusable feedback elements.
// These functions keep the forms consistent when showing validation or success messages.
export const createMessageElement = (form) => {
    const messageElement = document.createElement('p');
    messageElement.className = 'sign-message';
    form.appendChild(messageElement);
    return messageElement;
};

export const showMessage = (messageElement, text, isError = false) => {
    messageElement.textContent = text;
    messageElement.style.color = isError ? '#e74c3c' : '#2ecc71';
};
