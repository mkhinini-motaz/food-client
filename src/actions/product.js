import axios from 'axios';

import { SET_PRODUCTS, SET_PRODUCTS_ARE_LOADING } from './types';
import { baseApiUrl } from '../constants'

export const initialProductReducerState = {
    products: { data: [] },
    productsAreLoading: false,
 };

export function setProducts(products) {
    return {
        type: SET_PRODUCTS,
        payload: products
    }
}

export function setProductsAreLoading(status) {
    return {
        type: SET_PRODUCTS_ARE_LOADING,
        payload: status
    }
}

export function fetchProducts(categoryId, page = 1, perPage = 20, orderBy = 'created_at', orderDirection = 'desc') {
    return function(dispatch) {
        dispatch(setProductsAreLoading(true));
        dispatch(setProducts(initialProductReducerState.products));

        axios.get(baseApiUrl + '/category/' + categoryId + '/product/')
            .then(response => {
                dispatch(setProducts(response.data.data));
                dispatch(setProductsAreLoading(false));
            })
            .catch(error => {
                dispatch(setProductsAreLoading(false));
            })
    }
}