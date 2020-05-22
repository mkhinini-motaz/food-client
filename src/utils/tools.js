import React from 'react';
import { CURRENCY, LOCAL } from '../constants';
import { translate, defaultLang } from '../i18n';

/**
 * @param {int} amount
 * @param {string} selectedLang
 *
 * @returns {string}
 */
export function formatMoneyDisplay(amount, selectedLang = defaultLang.code, selectedLangWriteFrom = defaultLang.writeFrom) {
    let formatter = new Intl.NumberFormat(LOCAL, {
        style: 'currency',
        currency: CURRENCY,
    });

    if (selectedLangWriteFrom === 'right') {
        return (
            <span className="d-flex">
                <span>
                    {translate(CURRENCY, selectedLang, true)}
                </span>
                <span>
                    {formatter.format(amount / 1000).replace(CURRENCY, '')}
                </span>
            </span>
        )
    }

    return (
        <span>
            {formatter.format(amount / 1000).replace(CURRENCY, '') + ' ' + translate(CURRENCY, selectedLang, true)}
        </span>
    );
}
