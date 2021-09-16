import {SET_SHOP, SET_SHOP_IS_LOADING, SET_SHOPS, SET_SHOPS_ARE_LOADING} from '../actions';

export const initialShopReducerState = {
    shops: { data: [] },
    shop: { service_area: [], promo_code_shop_items: {} },
    shopIsLoading: false,
    shopsAreLoading: false,
    availablePromoCodesAreLoading: false,
};

export default (state = initialShopReducerState, action) => {
    if (action.type === SET_SHOP) {
        return { ...state, shop: action.payload };
    }

    if (action.type === SET_SHOP_IS_LOADING) {
        return { ...state, shopIsLoading: action.payload };
    }

    if (action.type === SET_SHOPS) {
        return { ...state, shops: action.payload };
    }

    if (action.type === SET_SHOPS_ARE_LOADING) {
        return { ...state, shopsAreLoading: action.payload };
    }

    return state;
};
