import { SET_CART_PRODUCT_TYPE_FIXED, CREATE_CART_PRODUCT_WITH_ITEMS, SET_CART_PRODUCTS, SET_CART_ADDRESS } from './types';

export function setCartProductTypeFixed({ product_id, product_count }) {
    return { type: SET_CART_PRODUCT_TYPE_FIXED, payload: { product_id, product_count } };
}

export function setCartProductTypeWithOptions({ product_id, product_count, productItems }) {
    return { type: CREATE_CART_PRODUCT_WITH_ITEMS, payload: { product_id, product_count, productItems } };
}

export function setCartProducts(productInfos) {
    return { type: SET_CART_PRODUCTS, payload: productInfos };
}

export function setCartAddress(address) {
    return { type: SET_CART_ADDRESS, payload: address };
}
