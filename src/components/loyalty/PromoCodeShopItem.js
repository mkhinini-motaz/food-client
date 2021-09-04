import React from 'react';
import {useDispatch, useSelector} from 'react-redux'
import { useHistory } from "react-router-dom";
import { Button, Typography} from '@material-ui/core';

import {BOX_SHADOW_SIDE_DOWN_CSS_RULE, COLOR_PRIMARY,} from '../../constants';
import Translate from '../../components/common/Translate';
import MoneyFormatter from "../common/MoneyFormatter";
import { createPromoCode, showConfirmDialog, showSnackbar } from "../../store/actions";

export default function PromoCodeShopItem(props) {
    const dispatch = useDispatch();
    const history  = useHistory();

    const authClient            = useSelector(state => state.AuthReducer.authClient);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const money  = props.money;
    const points = props.points;

    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const pointsMarginRule = selectedLangWriteFrom === 'right' ? ' ml-2 ' : ' mr-2 ';
    const directionClassName = selectedLangWriteFrom === 'right' ? ' direction_rtl ' : '';

    const onClick = () => {
        if (points > authClient.loyalty_points_count) {
            dispatch(showSnackbar({ message: 'promo_code:create:points:max', severity: 'error' }));
            return;
        }

        dispatch(showConfirmDialog({
            title: <Translate value="promo_code:create"/>,
            content: <Translate value="promo_code:create:confirm:content" params={{ points }} />,
            onConfirm: () => {
                dispatch(createPromoCode(points, history));
            },
        }));
    };

    return (
        <div className={'row align-items-center justify-content-between mx-0 my-4 p-2 border_radius_15 ' + flexRowClassName}
             style={{ boxShadow: (selectedLangWriteFrom === 'right' ? '-' : '') + BOX_SHADOW_SIDE_DOWN_CSS_RULE }}
             key={points + '-' + money}
        >
            <div className={'d-flex justify-content-center my-1 my-sm-0 col'} >
                <div className={'border_radius_30 text-center align-items-center p-2 d-inline-flex ' + pointsMarginRule}
                     style={{ backgroundColor: COLOR_PRIMARY }}
                >
                    <Typography variant="h6" component="h6" color="secondary" >
                        <MoneyFormatter value={money} />
                    </Typography>
                </div>
            </div>
            <div className={'d-flex justify-content-center my-1 my-sm-0 col'} >
                <Button variant="outlined" color="primary" onClick={onClick} >
                    <span className={'d-flex align-items-center ' + flexRowClassName + directionClassName}>
                        {' ' + points + ' '}
                        <Translate value="loyalty:points" textOnly/>
                    </span>
                </Button>
            </div>
        </div>
    );
}
