import axios from 'axios';

import { SET_CATEGORIES } from './types';
import { baseApiUrl } from '../constants'

export function setCategories(categories) {
    return {
        type: SET_CATEGORIES,
        payload: categories
    }
}

export function fetchCategories() {
    return function(dispatch) {
        axios.get(baseApiUrl + '/shop/1/category')
            .then(response => {
                dispatch(setCategories(response.data.data));
console.log('response  : ', response)
            })
            .catch(error => {
console.log('error  : ', error)
            })
    }
}