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
        <div className={"col-4 p-2 "}>
            <div className={'p-2 border_radius_15 '}
                 style={{ boxShadow: (selectedLangWriteFrom === 'right' ? '-' : '') + BOX_SHADOW_SIDE_DOWN_CSS_RULE }}
                 key={'promo_code_shop_item_' + points + '-' + money}
            >
                <div className={'d-flex justify-content-center my-2'} >
                    <Button className={"border_radius_30"} variant="contained" color="primary" onClick={onClick} >
                        <Typography variant="h6" component="h6" style={{ color: 'white' }} >
                            <MoneyFormatter value={money} />
                        </Typography>
                    </Button>
                </div>
                <div className={'d-flex justify-content-center my-2'} >
                    <Button className={"bg_gold color_white"} variant="contained" onClick={onClick} >
                        <Typography variant="h6" component="h6" style={{ color: 'white' }} >
                            {' ' + points + ' '}
                            <Translate value="loyalty:points" textOnly/>
                        </Typography>
                    </Button>
                </div>
            </div>
        </div>
    );
}
