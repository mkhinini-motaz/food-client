import { combineReducers } from 'redux';

import CategoryReducer from './CategoryReducer';
import ProductReducer from './ProductReducer';
import ProductDialogReducer from './ProductDialogReducer';
import CartReducer from './CartReducer';
import ConfirmDialogReducer from './ConfirmDialogReducer';
import AuthReducer from './AuthReducer';
import I18nReducer from './I18nReducer';
import OrderReducer from './OrderReducer';
import SnackbarReducer from './SnackbarReducer';
import SideDrawerReducer from './SideDrawerReducer';
import LoyaltyReducer from './LoyaltyReducer';
import ShopReducer from './ShopReducer';

export default combineReducers({
    CategoryReducer,
    ProductReducer,
    ProductDialogReducer,
    OrderReducer,
    CartReducer,
    ConfirmDialogReducer,
    AuthReducer,
    I18nReducer,
    SnackbarReducer,
    SideDrawerReducer,
    LoyaltyReducer,
    ShopReducer,
})
