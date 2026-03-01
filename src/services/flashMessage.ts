import { showMessage, MessageType } from 'react-native-flash-message';

export const showAlert = (message: string, type: MessageType = 'info', description?: string) => {
    showMessage({
        message,
        description,
        type,
        duration: 3000,
        floating: true,
    });
};

export const showError = (message: string, description?: string) => {
    showAlert(message, 'danger', description);
};

export const showSuccess = (message: string, description?: string) => {
    showAlert(message, 'success', description);
};
