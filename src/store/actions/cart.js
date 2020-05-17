import { SET_CART_PRODUCT, SET_CART_PRODUCTS } from './types';

export function setCartProduct({ product_id, count }) {
    return { type: SET_CART_PRODUCT, payload: { product_id, count } };
}

export function setCartProducts(productInfos) {
    return { type: SET_CART_PRODUCTS, payload: productInfos };
}