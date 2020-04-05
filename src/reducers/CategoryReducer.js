import { initialCategoryReducerState, SET_CATEGORIES, SET_CATEGORIES_ARE_LOADING } from '../actions';

export default (state = initialCategoryReducerState, action) => {
   if (action.type === SET_CATEGORIES) {
      return { ...state, categories: action.payload };
   }

   if (action.type === SET_CATEGORIES_ARE_LOADING) {
      return { ...state, categoriesAreLoading: action.payload };
   }

   return state;
};
