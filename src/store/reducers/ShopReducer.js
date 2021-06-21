import {SET_SERVICE_AREA, SET_SERVICE_AREA_IS_LOADING,} from '../actions';

export const initialShopReducerState = {
    serviceArea: [],
    serviceAreaIsLoading: false,
};

export default (state = initialShopReducerState, action) => {
    if (action.type === SET_SERVICE_AREA) {
        return { ...state, serviceArea: action.payload};
    }

    if (action.type === SET_SERVICE_AREA_IS_LOADING) {
        return { ...state, serviceAreaIsLoading: action.payload};
    }

    return state;
};
