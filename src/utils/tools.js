import { CURRENCY, LOCAL } from '../constants';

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
