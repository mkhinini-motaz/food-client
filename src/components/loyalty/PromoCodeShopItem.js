import React from 'react';
import { useSelector } from 'react-redux'
import { Button, Typography} from '@material-ui/core';

import {COLOR_PRIMARY, COLOR_SECONDARY,} from '../../constants';
import Translate from '../../components/common/Translate';
import MoneyFormatter from "../common/MoneyFormatter";

export default function PromoCodeShopItem(props) {
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const money  = props.money;
    const points = props.points;

    const textAlign        = selectedLangWriteFrom === 'right' ? 'text-left' : 'text-right';
    const ReverseTextAlign = selectedLangWriteFrom === 'right' ? 'text-right' : 'text-left';
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const pointsMarginRule = selectedLangWriteFrom === 'right' ? 'ml-2' : 'mr-2';

    return (
        <div className={'row align-items-center justify-content-between m-2 p-2 border_radius_15 ' + flexRowClassName} style={{ border: '1px solid #444' }} key={points + '-' + money}>
            <div className={"col-7 " + ReverseTextAlign} >
                <div className={'border_radius_30 align-items-center p-2 d-inline-flex ' + pointsMarginRule}
                     style={{ backgroundColor: COLOR_PRIMARY }}
                >
                    <Typography variant="h6" component="h6" color="secondary" >
                        <MoneyFormatter value={money} />
                    </Typography>
                </div>
            </div>
            <div className={'col-5 ' + textAlign} >
                <Button variant="outlined" color="primary" >
                    <span className={'d-flex align-items-center ' + flexRowClassName}>
                        <span>{points}</span>
                        <span className="mx-1"></span>
                        <Translate value="loyalty:points"/>
                    </span>
                </Button>
            </div>
        </div>
    );
}
