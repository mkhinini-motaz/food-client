import axios from "axios";

import {BASE_CLIENT_API_URL, SHOP_ID} from "../../constants";
import {
    SET_CART_PRODUCT_TYPE_FIXED,
    CREATE_CART_PRODUCT_WITH_OPTIONS,
    SET_CART_PRODUCTS,
    SET_CART_ADDRESS,
    SET_CART_PROMO_CODE,
    SET_CART_PROMO_CODE_IS_LOADING,
    DELETE_CART_PRODUCT_WITH_OPTIONS,
    SET_ADDITIONAL_NOTE,
    SET_ORDER_SUBMIT_IS_LOADING,
    SET_ORDER_IN_PROGRESS,
    EMPTY_CART,
    UPDATE_COUNT_CART_PRODUCT_WITH_OPTIONS,
    SET_TYPE
} from './types';
import { attemptClientLogout } from "./auth/client";
import { showSnackbar } from "./snackbar";
import { cartReducerDataToOrderSubmitData } from "../../utils";

export function setCartProductTypeFixed({ product_id, product_count }) {
    return { type: SET_CART_PRODUCT_TYPE_FIXED, payload: { product_id, product_count } };
}

export function setCartProductTypeWithOptions({ product_id, product_count, options }) {
    return { type: CREATE_CART_PRODUCT_WITH_OPTIONS, payload: { product_id, product_count, options } };
}

export function deleteCartProductTypeWithOptions(product_id_in_cart) {
    return { type: DELETE_CART_PRODUCT_WITH_OPTIONS, payload: product_id_in_cart };
}

export function updateCountCartProductTypeWithOptions({ product_id_in_cart, product_count }) {
    return { type: UPDATE_COUNT_CART_PRODUCT_WITH_OPTIONS, payload: { product_id_in_cart, product_count } };
}

export function setCartProducts(productInfos) {
    return { type: SET_CART_PRODUCTS, payload: productInfos };
}

export function setCartAddress(address) {
    return { type: SET_CART_ADDRESS, payload: address };
}

export function setCartPromoCode(promoCode) {
    return { type: SET_CART_PROMO_CODE, payload: promoCode };
}

export function setCartPromoCodeIsLoading(status) {
    return { type: SET_CART_PROMO_CODE_IS_LOADING, payload: status };
}

export function setOrderType(type) {
    return { type: SET_TYPE, payload: type };
}

export function setOrderSubmitIsLoading(status) {
    return { type: SET_ORDER_SUBMIT_IS_LOADING, payload: status };
}

export function setAdditionalNote(additionalNote) {
    return { type: SET_ADDITIONAL_NOTE, payload: additionalNote };
}

export function setOrderInProgress(orderIsInProgress) {
    return { type: SET_ORDER_IN_PROGRESS, payload: orderIsInProgress, };
}

export function emptyCart() {
    return { type: EMPTY_CART };
}

export function getPromoCode(code) {
    return function(dispatch) {
        dispatch(setCartPromoCode(null));
        if (code.trim() === '') {
            return;
        }
        dispatch(setCartPromoCodeIsLoading(true));

        const url = BASE_CLIENT_API_URL + '/promo-code/' + code;
        axios.get(url)
            .then(response => {
                dispatch(setCartPromoCode(response.data.data));
                dispatch(setCartPromoCodeIsLoading(false));
            })
            .catch(error => {
                dispatch(setCartPromoCode(null));
                dispatch(setCartPromoCodeIsLoading(false));
            })
    }
}

export function submitOrder(cartReducerData) {
    return function(dispatch) {
        dispatch(setOrderSubmitIsLoading(true));
        const history = cartReducerData.history;
        const url = BASE_CLIENT_API_URL + '/shop/' + SHOP_ID + '/order';
        const data = cartReducerDataToOrderSubmitData(cartReducerData);

        axios.post(url, data)
            .then(response => {
                dispatch(emptyCart());
                dispatch(showSnackbar({ message: 'cart:order:submit:success' }));
                history.push('/order');
            })
            .catch(error => {
                dispatch(showSnackbar({ message: 'cart:order:submit:error', severity: 'error' })); // TODO: make more specific

                if (error.response.status === 403) {
                    dispatch(attemptClientLogout());
                    history.push('/login');
                    dispatch(showSnackbar({ message: 'client:need_login', severity: 'error' }));
                }

                if (error.response.status === 422) {
                    const errors = error.response.data.errors;
                    const locationErrors = (errors.delivery_latitude || errors.delivery_longitude);
                    if (locationErrors) {
                        const locationIsNotInServiceArea = locationErrors[0] === 'delivery_latitude.location_not_served' ||
                            locationErrors[0] === 'delivery_longitude.location_not_served';
                        if (locationIsNotInServiceArea) {
                            dispatch(showSnackbar({ message: 'cart:location:not_served', severity: 'error' }));
                        }

                    }

                    const promoCodeErrors = errors.promo_code_id;
                    if (promoCodeErrors) {
                        dispatch(showSnackbar({ message: 'promo_code:code:used:error', severity: 'error' }));
                    }

                    const shopErrors = errors.shop;
                    if (shopErrors) {
                        dispatch(showSnackbar({ message: 'shop:closed', severity: 'error' }));
                    }
                }

                if (error.response.status === 423) {
                    dispatch(showSnackbar({ message: 'shop:closed', severity: 'error' }));
                }
            })
            .finally(() => {
                dispatch(setOrderSubmitIsLoading(false));
            });
    }
}
