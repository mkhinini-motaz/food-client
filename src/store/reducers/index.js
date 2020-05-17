import { combineReducers } from 'redux';

import CategoryReducer from './CategoryReducer';
import ProductReducer from './ProductReducer';
import CartReducer from './CartReducer';

export default combineReducers({
    CategoryReducer,
    ProductReducer,
    CartReducer,
})
