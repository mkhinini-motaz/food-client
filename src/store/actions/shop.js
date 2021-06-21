import axios from "axios";

import { BASE_CLIENT_API_URL, SHOP_ID } from "../../constants";
import { SET_SERVICE_AREA, SET_SERVICE_AREA_IS_LOADING } from './types';
import { initialShopReducerState } from "../reducers/ShopReducer";

export function setShopServiceArea(promoCode) {
    return { type: SET_SERVICE_AREA, payload: promoCode };
}

export function setShopServiceAreaIsLoading(status) {
    return { type: SET_SERVICE_AREA_IS_LOADING, payload: status };
}

export function getServiceArea() {
    return function(dispatch) {
        dispatch(setShopServiceArea(initialShopReducerState.serviceArea));
        dispatch(setShopServiceAreaIsLoading(true));

        const url = BASE_CLIENT_API_URL + '/shop/' + SHOP_ID;
        axios.get(url)
            .then(response => {
                dispatch(setShopServiceArea(response.data.data.service_area));
                dispatch(setShopServiceAreaIsLoading(false));
            })
            .catch(error => {
                dispatch(setShopServiceArea(initialShopReducerState.serviceArea));
                dispatch(setShopServiceAreaIsLoading(false));
            })
    }
}
