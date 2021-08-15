import React from 'react';
import { useSelector } from 'react-redux'
import {Button, ListItem, ListItemText, Typography} from '@material-ui/core';

import {COLOR_PRIMARY, COLOR_SECONDARY,} from '../../constants';
import Translate from '../../components/common/Translate';
import MoneyFormatter from "../common/MoneyFormatter";
import {formatDateTime} from "../../utils";

export default function PromoCodeItem(props) {
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const promoCode = props.promoCode;
    const reductionAmount = promoCode.reduction_amount;
    const createdAt       = promoCode.created_at;
    const expiresAt       = promoCode.expires_at;
    const code            = promoCode.code;

    const textAlign        = selectedLangWriteFrom === 'right' ? 'text-right' : '';
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const pointsMarginRule = selectedLangWriteFrom === 'right' ? 'ml-2' : 'mr-2';
    const createdAndExpiresAtClassName = 'd-flex justify-content-between align-items-center ' + flexRowClassName;

    // TODO: output expired
    // TODO: output used

    return (
        <div className={'row align-items-center my-2 p-2 border_radius_15 ' + flexRowClassName} style={{ border: '1px solid #444' }} key={code + '-' + reductionAmount}>
            <div className={"col-6 col-md-4 " + textAlign} >
                <div className={'border_radius_30 align-items-center p-2 d-inline-flex ' + pointsMarginRule}
                     style={{ backgroundColor: COLOR_PRIMARY }}
                >
                    <Typography variant="h6" component="h6" color="secondary" >
                        <MoneyFormatter value={reductionAmount} />
                    </Typography>
                </div>
            </div>
            <div className={'col-6 col-md-3 ' + textAlign} >
                <Typography variant="span" component="span" color="secondary" >
                    {code}
                </Typography>
            </div>
            <div className={'col-12 col-md-5 mt-2 mt-md-0 ' + textAlign} >
                <div className={createdAndExpiresAtClassName}>
                    <Translate value="common:created_at" />
                    <span className="mx-2"> </span>
                    <Typography variant="body2" >
                        {formatDateTime(createdAt)}
                    </Typography>
                </div>
                <div className={createdAndExpiresAtClassName}>
                    <Translate value="promo_code:expires_at" />
                    <span className="mx-2"> </span>
                    <Typography variant="body2" >
                        {formatDateTime(expiresAt)}
                    </Typography>
                </div>
            </div>
        </div>
    );
}
