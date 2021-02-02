import { SHOW_PRODUCT_CREATE_DIALOG, HIDE_PRODUCT_CREATE_DIALOG, SHOW_PRODUCT_DELETE_DIALOG, HIDE_PRODUCT_DELETE_DIALOG  } from '../actions';

export const initialProductDialogReducerState = {
    isCreateVisible: false,
    isDeleteVisible: false,
    product: {},
    onConfirm: () => {},
    onCancel: () => {},
};

export default (state = initialProductDialogReducerState, action) => {
    if (action.type === SHOW_PRODUCT_CREATE_DIALOG) {
        const { product, onConfirm, onCancel = () => {} } = action.payload;
        return { isCreateVisible: true, isDeleteVisible: false, product, onConfirm, onCancel };
    }

    if (action.type === HIDE_PRODUCT_CREATE_DIALOG) {
        return initialProductDialogReducerState;
    }

    if (action.type === SHOW_PRODUCT_DELETE_DIALOG) {
        const { product, onConfirm, onCancel = () => {} } = action.payload;
        return { isCreateVisible: false, isDeleteVisible: true, product, onConfirm, onCancel };
    }

    if (action.type === HIDE_PRODUCT_DELETE_DIALOG) {
        return initialProductDialogReducerState;
    }

    return state;
};
