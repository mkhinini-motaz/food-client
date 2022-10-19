import axios from 'axios';

import { initialProductReducerState } from '../reducers/ProductReducer';
import { SET_ORDERS, SET_ORDERS_ARE_LOADING } from './types';
import { BASE_CLIENT_API_URL, FETCH_TYPE_OVERRIDE } from '../../constants'
import { showSnackbar } from "./snackbar";
import { attemptClientLogout } from "./auth/client";

export function setOrders(orders) {
    return { type: SET_ORDERS, payload: orders };
}

export function setOrdersAreLoading(status) {
    return { type: SET_ORDERS_ARE_LOADING, payload: status };
}

export function fetchOrders({ page = 1, perPage = 20, orderBy = 'created_at', orderDirection = 'desc', fetchType = FETCH_TYPE_OVERRIDE }) {
    return function(dispatch) {
        dispatch(setOrdersAreLoading(true));
        if (fetchType === FETCH_TYPE_OVERRIDE) {
            dispatch(setOrders(initialProductReducerState.products));
        }
        const url = BASE_CLIENT_API_URL + '/order';
        const params = { page, perPage, orderBy, orderDirection };
        axios.get(url, { params })
            .then(response => {
                dispatch(setOrders(response.data));
            })
            .catch(error => {
                if (error.response.status === 403) {
                    dispatch(attemptClientLogout());
                    dispatch(showSnackbar({ message: 'client:need_login', severity: 'error' }));
                    return;
                }
                dispatch(showSnackbar({ message: "common:error", severity: "error" }));
            })
            .finally(() => {
                dispatch(setOrdersAreLoading(false));
            })
    }
}
