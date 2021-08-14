import React from 'react';
import { useSelector } from "react-redux";

import LoyaltyPoints from "../../components/loyalty/LoyaltyPoints";
import PromoCodeShop from "../../components/loyalty/PromoCodeShop";
import AvailablePromoCodes from "../../components/loyalty/AvailablePromoCodes";

export default function LoyaltyProgram(props) {
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName      = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    return (
        <div className="container-fluid mt-1">
            <div className={'row p-2 ' + flexRowClassName}>
                <div className="col-12 col-sm-6 px-0">
                    <LoyaltyPoints className="col-12" />
                    <PromoCodeShop className="col-12 col-sm-12 mt-1 mt-sm-3"/>
                </div>
                <AvailablePromoCodes />
            </div>
        </div>
    );
}
