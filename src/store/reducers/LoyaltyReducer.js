import {SET_LOYALTY_ACTIONS, SET_LOYALTY_ACTIONS_ARE_LOADING, SET_PROMO_CODE_CREATE_LOADING} from '../actions';

export const initialLoyaltyReducerState = {
    loyaltyActions: { data: [] },
    loyaltyActionsAreLoading: false,
    promoCodeCreateIsLoading: false,
};

export default (state = initialLoyaltyReducerState, action) => {
    if (action.type === SET_LOYALTY_ACTIONS) {
        return { ...state, loyaltyActions: action.payload };
    }

    if (action.type === SET_LOYALTY_ACTIONS_ARE_LOADING) {
        return { ...state, loyaltyActionsAreLoading: action.payload };
    }

    if (action.type === SET_PROMO_CODE_CREATE_LOADING) {
        return { ...state, promoCodeCreateIsLoading: action.payload };
    }

    return state;
};
