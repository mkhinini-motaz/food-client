import { SET_LOYALTY_ACTIONS, SET_LOYALTY_ACTIONS_ARE_LOADING } from '../actions';

export const initialLoyaltyReducerState = {
    loyaltyActions: { data: [] },
    loyaltyActionsAreLoading: false,
};

export default (state = initialLoyaltyReducerState, action) => {
    console.log('loyalty reduce : ', action)
    if (action.type === SET_LOYALTY_ACTIONS) {
        return { ...state, loyaltyActions: action.payload };
    }

    if (action.type === SET_LOYALTY_ACTIONS_ARE_LOADING) {
        return { ...state, loyaltyActionsAreLoading: action.payload };
    }

    return state;
};
