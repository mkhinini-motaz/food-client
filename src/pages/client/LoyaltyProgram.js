import React from 'react';
import { useSelector } from "react-redux";

import LoyaltyPoints from "../../components/loyalty/LoyaltyPoints";
import PromoCodeShop from "../../components/loyalty/PromoCodeShop";
import AvailablePromoCodes from "../../components/loyalty/AvailablePromoCodes";
import LoyaltyActions from "../../components/loyalty/LoyaltyActions";

export default function LoyaltyProgram(props) {
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName      = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    return (
        <div className="container-fluid mt-1">
            <div className={'row p-2 ' + flexRowClassName}>
                <div className="col-12 col-md-6 mb-2 mb-md-0 px-0">
                    <LoyaltyPoints className="col-12 mb-2" />
                    <PromoCodeShop className="col-12 mt-1 mt-md-3"/>
                </div>
                <div className="col-12 col-md-6 px-0">
                    <AvailablePromoCodes className="col-12 mb-2" />
                    <LoyaltyActions className="col-12 mt-1 mt-md-3" />
                </div>
            </div>
        </div>
    );
}
