import { SHOW_PRODUCT_CREATE_DIALOG, HIDE_PRODUCT_CREATE_DIALOG, SHOW_PRODUCT_DELETE_DIALOG, HIDE_PRODUCT_DELETE_DIALOG } from '.';

export function hideProductCreateDialog() {
    return { type: HIDE_PRODUCT_CREATE_DIALOG };
}

export function hideProductDeleteDialog() {
    return { type: HIDE_PRODUCT_DELETE_DIALOG };
}

export function showProcuctCreateDialog({ product, onConfirm, onCancel = false })  {
    return function(dispatch) {
        const onConfirmWithReset = () => {
            onConfirm();
            return dispatch(hideProductCreateDialog());
        };

        const onCancelWithReset = () => {
            if (onCancel && typeof onCancel === 'function') {
                onCancel();
            }
            return dispatch(hideProductCreateDialog());
        };

        dispatch({ type: SHOW_PRODUCT_CREATE_DIALOG, payload: { product, onConfirm: onConfirmWithReset, onCancel: onCancelWithReset } });
    }
}

export function showProcuctDeleteDialog({ product, onConfirm, onCancel = false })  {
    return function(dispatch) {
        const onConfirmWithReset = () => {
            onConfirm();
            return dispatch(hideProductDeleteDialog());
        };

        const onCancelWithReset = () => {
            if (onCancel && typeof onCancel === 'function') {
                onCancel();
            }
            return dispatch(hideProductDeleteDialog());
        };

        dispatch({ type: SHOW_PRODUCT_DELETE_DIALOG, payload: { product, onConfirm: onConfirmWithReset, onCancel: onCancelWithReset } });
    }
}
