import axios from "axios";

import { BASE_CLIENT_API_URL, FETCH_TYPE_OVERRIDE, SHOP_ID } from "../../constants";
import { SET_SERVICE_AREA, SET_SERVICE_AREA_IS_LOADING, SET_SHOP, SET_SHOP_IS_LOADING, SET_SHOPS, SET_SHOPS_ARE_LOADING } from './types';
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


export function setShops(categories) {
    return { type: SET_SHOPS, payload: categories };
}

export function setShopsAreLoading(status) {
    return { type: SET_SHOPS_ARE_LOADING, payload: status };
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

export function fetchShops({ page = 1, perPage = 20, orderBy = 'created_at', orderDirection = 'desc', fetchType = FETCH_TYPE_OVERRIDE })  {
    return function(dispatch) {
        dispatch(setShopsAreLoading(true));
        const params = { page, perPage, orderBy, orderDirection };

        axios.get(BASE_CLIENT_API_URL + '/shop', { params })
            .then(response => {
                dispatch(setShops(response.data, fetchType));
                dispatch(setShopsAreLoading(false));
            })
            .catch(error => {
                dispatch(setShopsAreLoading(false));
            })
    }
}
