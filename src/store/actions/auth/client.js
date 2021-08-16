import axios from 'axios';

import { BASE_BACKEND_URL, BASE_CLIENT_API_URL, SHOP_ID } from '../../../constants';
import { CLIENT_LOGIN_SUCCESS, CLIENT_LOGOUT_SUCCESS, CLIENT_PROFILE_UPDATE_SUCCESS, SET_CLIENT, SET_CLIENT_FETCH_IS_LOADING, SET_CLIENT_LOGIN_IS_LOADING, SET_CLIENT_LOGOUT_IS_LOADING, SET_CLIENT_PROFILE_UPDATE_IS_LOADING, SET_CLIENT_REGISTER_IS_LOADING, } from '../types';
import { clientAccessToken } from '../../../utils';
import { showSnackbar } from "../snackbar";
import { setShop } from "../shop";

export function clientLoginSuccess(client) {
    return { type: CLIENT_LOGIN_SUCCESS, payload: client };
}

export function clientProfileUpdateSuccess(updatedClient) {
    return { type: CLIENT_PROFILE_UPDATE_SUCCESS, payload: updatedClient };
}

export function setClientLoginIsLoading(status) {
    return { type: SET_CLIENT_LOGIN_IS_LOADING, payload: status };
}

export function setClientLogoutIsLoading(status) {
    return { type: SET_CLIENT_LOGOUT_IS_LOADING, payload: status };
}

export function setClientProfileUpdateIsLoading(status) {
    return { type: SET_CLIENT_PROFILE_UPDATE_IS_LOADING, payload: status };
}

export function clientLogoutSuccess() {
    return { type: CLIENT_LOGOUT_SUCCESS };
}

export function setClientRegisterIsLoading(status) {
    return { type: SET_CLIENT_REGISTER_IS_LOADING, payload: status };
}

export function setClient(client) {
    return { type: SET_CLIENT, payload: client };
}

export function setClientFetchIsLoading(status) {
    return { type: SET_CLIENT_FETCH_IS_LOADING, payload: status };
}

export function attemptClientLogout() {
    return function(dispatch) {
        dispatch(setClientLogoutIsLoading(true));
        dispatch(clientLogoutSuccess());
        dispatch(setClientLogoutIsLoading(false));
        dispatch(showSnackbar({ message: 'common:logout:message' }));
    };
}

export function attemptClientLogin({ phone, password })  {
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

export function fetchClientProfile(history)  {
    return function(dispatch) {
        dispatch(setClientFetchIsLoading(true));

        axios.get(BASE_CLIENT_API_URL + '/profile', { headers: { Authorization: clientAccessToken() } })
            .then(response => {
                const client         = response.data.data;
                const shopFromClient = client.shops?.filter(shop => shop.id === SHOP_ID).shift();
                dispatch(setClient(client));
                dispatch(setShop(shopFromClient));
                dispatch(setClientFetchIsLoading(false));
            })
            .catch(error => {
                if (error.response.status === 403) {
                    dispatch(attemptClientLogout());
                    history.push('/login');
                    dispatch(showSnackbar({ message: 'client:need_login', severity: 'error' }));
                }

                dispatch(setClientFetchIsLoading(false));
            })
    }
}

export function updateClientProfile({ first_name, last_name, email, phone, phone_confirmation, password = null })  {
    return function(dispatch) {
        let data = { first_name, last_name, email, phone, phone_confirmation };
        if (password) {
            data.password = password;
        }

        axios.post(BASE_CLIENT_API_URL + '/profile', data)
            .then(response => {
                dispatch(clientProfileUpdateSuccess(response.data.data));
                dispatch(setClientProfileUpdateIsLoading(false));
            })
            .catch(error => {
// TODO: snackbar message in middleware interceptor
                dispatch(setClientProfileUpdateIsLoading(false));
            })
    }
}

export function clientRegister({ first_name, last_name, email, phone, otp, invite_code, password, password_confirmation })  {
    return function(dispatch) {
        const data = { first_name, last_name, email, phone, otp, invite_code, password, password_confirmation };

        dispatch(setClientRegisterIsLoading(true));
        axios.post(BASE_CLIENT_API_URL +  '/register', data)
            .then(response => {
                dispatch(clientLoginSuccess(response.data.data));
                dispatch(showSnackbar({ title: 'common:welcome:title', message: 'common:welcome:message' }));
                dispatch(setClientRegisterIsLoading(false));
            })
            .catch(error => {
// TODO: snackbar message in middleware interceptor
                dispatch(setClientRegisterIsLoading(false));
            })
    }
}

export function requestOtp(phone, lang)  {
    return function(dispatch) {
        const data = { phone, lang };
        axios.post(BASE_BACKEND_URL + 'api/otp/request', data)
            .catch(error => {
                console.log('error : ', { ...error });
                dispatch(showSnackbar({ title: 'otp:request:error:title', message: 'otp:request:error:message', severity: 'error' }));
            })
    }
}
