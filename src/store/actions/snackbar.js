import { HIDE_SNACKBAR, SHOW_SNACKBAR } from './types';

export function showSnackbar({  message, title = '', severity = 'success', messageParams = {} }) {
console.log('showSnackbar : ', arguments, { message, title, severity, messageParams } )
    return { type: SHOW_SNACKBAR, payload: { message, title, severity, messageParams } };
}

export function hideSnackbar() {
    return { type: HIDE_SNACKBAR };
}


