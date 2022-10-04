import React from 'react';
import { useSelector } from 'react-redux'
import { Typography } from '@material-ui/core';

import { BOX_SHADOW_CSS_RULE, } from '../../constants';
import Translate from '../../components/common/Translate';
import Loader from "../common/Loader";
import PromoCodeShopItem from "./PromoCodeShopItem";

export default function PromoCodeShop(props) {
    const authClient            = useSelector(state => state.AuthReducer.authClient);
    const clientFetchIsLoading  = useSelector(state => state.AuthReducer.clientFetchIsLoading);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);

    const textAlign        = selectedLangWriteFrom === 'right' ? 'text-right' : '';
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    const promoCodeShopItemsOutput = [];
    for (let promoCodeValue of authClient.promoCodeValues) {
        promoCodeShopItemsOutput.push(<PromoCodeShopItem points={promoCodeValue.points} money={promoCodeValue.reduction_amount} key={promoCodeValue.points + '-' + promoCodeValue.reduction_amount} />);
    }

    return (
        <div className={'px-3 px-sm-2 py-2 py-sm-0 ' + flexRowClassName + ' ' + props.className}>
            <div className={'bg-white p-4 border_radius_15 ' + textAlign} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
                <Typography variant="h4" component="h4" color="primary" >
                    <Translate value="loyalty:promo_code_shop:title" textOnly />
                </Typography>
                <Typography variant="body1" component="div" className={"my-2"} >
                    <Translate value="loyalty:promo_code_shop:description" textOnly />
                </Typography>
                {clientFetchIsLoading ?
                    <div className="text-center"><Loader size={50} /></div> :
                    <div className={"row"}>{promoCodeShopItemsOutput}</div>
                }
            </div>
        </div>
    );
}
