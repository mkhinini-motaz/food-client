import { SET_ORDERS, SET_ORDERS_ARE_LOADING } from '../actions';

export const initialOrderReducerState = {
    orders: { data: [] },
    ordersAreLoading: false,
};

export default (state = initialOrderReducerState, action) => {
    if (action.type === SET_ORDERS) {
        return { ...state, orders: action.payload };
    }

    if (action.type === SET_ORDERS_ARE_LOADING) {
        return { ...state, ordersAreLoading: action.payload };
    }

    return state;
};
