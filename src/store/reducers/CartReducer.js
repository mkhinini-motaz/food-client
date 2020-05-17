import { SET_CART_PRODUCT, SET_CART_PRODUCTS, PERSIST_REHYDRATE } from '../actions';

export const initialCartReducerState = {
    products: [ ],
};

export default (state = initialCartReducerState, action) => {
    if (action.type === PERSIST_REHYDRATE) {
        console.log('PERSIST_REHYDRATE', action);
        return action.payload ? action.payload.CartReducer : state;
    }

    if (action.type === SET_CART_PRODUCTS) {
        return { ...state, products: action.payload };
    }

    if (action.type === SET_CART_PRODUCT) {
        let productDoesntExist = true;
        const cartProducts = state.products.map(cartProduct => {
            if (cartProduct.product_id === action.payload.product_id) {
                productDoesntExist = false;
                return { product_id: action.payload.product_id, count: action.payload.count }
            }
            return cartProduct;
        })
        .filter(productInfo => productInfo.count > 0);

        if (productDoesntExist) {
            cartProducts.push({ product_id: action.payload.product_id, count: action.payload.count });
        }

        return { ...state, products: cartProducts };
    }

    return state;
};
