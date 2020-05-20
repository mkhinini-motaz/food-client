import { combineReducers } from 'redux';

import CategoryReducer from './CategoryReducer';
import ProductReducer from './ProductReducer';
import CartReducer from './CartReducer';
import ConfirmDialogReducer from './ConfirmDialogReducer';

export default combineReducers({
    CategoryReducer,
    ProductReducer,
    CartReducer,
    ConfirmDialogReducer,
})
