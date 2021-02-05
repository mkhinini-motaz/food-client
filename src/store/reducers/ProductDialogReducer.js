import { SHOW_PRODUCT_CREATE_DIALOG, HIDE_PRODUCT_CREATE_DIALOG, SHOW_PRODUCT_DELETE_DIALOG, HIDE_PRODUCT_DELETE_DIALOG } from '../actions';

export const initialProductDialogReducerState = {
    create: {
        product: {},
        isVisible: false,
        onConfirm: () => {},
        onCancel: () => {},
    },
    delete: {
        product: {},
        isVisible: false,
        onConfirm: () => {},
        onCancel: () => {},
    }
};

export default (state = initialProductDialogReducerState, action) => {
    if (action.type === SHOW_PRODUCT_CREATE_DIALOG) {
console.log('SHOW_PRODUCT_CREATE_DIALOG : ', action.payload)
        const { product, onConfirm, onCancel = () => {} } = action.payload;
        return { create: { isVisible: true, product, onConfirm, onCancel }, delete: state.delete };
    }

    if (action.type === HIDE_PRODUCT_CREATE_DIALOG) {
console.log('HIDE_PRODUCT_CREATE_DIALOG : ', action.payload)
        return { create: initialProductDialogReducerState.create, delete: state.delete };
    }

    if (action.type === SHOW_PRODUCT_DELETE_DIALOG) {
console.log('SHOW_PRODUCT_DELETE_DIALOG : ', action.payload)
        const { product, onConfirm, onCancel = () => {} } = action.payload;
        return { create: state.create, delete: { isVisible: true, product, onConfirm, onCancel } };
    }

    if (action.type === HIDE_PRODUCT_DELETE_DIALOG) {
console.log('HIDE_PRODUCT_DELETE_DIALOG : ', action.payload)
        return { create: state.create, delete: initialProductDialogReducerState.delete };
    }

    return state;
};
