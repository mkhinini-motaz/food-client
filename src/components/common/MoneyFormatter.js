import React from 'react';

import { useSelector } from 'react-redux'

import { translate } from '../../i18n';
import { LOCAL, LOCAL_CURRENCY } from "../../constants";

export default function MoneyFormatter(props) {
    const hideCurrency          = props.hideCurrency;
    const selectedLang          = useSelector(state => state.I18nReducer.selectedLang);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);

    const formatter = new Intl.NumberFormat(LOCAL, {
        style: 'currency',
        currency: LOCAL_CURRENCY,
    });

    if (selectedLangWriteFrom === 'right') {
        const className = 'd-' + (props.inline ? 'inline-' : '') + 'flex flex-row-reverse';
        return (
            <span className={className}>
                <span>
                    {formatter.format(props.value / 1000).replace(LOCAL_CURRENCY, '')}
                </span>
                {hideCurrency ? '' :
                    <span style={{ wordBreak: 'keep-all' }}>
                        {translate(LOCAL_CURRENCY, selectedLang, true)}
                    </span>
                }
            </span>
        )
    }

    return (
        <span>
            {formatter.format(props.value / 1000).replace(LOCAL_CURRENCY, '') + ' ' +
                (hideCurrency ? '' : translate(LOCAL_CURRENCY, selectedLang, true))}
        </span>
    );
}
