import { useSelector } from 'react-redux'

import { CURRENCY, LOCAL } from '../constants';
import { i18n } from '../i18n';

/**
 * @param {int} amount
 *
 * @returns {string}
 */
export function formatMoneyDisplay(amount) {
    let formatter = new Intl.NumberFormat(LOCAL, {
        style: 'currency',
        currency: CURRENCY,
    });

    return formatter.format(amount / 1000).replace(CURRENCY, '') + ' ' + CURRENCY;
}

/**
 * @param {object} object
 *
 * @returns {boolean}
 */
export function isObject(object) {
    return object && typeof object === 'object' && object !== null;
}

/**
 * @param {object} object
 *
 * @returns {boolean}
 */
export function isNotObject(object) {
    return !isObject(object);
}

/**
 * @see {i18n folder} function requires a translations object,
 *
 * @param {string} translationKey
 *
 * @returns {string}
 */
export function translate(translationKey, languageCode) {
    const translations = i18n[languageCode];
    if (isNotObject(translations)) {
        return translationKey;
    }

    const translatedValue = translations[translationKey];
    if (!translatedValue || typeof translatedValue !== 'string') {
        return translationKey;
    }

    return translatedValue;
}