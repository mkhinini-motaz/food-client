import React from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { Chip, Typography} from '@material-ui/core';
import FileCopyIcon from '@material-ui/icons/FileCopy';

import Translate from '../../components/common/Translate';
import MoneyFormatter from "../common/MoneyFormatter";
import { BOX_SHADOW_SIDE_DOWN_CSS_RULE, COLOR_PRIMARY } from '../../constants';
import { formatDateTime } from "../../utils";
import { showSnackbar } from "../../store/actions";

export default function PromoCodeItem(props) {
    const dispatch = useDispatch();
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);

    const promoCode       = props.promoCode;
    const reductionAmount = promoCode.reduction_amount;
    const createdAt       = promoCode.created_at;
    const expiresAt       = promoCode.expires_at;
    const code            = promoCode.code;

    const textAlign        = selectedLangWriteFrom === 'right' ? 'text-right' : '';
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const datesClassName   = 'd-flex justify-content-between align-items-center ' + flexRowClassName;
    const pointsMarginRule = selectedLangWriteFrom === 'right' ? 'ml-2' : 'mr-2';

    const copyPromoCodeToClipboard = () => {
        if (! promoCode.is_usable) {
            return dispatch(showSnackbar({ message: 'promo_code:code:used:error', severity: 'error' }));
        }
        navigator.clipboard.writeText(code);
        dispatch(showSnackbar({ message: 'promo_code:code:copied:title' }))
    };

    // TODO: output expired
    // TODO: hide copy button if promo code is expired
    // TODO: output used

    return (
        <div className={'row align-items-center mx-0 my-4 p-2 border_radius_15 ' + flexRowClassName}
             style={{ boxShadow: (selectedLangWriteFrom === 'right' ? '-' : '') + BOX_SHADOW_SIDE_DOWN_CSS_RULE }}
             key={code + '-' + reductionAmount}
        >
            <div className={"col-6 col-md-4 " + textAlign} >
                <div className={'text-center border_radius_30 align-items-center p-2 d-inline-flex ' + pointsMarginRule}
                     style={{ backgroundColor: promoCode.is_usable ? COLOR_PRIMARY : '#e0e0e0' }}
                >
                    <Typography variant="h6" component="h6" className={promoCode.is_usable ? 'color_white' : ''} >
                        <MoneyFormatter value={reductionAmount} />
                    </Typography>
                </div>
            </div>
            <div className={'col-6 col-md-3 ' + textAlign} >
                <div>
                    <Typography variant="body1" component="span" color="secondary" >
                        {code}
                    </Typography>
                </div>
                <div>
                    <Chip icon={<FileCopyIcon />}
                          label={<Translate value="common:copy" />}
                          clickable={promoCode.is_usable}
                          color={promoCode.is_usable ? 'primary' : ''}
                          className={promoCode.is_usable ? 'color_white' : ''}
                          onClick={copyPromoCodeToClipboard}
                    />
                </div>
            </div>
            <div className={'col-12 col-md-5 mt-2 mt-md-0 ' + textAlign} >
                <div className={datesClassName}>
                    <Translate value="common:created_at" />
                    <span className="mx-2"> </span>
                    <Typography variant="body2" >
                        {formatDateTime(createdAt)}
                    </Typography>
                </div>
                <div className={datesClassName}>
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
