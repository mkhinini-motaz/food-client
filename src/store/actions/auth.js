import axios from 'axios';

import { clientAccessToken } from '../../utils';
import { BASE_CLIENT_API_URL } from '../../constants';
import { CLIENT_LOGIN_SUCCESS, CLIENT_LOGOUT_SUCCESS, SET_CLIENT_LOGIN_IS_LOADING } from './types';

export function clientLoginSuccess(client) {
    return { type: CLIENT_LOGIN_SUCCESS, payload: client };
}

export function clientLogoutSuccess() {
    return { type: CLIENT_LOGOUT_SUCCESS };
}

export function setClientLoginIsLoading(status) {
    return { type: SET_CLIENT_LOGIN_IS_LOADING, payload: status };
}

export function attempClientLogin({ phone, password })  {
    return function(dispatch) {
        dispatch(setClientLoginIsLoading(true));
        axios.post(BASE_CLIENT_API_URL + '/login', { phone, password })
            .then(response => {
                dispatch(clientLoginSuccess(response.data.data));
                dispatch(setClientLoginIsLoading(false));
            })
            .catch(error => {
// TODO: snackbar message
                dispatch(setClientLoginIsLoading(false));
            })
    }
}

export function fetchProfile()  {
    return function(dispatch) {
        axios.get(BASE_CLIENT_API_URL + '/profile', { headers: { Authorization: clientAccessToken() } })
            .then(response => {
                dispatch(clientLoginSuccess(response.data.data));
            })
            .catch(error => {
// TODO: snackbar message
            })
    }
}