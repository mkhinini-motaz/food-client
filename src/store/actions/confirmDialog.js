import { SHOW_CONFIRM_DIALOG, RESET_CONFIRM_DIALOG } from '.';

export function resetConfirmDialog() {
    return { type: RESET_CONFIRM_DIALOG };
}

export function showConfirmDialog({ title, content, onConfirm, onCancel = false })  {
    return function(dispatch) {
        const onConfirmWithReset = () => {
            onConfirm();
            return dispatch(resetConfirmDialog());
        };

        const onCancelWithReset = () => {
            if (onCancel && typeof onCancel === 'function') {
                onCancel();
            }
            return dispatch(resetConfirmDialog());
        };

        dispatch({ type: SHOW_CONFIRM_DIALOG, payload: { title, content, onConfirm: onConfirmWithReset, onCancel: onCancelWithReset } });
    }
}