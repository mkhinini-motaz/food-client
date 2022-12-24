import axios from 'axios';

import { BASE_BACKEND_URL, BASE_CLIENT_API_URL, SHOP_ID } from '../../../constants';
import {
    CLIENT_LOGIN_SUCCESS,
    CLIENT_LOGOUT_SUCCESS,
    CLIENT_PROFILE_UPDATE_SUCCESS,
    SET_CLIENT,
    SET_CLIENT_FETCH_IS_LOADING,
    SET_CLIENT_LOGIN_IS_LOADING,
    SET_CLIENT_LOGOUT_IS_LOADING, SET_CLIENT_PASSWORD_RESET_IS_LOADING,
    SET_CLIENT_PASSWORD_UPDATE_IS_LOADING,
    SET_CLIENT_PROFILE_UPDATE_IS_LOADING,
    SET_CLIENT_REGISTER_IS_LOADING,
} from '../types';
import { clientAccessToken } from '../../../utils';
import { showSnackbar } from "../snackbar";
import { setShop } from "../shop";
import { setLang } from "../i18n";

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

export function setClientPasswordUpdateIsLoading(status) {
    return { type: SET_CLIENT_PASSWORD_UPDATE_IS_LOADING, payload: status };
}

export function setClientPasswordResetIsLoading(status) {
    return { type: SET_CLIENT_PASSWORD_RESET_IS_LOADING, payload: status };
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
            })
            .catch(error => {
                dispatch(showSnackbar({message: 'login:error', severity: 'error' }));
            })
            .finally(() => {
                dispatch(setClientLoginIsLoading(false))
            });
    }
}

export function fetchClientProfile(forMenu = false)  {
    return function(dispatch) {
        dispatch(setClientFetchIsLoading(true));

        axios.get(BASE_CLIENT_API_URL + '/profile', { headers: { Authorization: clientAccessToken() } })
            .then(response => {
                const client         = response.data.data;
                const shopFromClient = client.shops?.filter(shop => shop.id === SHOP_ID).shift();
                dispatch(setClient(client));
                dispatch(setShop(shopFromClient));
                if (forMenu) {
                    dispatch(setLang(shopFromClient.menu_displayed_lang));
                }
            })
            .catch(error => {
                dispatch(showSnackbar({ message: 'common:error:happened', severity: 'error' }));
            })
            .finally(() => {
                dispatch(setClientFetchIsLoading(false))
            });
    }
}

export function updateClientProfile({ first_name, last_name, birth_date, gender, phone, otp = null })  {
    return function(dispatch) {
        let data = { first_name, last_name, birth_date, gender, phone };
        if (otp) {
            data.otp = otp;
        }

        dispatch(setClientProfileUpdateIsLoading(true));
        axios.post(BASE_CLIENT_API_URL + '/profile', data)
            .then(response => {
                dispatch(clientProfileUpdateSuccess(response.data.data));
                dispatch(showSnackbar({ message: 'form:profile:update:success' }));
            })
            .catch(error => {
                dispatch(showSnackbar({ message: 'form:profile:update:error', severity: 'error' }));
            })
            .finally(() => {
                dispatch(setClientProfileUpdateIsLoading(false))
            });
    }
}

export function updateClientPassword({ current_password, password, password_confirmation })  {
    return function(dispatch) {
        let data = { current_password, password, password_confirmation };

        dispatch(setClientPasswordUpdateIsLoading(true));
        axios.post(BASE_CLIENT_API_URL + '/password', data)
            .then(response => {
                dispatch(showSnackbar({ message: 'form:password:update:success' }));
            })
            .catch(error => {
                dispatch(showSnackbar({ message: 'form:password:update:error', severity: 'error' }));
            })
            .finally(() => {
                dispatch(setClientPasswordUpdateIsLoading(false));
            });
    }
}

export function resetClientPassword({ phone, otp, password, password_confirmation })  {
    return function(dispatch) {
        let data = { phone, otp, password, password_confirmation };

        dispatch(setClientPasswordResetIsLoading(true));
        axios.post(BASE_CLIENT_API_URL + '/password/reset', data)
            .then(response => {
                dispatch(clientLoginSuccess(response.data.data));
                dispatch(showSnackbar({ message: 'form:password:update:success' }));
            })
            .catch(error => {
                dispatch(showSnackbar({ message: 'form:password:update:error', severity: 'error' }));
            })
            .finally(() => {
                dispatch(setClientPasswordResetIsLoading(false));
            });
    }
}

export function clientRegister({ first_name, last_name, birth_date, gender, phone, otp, invite_code, password, password_confirmation })  {
    return function(dispatch) {
        const data = { first_name, last_name, birth_date, gender, phone, otp, invite_code, password, password_confirmation };

        dispatch(setClientRegisterIsLoading(true));
        axios.post(BASE_CLIENT_API_URL +  '/register', data)
            .then(response => {
                dispatch(clientLoginSuccess(response.data.data));
                dispatch(showSnackbar({ title: 'common:welcome:title', message: 'common:welcome:message' }));
            })
            .catch(error => {
// TODO: snackbar message in middleware interceptor
                dispatch(showSnackbar({ message: 'registration:error', severity: 'error' }));
            })
            .finally(() => {
                dispatch(setClientRegisterIsLoading(false));
            })
    }
}

export function requestOtp(phone, lang)  {
    return function(dispatch) {
        const data = { phone, lang };
        axios.post(BASE_BACKEND_URL + 'api/otp/request', data)
            .catch(requestObject => {
                const responseStatus = requestObject.response.status;
                if (responseStatus === 422) {
                    const phoneErrors = requestObject.response.data.errors.phone;
                    if (phoneErrors && 0 < phoneErrors.length) {
                        dispatch(showSnackbar({ message: 'form:phone:' + phoneErrors[0], severity: 'error' }));
                    }
                }

                if (responseStatus === 429) {
                    dispatch(showSnackbar({ message: 'form:phone:', severity: 'error' }));
                }

                dispatch(showSnackbar({ title: 'otp:request:error:title', message: 'otp:request:error:message', severity: 'error' }));
            })
    }
}
