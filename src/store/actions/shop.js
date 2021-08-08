import axios from "axios";

import { BASE_CLIENT_API_URL, SHOP_ID } from "../../constants";
import {SET_SERVICE_AREA, SET_SERVICE_AREA_IS_LOADING, SET_SHOP, SET_SHOP_IS_LOADING} from './types';
import { initialShopReducerState } from "../reducers/ShopReducer";

export function setShop(shop) {
    return { type: SET_SHOP, payload: shop };
}

export function setShopIsLoading(status) {
    return { type: SET_SHOP_IS_LOADING, payload: status };
}

export function setShopServiceArea(serviceArea) {
    return { type: SET_SERVICE_AREA, payload: serviceArea };
}

export function setShopServiceAreaIsLoading(status) {
    return { type: SET_SERVICE_AREA_IS_LOADING, payload: status };
}

export function getShop() {
    return function(dispatch) {
        dispatch(setShop(initialShopReducerState.shop));
        dispatch(setShopIsLoading(true));

        const url = BASE_CLIENT_API_URL + '/shop/' + SHOP_ID;
        axios.get(url)
            .then(response => {
                dispatch(setShop(response.data.data));
                dispatch(setShopIsLoading(false));
            })
            .catch(error => {
                dispatch(setShop(initialShopReducerState.shop));
                dispatch(setShopIsLoading(false));
            })
    }
}

