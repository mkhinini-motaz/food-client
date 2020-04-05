import { SET_CATEGORIES } from '../actions/types';

export default (state = { categories: { data: [] } }, action) => {
   if (action.type === SET_CATEGORIES) {
      return { ...state, categories: action.payload };
   }
   return state;
};
