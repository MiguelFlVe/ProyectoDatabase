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
