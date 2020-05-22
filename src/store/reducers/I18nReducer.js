import { SET_LANG, PERSIST_REHYDRATE } from '../actions';
import { availableLangs, defaultLang } from '../../i18n';

export const initialI18nReducerState = {
    selectedLang: defaultLang.code,
    selectedLangDirection: defaultLang.direction,
    availableLangs,
};

export default (state = initialI18nReducerState, action) => {
    if (action.type === PERSIST_REHYDRATE) {
        return action.payload ? { ...action.payload.I18nReducer, availableLangs } : state;
    }

    if (action.type === SET_LANG) {
        const selectedLangDirection = availableLangs[action.payload] ?
            availableLangs[action.payload].direction :
            defaultLang.direction;

        return { ...state, selectedLangDirection, selectedLang: action.payload }
    }

    return state;
};
