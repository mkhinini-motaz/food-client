import { SELECTED_LANG_NAME_IN_WINDOW } from '../constants';

import fr from './fr.json'
import en from './en.json'
import tn from './tn.json'
import ar from './ar.json'

export const i18n = { fr, en, tn, ar, };

export const defaultLang = { name: 'Français', code: 'fr', direction: 'left' };

export const availableLangs = {
    fr: defaultLang,
    en: { name: 'English',  code: 'en', direction: 'left' },
    tn: { name: 'Tounsi',   code: 'tn', direction: 'left' },
    ar: { name: 'عربى',     code: 'ar', direction: 'right' },
};

/**
 * @see {i18n folder} function requires a translations object,
 *
 * @param {string} translationKey
 *
 * @returns {string}
 */
export function translate(translationKey, languageCode) {
    const translations = i18n[languageCode];
    if (!translations || typeof translations !== 'object' || translations === null) {
        return translationKey;
    }

    const translatedValue = translations[translationKey];
    if (!translatedValue || typeof translatedValue !== 'string') {
        return translationKey;
    }

    return translatedValue;
}