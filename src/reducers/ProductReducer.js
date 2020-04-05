import { SET_PRODUCTS, SET_PRODUCTS_ARE_LOADING } from '../actions';
import { initialProductReducerState } from '../actions';



export default (state = initialProductReducerState, action) => {
   if (action.type === SET_PRODUCTS) {
      return { ...state, products: action.payload };
   }
   
   if (action.type === SET_PRODUCTS_ARE_LOADING) {
      return { ...state, productsAreLoading: action.payload };
   }

   return state;
};
