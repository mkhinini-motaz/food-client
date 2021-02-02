import {
    SET_CART_PRODUCT_TYPE_FIXED,
    SET_CART_PRODUCTS,
    PERSIST_REHYDRATE,
    SET_CART_PRODUCT_TYPE_WITH_OPTIONS
} from '../actions';
import {PRODUCT} from "../../constants";

export const initialCartReducerState = {
    products: [ ],
};

export default (state = initialCartReducerState, action) => {
    if (action.type === PERSIST_REHYDRATE) {
        return action.payload ? action.payload.CartReducer : state;
    }

    if (action.type === SET_CART_PRODUCTS) {
        return { ...state, products: action.payload };
    }

    if (action.type === SET_CART_PRODUCT_TYPE_FIXED) {
console.log('cart reducer set product : ', action.payload)
        let productDoesntExist = true;
        let cartProducts = state.products.map(cartProduct => {
            if (cartProduct.product_id === action.payload.product_id) {
                productDoesntExist = false;
                return { product_id: action.payload.product_id, product_count: action.payload.product_count };
            }
            return cartProduct;
        });
        cartProducts = cartProducts.filter(productInfo => productInfo.product_count > 0);

        if (productDoesntExist) {
            cartProducts.push({ product_id: action.payload.product_id, product_count: action.payload.product_count });
        }

        return { ...state, products: cartProducts };
    }

    if (action.type === SET_CART_PRODUCT_TYPE_WITH_OPTIONS) {
        let cartProducts = state.products.map(cartProduct => {
            if (cartProduct.product_id === action.payload.product_id) {
                return { ...cartProduct, productItems: action.payload.productItems}
            }
            return cartProduct;
        });

        return { ...state, products: cartProducts };
    }

    return state;
};
