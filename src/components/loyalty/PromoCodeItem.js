import React from 'react';
import { useSelector } from 'react-redux'
import { Button, Typography} from '@material-ui/core';

import { COLOR_SECONDARY, } from '../../constants';
import Translate from '../../components/common/Translate';
import MoneyFormatter from "../common/MoneyFormatter";

export default function PromoCodeItem(props) {
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const money  = props.money;
    const points = props.points;

    const textAlign        = selectedLangWriteFrom === 'right' ? 'text-right' : '';
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const pointsMarginRule = selectedLangWriteFrom === 'right' ? 'ml-2' : 'mr-2';

    return (
        <div className={'row align-items-center my-2 p-2 border_radius_15 ' + flexRowClassName} style={{ border: '1px solid #444' }} key={points + '-' + money}>
            <div className="col-5 text-center" >
                promo code
            </div>
        </div>
    );
}
