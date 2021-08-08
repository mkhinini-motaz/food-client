import React from 'react';
import { useSelector } from 'react-redux'

import { BOX_SHADOW_CSS_RULE, } from '../../constants';

export default function LoyaltyPoints(props) {
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName      = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const textAlign             = selectedLangWriteFrom === 'right' ? 'text-right' : '';

    return (
        <div className={'col-12 col-sm-6 px-3 px-sm-2 py-2 py-sm-0 w-md-75 w-sm-100 ' + flexRowClassName + ' ' + props.className}>
            <div className={'bg-white p-4 border_radius_15 ' + textAlign} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
                {props.children}
            </div>
        </div>
    );
}
