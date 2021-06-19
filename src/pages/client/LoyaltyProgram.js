import React from 'react';
import LoyaltyPoints from "../../components/loyalty/LoyaltyPoints";
import LoyaltyActions from "../../components/loyalty/LoyaltyActions";
import {useSelector} from "react-redux";

export default function LoyaltyProgram(props) {
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName      = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    return (
        <div className={'row p-2 ' + flexRowClassName}>
            <LoyaltyPoints />
            <LoyaltyActions />
        </div>
    );
}
