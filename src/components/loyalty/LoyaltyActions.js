import React, {useEffect} from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { List, ListItem, ListItemIcon, ListItemText } from '@material-ui/core';

import Loader from "../common/Loader";
import LoyaltyAction from "./LoyaltyAction";
import {BOX_SHADOW_CSS_RULE, COLOR_PRIMARY, COMPONENT_SHOW_DELAY} from '../../constants';
import { fetchLoyaltyActions } from "../../store/actions/loyalty";
import ProductCard from "../product/ProductCard";

export default function LoyaltyActions() {
    const dispatch = useDispatch();
    const loyaltyActions           = useSelector(state => state.LoyaltyReducer.loyaltyActions.data);
    const selectedLangWriteFrom    = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const loyaltyActionsAreLoading = useSelector(state => state.LoyaltyReducer.loyaltyActionsAreLoading);
const aaa           = useSelector(state => state.LoyaltyReducer.loyaltyActions);
console.log({loyaltyActions, aaa})

    const textAlign        = selectedLangWriteFrom === 'right' ? 'text-right' : '';
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    useEffect(() => dispatch(fetchLoyaltyActions({})) , []);

    if (loyaltyActionsAreLoading) {
        return <div className={'row p-2 ' + flexRowClassName}>
            <div className="col-12 col-sm-6 px-3 px-sm-2 py-2 py-sm-0 w-md-75 w-sm-100">
                <div className={'bg-white p-4 border_radius_15 text-center'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
                    <Loader size={70} />;
                </div>
            </div>
        </div>;

    }

    let loyaltyActionsComponents = [];
    let showDelay = 0;
    for (let loyaltyAction of loyaltyActions) {
        loyaltyActionsComponents.push((
            <LoyaltyAction key={'loyalty-action-' + loyaltyAction.id} loyaltyAction={loyaltyAction} showDelay={showDelay} />
        ));
        showDelay += COMPONENT_SHOW_DELAY;
    }

    return (
        <div className={'row p-2 ' + flexRowClassName}>
            <div className="col-12 col-sm-6 px-3 px-sm-2 py-2 py-sm-0 w-md-75 w-sm-100">
                <div className={'bg-white p-4 border_radius_15 ' + textAlign} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
                    <List >
                        {loyaltyActionsComponents}
                    </List>
                </div>
            </div>
        </div>
    );
}
