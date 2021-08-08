import React from 'react';
import { useSelector } from 'react-redux'
import { Typography} from '@material-ui/core';

import { BOX_SHADOW_CSS_RULE, } from '../../constants';
import Translate from '../../components/common/Translate';
import Loader from "../common/Loader";
import PromoCodeItem from "./PromoCodeItem";

export default function AvailablePromoCodes(props) {
    const availablePromoCodes = useSelector(state => state.ShopReducer.availablePromoCodes);
    const availablePromoCodesAreLoading = useSelector(state => state.ShopReducer.availablePromoCodesAreLoading);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);

    const textAlign        = selectedLangWriteFrom === 'right' ? 'text-right' : '';
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    const availablePromoCodesOutput = [];
    for (const promoCode of availablePromoCodes) {
        availablePromoCodesOutput.push(<PromoCodeItem promoCode={promoCode} key={'promo-code-' + promoCode.id} />);
    }

    return (
        <div className={'col-12 col-sm-6 px-3 px-sm-2 py-2 py-sm-0 ' + flexRowClassName + ' ' + props.className}>
            <div className={'bg-white p-4 border_radius_15 ' + textAlign} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
                <Typography variant="h4" component="h4" color="primary" >
                    <Translate value="loyalty:your_promo_codes" textOnly />
                </Typography>
                {availablePromoCodesAreLoading ?
                    <div className="text-center"><Loader size={70} /></div> :
                    availablePromoCodesOutput.length > 0 ?
                        availablePromoCodesOutput :
                        <Translate value="loyalty:your_promo_codes:empty" />
                }
            </div>
        </div>
    );
}
