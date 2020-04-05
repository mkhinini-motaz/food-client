import axios from 'axios';

import { SET_CATEGORIES, SET_CATEGORIES_ARE_LOADING } from './types';
import { baseApiUrl } from '../constants'

export const initialCategoryReducerState = {
    categories: { data: [] },
    categoriesAreLoading: false,
};

export function setCategories(categories) {
    return {
        type: SET_CATEGORIES,
        payload: categories
    }
}

export function setCategoriesAreLoading(status) {
    return {
        type: SET_CATEGORIES_ARE_LOADING,
        payload: status
    }
}

export function fetchCategories(categoryId, page = 1, perPage = 20, orderBy = 'created_at', orderDirection = 'desc')  {
    return function(dispatch) {
        dispatch(setCategoriesAreLoading(true));
        dispatch(setCategories(initialCategoryReducerState.categories));

        axios.get(baseApiUrl + '/shop/1/category') // TODO: dynamic shops
            .then(response => {
                dispatch(setCategories(response.data.data));
                dispatch(setCategoriesAreLoading(false));
            })
            .catch(error => {
                dispatch(setCategoriesAreLoading(false));
            })
    }
}