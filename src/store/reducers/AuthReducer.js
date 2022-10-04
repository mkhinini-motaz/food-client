import {
    CLIENT_LOGIN_SUCCESS,
    CLIENT_LOGOUT_SUCCESS,
    CLIENT_PROFILE_UPDATE_SUCCESS,
    SET_CLIENT_LOGIN_IS_LOADING,
    SET_CLIENT_PROFILE_UPDATE_IS_LOADING,
    SET_CLIENT,
    SET_CLIENT_FETCH_IS_LOADING,
    SET_CLIENT_PASSWORD_UPDATE_IS_LOADING, SET_CLIENT_PASSWORD_RESET_IS_LOADING,
} from '../actions';

export const initialAuthReducerState = {
    authClient: { shops: [], promoCodes: [], promoCodeValues: [] },
    clientRegisterIsLoading: false,
    clientFetchIsLoading: false,
    clientLoginIsLoading: false,
    clientLogoutIsLoading: false,
    clientProfileUpdateIsLoading: false,
    clientPasswordUpdateIsLoading: false,
    clientPasswordResetIsLoading: false,
};

export default (state = initialAuthReducerState, action) => {
    if (action.type === CLIENT_LOGIN_SUCCESS) {
        localStorage.setItem('client_access_token', action.payload.access_token);
        return { ...state, authClient: action.payload };
    }

    if (action.type === SET_CLIENT) {
        return { ...state, authClient: action.payload };
    }

    if (action.type === CLIENT_LOGOUT_SUCCESS) {
        localStorage.setItem('client_access_token', '');
        return { ...state, authClient: {} };
    }

    if (action.type === CLIENT_PROFILE_UPDATE_SUCCESS) {
        return { ...state, authClient: action.payload }
    }

    if (action.type === SET_CLIENT_LOGIN_IS_LOADING) {
        return { ...state, clientLoginIsLoading: action.payload };
    }

    if (action.type === SET_CLIENT_FETCH_IS_LOADING) {
        return { ...state, clientFetchIsLoading: action.payload };
    }

    if (action.type === SET_CLIENT_PROFILE_UPDATE_IS_LOADING) {
        return { ...state, clientLogoutIsLoading: action.payload };
    }

    if (action.type === SET_CLIENT_PASSWORD_UPDATE_IS_LOADING) {
        return { ...state, clientPasswordUpdateIsLoading: action.payload };
    }

    if (action.type === SET_CLIENT_PASSWORD_RESET_IS_LOADING) {
        return { ...state, clientPasswordResetIsLoading: action.payload };
    }

    return state;
};
