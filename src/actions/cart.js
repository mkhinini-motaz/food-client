import { SET_CART_PRODUCT } from './types';

export function setCartProduct({ product_id, count }) {
    return { type: SET_CART_PRODUCT, payload: { product_id, count } };
}