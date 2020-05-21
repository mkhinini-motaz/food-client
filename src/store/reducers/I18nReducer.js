import { SET_LANG } from '../actions';
import { availableLangs, defaultLang } from '../../i18n';

export const initialI18nReducerState = {
    selectedLang: defaultLang.code,
    langDirection: defaultLang.direction,
    availableLangs,
};

export default (state = initialI18nReducerState, action) => {
    if (action.type === SET_LANG) {
        const langDirection = availableLangs[action.payload] ?
            availableLangs[action.payload] :
            defaultLang.direction;

        return { ...state, langDirection, selectedLang: action.payload }
    }

    return state;
};
