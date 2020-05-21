import { combineReducers } from 'redux';

import CategoryReducer from './CategoryReducer';
import ProductReducer from './ProductReducer';
import CartReducer from './CartReducer';
import ConfirmDialogReducer from './ConfirmDialogReducer';
import I18nReducer from './I18nReducer';

export default combineReducers({
    CategoryReducer,
    ProductReducer,
    CartReducer,
    ConfirmDialogReducer,
    I18nReducer,
})
