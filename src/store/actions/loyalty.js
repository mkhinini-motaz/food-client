import axios from 'axios';

import { SET_LOYALTY_ACTIONS, SET_LOYALTY_ACTIONS_ARE_LOADING } from './types';
import {BASE_CLIENT_API_URL, SHOP_ID} from '../../constants'

export function setLoyaltyActions(categories) {
    return { type: SET_LOYALTY_ACTIONS, payload: categories };
}

export function setLoyaltyActionsAreLoading(status) {
    return { type: SET_LOYALTY_ACTIONS_ARE_LOADING, payload: status };
}

export function fetchLoyaltyActions({ page = 1, perPage = 20, orderBy = 'created_at', orderDirection = 'desc' })  {
    return function(dispatch) {
        const params = { page, perPage, orderBy, orderDirection };
        dispatch(setLoyaltyActionsAreLoading(true));

        axios.get(BASE_CLIENT_API_URL + '/loyalty-action', { params })
            .then(response => {
                dispatch(setLoyaltyActions(response.data));
                dispatch(setLoyaltyActionsAreLoading(false));
            })
            .catch(error => {
                dispatch(setLoyaltyActionsAreLoading(false));
            })
    }
}
